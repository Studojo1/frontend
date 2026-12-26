import { randomBytes } from "node:crypto";
import db from "~/lib/db";
import { sql } from "drizzle-orm";
import { checkRateLimit } from "~/lib/ratelimit.server";
import { proofStore } from "~/lib/fellow-proof.server";
import { COACH_TRIES_MAX, CoachUnavailable, readBack, type CoachAsk, type CoachProfile } from "~/lib/fellow-coach.server";
import { stockById, stockFor, stockJpeg, stockSearch, StockTooBig, type StockPick } from "~/lib/fellow-stock.server";
import { fileWeekOf, linkedInId, postsWithFileNumbers, SAME_POST_MS, sameLinkedInPost } from "~/lib/fellowship-files";
import { credentialId, credentialUrl, isCertificate, normaliseCredentialId } from "~/lib/fellow-credential.server";
import {
  activityOf,
  AnalyticsFileError,
  looksLikeXlsx,
  MAX_ANALYTICS_BYTES,
  NOT_AN_EXPORT,
  readAnalyticsExport,
  type WeekAnalytics,
} from "~/lib/fellow-analytics.server";
import {
  buildFellowView,
  displayName,
  milestonesOf,
  PHOTOS_PER_POST,
  photoTokens,
  PROOF_CONTAINER,
  proofBlob,
  proofTokens,
  shotEntries,
  SHOT_TOKEN,
  type ImageKind,
  cleanPostUrl,
  LINKEDIN_SHORT_LINK,
  cleanText,
  COACH_WAIT_MS,
  firstNameOf,
  istDate,
  toMs,
  weekOf,
  addDays,
  wholeNumber,
  STORY_PROMPTS,
  type AnalyticsRow,
  type ApplicationRow,
  type ConnectionRow,
  type FellowPostRow,
  type FellowRow,
  type FellowView,
  type ProgrammeRules,
  type StoryRow,
} from "~/lib/fellow-view";

// Reads and writes for the Growth Fellowship student page. The admin panel owns
// these tables and creates them (studojo.com runs no DDL). Every query lists its
// columns: the fellows table also holds the team's notes, Claude's learnings,
// contact details and nudge times, and none of that may reach a fellow's page.
// Every write is scoped to the fellow the page's address belongs to.

type Row = Record<string, unknown>;
const rows = <T>(r: { rows: unknown[] }) => r.rows as T[];

/**
 * The site's rate limiter, waited on for 1.5 s at most: the address is the only
 * key, so the limiter stays on, but a slow or unreachable Redis must not hang the page.
 */
export async function fellowRateLimit(request: Request) {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      checkRateLimit(request),
      new Promise<null>((resolve) => {
        timer = setTimeout(() => resolve(null), 1500);
      }),
    ]);
  } finally {
    clearTimeout(timer);
  }
}

/** The fellow at this address, or null (unknown, or removed from the programme). */
export async function findFellow(slug: string): Promise<FellowRow | null> {
  const r = await db.execute(sql`
    SELECT id, slug, full_name, college, field, cohort, status, connections_at_join, joined_at, linkedin_url, application_id, programme_label
    FROM ugc_creators
    WHERE slug = ${slug} AND status <> 'removed'
    LIMIT 1
  `);
  return rows<FellowRow>(r)[0] ?? null;
}

// The uploads a page load reads for their posts' numbers: the latest ones only, so a long or busy history can't slow
// every load (audit, Dec 2026: every upload ever was read, and every post's words split again for each file post).
const FILES_DAYS = 365;
const FILES_MAX = 40;
// An export whose period ended this long before it came in is an old one, never this week's file.
const STALE_FILE_DAYS = 14;

/**
 * The export whose totals and audience the page shows: the one covering the latest period (picked in SQL), as of
 * when it came in. An old export uploaded late counts as of the end of its period instead, so the page doesn't take
 * it for this week's file (it asks for the week's file when the latest one came in before the week).
 */
export function currentExport(row: AnalyticsRow | null): AnalyticsRow | null {
  const end = row?.period_end && /^\d{4}-\d{2}-\d{2}/.test(row.period_end) ? Date.parse(`${row.period_end.slice(0, 10)}T23:59:59+05:30`) : NaN;
  const at = row ? toMs(row.uploaded_at) : NaN;
  if (!row || !Number.isFinite(end) || !Number.isFinite(at) || at - end <= STALE_FILE_DAYS * 86400000) return row;
  return { ...row, uploaded_at: new Date(end).toISOString() };
}

/**
 * One fellow's page. `strict` (the certificate check) lets a failed read of the programme's rules through as an
 * error: the milestones come from them, and without them every certificate would look unearned.
 */
export async function loadFellowView(fellow: FellowRow, now: Date = new Date(), { strict = false }: { strict?: boolean } = {}): Promise<FellowView> {
  const [application, savedPosts, stories, connections, rules, analytics, fileWeeks, token] = await Promise.all([
    fellow.application_id
      ? db.execute(sql`SELECT course, year_of_study, city FROM ugc_applications WHERE id = ${fellow.application_id}`)
          .then((r) => rows<ApplicationRow>(r)[0] ?? null)
          .catch(() => null)
      : Promise.resolve(null),
    db.execute(sql`
      SELECT id, title, body, kind, due_date, planned_due, status, copied_at, own_line, posted_at, post_url, impressions, reactions, comments, metrics_at,
        photo_idea, photo_url, photo_help_at, analytics, rewrite_body, rewrite_at, rewrite_reply
      FROM ugc_creator_posts
      WHERE creator_id = ${fellow.id} AND status IN ('ready', 'posted', 'blocked')
      ORDER BY due_date, id
    `).then((r) => rows<FellowPostRow>(r)),
    db.execute(sql`
      SELECT id, prompt, text, spoken, created_at, coach, reply_to
      FROM ugc_creator_stories
      WHERE creator_id = ${fellow.id}
      ORDER BY created_at DESC
      LIMIT 50
    `).then((r) => rows<StoryRow>(r)),
    // The latest readings only (one a day is kept), so an old or busy history can't slow the page.
    db.execute(sql`
      SELECT connections, recorded_at FROM (
        SELECT connections, recorded_at
        FROM ugc_creator_connections
        WHERE creator_id = ${fellow.id}
        ORDER BY recorded_at DESC
        LIMIT 400
      ) latest
      ORDER BY recorded_at
    `).then((r) => rows<ConnectionRow>(r)),
    db.execute(sql`SELECT rules FROM ugc_programme WHERE id = 1`)
      .then((r) => (rows<Row>(r)[0]?.rules ?? null) as ProgrammeRules | null)
      .catch((e) => { if (strict) throw e; return null; }),
    // Their LinkedIn analytics export for the latest period (Dec 2026: not simply the latest upload, which can be an
    // old file): the totals and who saw their posts. A period said to end after the day it came in can't be right,
    // so it never outranks a real one. The page works without it.
    db.execute(sql`
      SELECT uploaded_at, period_start::text AS period_start, period_end::text AS period_end, data->'totals' AS totals, data->'demographics' AS demographics
      FROM ugc_creator_analytics
      WHERE creator_id = ${fellow.id}
      ORDER BY CASE WHEN period_end <= (uploaded_at AT TIME ZONE 'Asia/Kolkata')::date + 1 THEN period_end END DESC NULLS LAST, uploaded_at DESC
      LIMIT 1
    `).then((r) => currentExport(rows<AnalyticsRow>(r)[0] ?? null))
      .catch(() => null),
    // Their latest exports (FILES_MAX, from the last FILES_DAYS), for the posts each one lists, as the admin reads
    // them. One with no period can't count for any post, so it isn't read. The page works without them.
    db.execute(sql`
      SELECT uploaded_at, period_start::text AS period_start, period_end::text AS period_end, data->'posts' AS posts
      FROM ugc_creator_analytics
      WHERE creator_id = ${fellow.id} AND period_start IS NOT NULL AND uploaded_at > now() - ${`${FILES_DAYS} days`}::interval
      ORDER BY uploaded_at DESC
      LIMIT ${FILES_MAX}
    `).then((r) => rows<Row>(r).reverse().map((x) => fileWeekOf({ uploaded_at: x.uploaded_at, period_start: x.period_start, period_end: x.period_end, posts: x.posts })))
      .catch(() => []),
    // Their private token, only to work out their certificates' credential IDs. It never leaves the server.
    db.execute(sql`SELECT token FROM ugc_creators WHERE id = ${fellow.id}`)
      .then((r) => { const t = rows<Row>(r)[0]?.token; return typeof t === "string" && t ? t : null; })
      .catch(() => null),
  ]);
  // A post their files cover shows its numbers, so they aren't asked to type them in (Harsh, 26 Nov 2026).
  const posts = postsWithFileNumbers(savedPosts, fileWeeks);
  const view = buildFellowView({ fellow, application, posts, stories, connections, rules, analytics }, now.getTime());
  // An earned certificate carries its credential ID and the public address that checks it (Harsh, 3 Dec 2026).
  const milestones = view.me.milestones.map((m) => ({
    ...m,
    credential: token && m.status === "earned" && isCertificate(m) ? { id: credentialId(token, m.id), url: credentialUrl(credentialId(token, m.id)) } : null,
  }));
  // A story whose read-back failed COACH_TRIES_MAX times doesn't offer "Get feedback" again (see coachTalk).
  const triedOut = new Set(stories.filter((s) => coachTriesLeft(s.coach) <= 0).map((s) => String(s.id)));
  const told = view.me.stories.map((s) => (triedOut.has(s.id) && s.canCoach ? { ...s, canCoach: false } : s));
  return { ...view, me: { ...view.me, milestones, stories: told } };
}

// ---------------------------------------------------------------- a certificate's public check

export interface CheckedCertificate { id: string; name: string; certificate: string; issuedOn: string | null }

/**
 * The certificate a credential ID belongs to, if it was earned (anyone can check one: the ID is on the fellow's
 * LinkedIn profile). Only the name, the certificate and the day it was earned come back: nothing else of the fellow.
 * A fellow taken off the fellowship keeps a certificate they earned.
 */
export async function findCertificate(rawId: unknown): Promise<CheckedCertificate | null> {
  const id = normaliseCredentialId(rawId);
  if (!id) return null;
  // A failed read is an error (the page says to try again), never "no such certificate" (audit, Dec 2026).
  const rules = (rows<Row>(await db.execute(sql`SELECT rules FROM ugc_programme WHERE id = 1`))[0]?.rules ?? null) as ProgrammeRules | null;
  const certs = milestonesOf(rules).filter(isCertificate).map((m) => m.id);
  if (!certs.length) return null;
  const all = rows<FellowRow & { token: string | null }>(await db.execute(sql`
    SELECT id, slug, full_name, college, field, cohort, status, connections_at_join, joined_at, linkedin_url, application_id, token
    FROM ugc_creators WHERE token IS NOT NULL
  `));
  for (const f of all) {
    const milestoneId = certs.find((m) => f.token && credentialId(f.token, m) === id);
    if (!milestoneId) continue;
    const { token: _token, ...fellow } = f;
    const m = (await loadFellowView(fellow, new Date(), { strict: true })).me.milestones.find((x) => x.id === milestoneId);
    if (!m || m.status !== "earned") return null;
    return { id, name: displayName(fellow.full_name), certificate: m.name, issuedOn: "earnedOn" in m ? (m.earnedOn ?? null) : null };
  }
  return null;
}

// ---------------------------------------------------------------- what the page can change

export class FellowInputError extends Error {
  status: number;
  constructor(message: string, status = 400) {
    super(message);
    this.status = status;
  }
}

const postId = (v: unknown) => {
  const n = typeof v === "number" ? v : typeof v === "string" && /^\d{1,10}$/.test(v) ? Number(v) : NaN;
  // Post ids are Postgres integers: anything larger can't be one of this fellow's posts.
  if (!Number.isInteger(n) || n <= 0 || n > 2147483647) throw new FellowInputError("That post isn't on your page.", 404);
  return n;
};

const updated = (r: { rowCount?: number | null }) => (r.rowCount ?? 0) > 0;

const TAKEN_BACK = "The team has taken this post back for changes. Reload the page to see your latest posts.";
const ON_HOLD = "This post is on hold while the team updates it. Please don't post it yet; we'll let you know when it's back.";

/**
 * A change that did nothing to one of the fellow's posts: say why (taken back, on hold, not open yet) or fall
 * through to `otherwise`. Dec 2026: a post due after this week was told it was "already posted".
 */
async function refuseChange(exec: { execute: typeof db.execute }, fellow: FellowRow, id: number, otherwise: string): Promise<never> {
  const row = rows<{ status: string; due: string }>(await exec.execute(sql`
    SELECT status, due_date::text AS due FROM ugc_creator_posts WHERE id = ${id} AND creator_id = ${fellow.id}
  `))[0];
  if (!row) throw new FellowInputError(TAKEN_BACK, 404);
  if (row.status === "blocked") throw new FellowInputError(ON_HOLD, 409);
  refuseNotOpen(row);
  throw new FellowInputError(otherwise, 409);
}

/** "Wednesday 16 December", for a day as YYYY-MM-DD. */
const longDay = (day: string) =>
  new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }).format(new Date(`${day.slice(0, 10)}T00:00:00Z`));

/**
 * A post not yet on the page (due after this week) can't change: it opens when its week starts. Posts can be
 * acted on up to the end of this week, earlier weeks included.
 */
function refuseNotOpen(row: { status?: unknown; due?: unknown }) {
  const due = typeof row.due === "string" ? row.due.slice(0, 10) : "";
  if (row.status === "ready" && /^\d{4}-\d{2}-\d{2}$/.test(due) && due > thisWeekEnd()) {
    throw new FellowInputError(`This post opens on ${longDay(weekOf(due))}.`, 409);
  }
}
const thisWeekEnd = () => addDays(weekOf(istDate()), 6);

/**
 * The link to one LinkedIn post, cleaned (as cleanPostUrl does), with its LinkedIn id; null for anything else.
 * Dec 2026: any linkedin.com/posts/ link was taken, and fellows pasted their profile's posts page
 * (linkedin.com/posts/<name>), which has no post id. A post's own link carries one: .../posts/<name>_<words>-
 * activity-<id>-xxxx (or -share- or -ugcPost-), or .../feed/update/urn:li:activity:<id> (or share, ugcPost).
 */
export function postLinkOf(raw: unknown): { url: string; id: bigint } | null {
  const url = cleanPostUrl(raw)?.replace(/%3A/gi, ":");
  if (!url || !POST_LINK.test(url)) return null;
  const id = linkedInId(url);
  return id == null ? null : { url, id };
}
/**
 * The post's own link behind LinkedIn's short link (lnkd.in/p/<code>, what the phone app's Copy link to post gives);
 * anything else comes back as it was, and so does a short link LinkedIn doesn't answer with a redirect in 5 seconds.
 * Only lnkd.in/p/ is opened, at an address built from the code alone, and what it points to is checked as any pasted
 * link is (postLinkOf).
 */
export async function expandShortLink(raw: string, get: typeof fetch = fetch): Promise<string> {
  if (!LINKEDIN_SHORT_LINK.test(raw)) return raw;
  const code = raw.replace(/\/+$/, "").split("/").pop();
  try {
    const r = await get(`https://lnkd.in/p/${code}`, { redirect: "manual", signal: AbortSignal.timeout(5000) });
    await r.body?.cancel().catch(() => {});
    const to = r.status >= 300 && r.status < 400 ? r.headers.get("location") : null;
    return to && to.length <= 600 ? to : raw;
  } catch {
    return raw;
  }
}
const SHORT_LINK_FAILED = "LinkedIn didn't open that short link just now. Try again in a minute, or open the post on LinkedIn on a computer and copy the link from the address bar.";
const POST_LINK = /^https:\/\/www\.linkedin\.com\/(?:posts\/[^/]*-(?:activity|share|ugcPost)-\d{15,22}(?:-[^/]*)?|feed\/update\/urn:li:(?:activity|share|ugcPost):\d{15,22})$/i;
const NOT_A_POST_LINK = "That isn't the link to a LinkedIn post. Open the post itself on LinkedIn, copy its link (from its ... menu, Copy link to post), and paste it here.";
const LINK_TAKEN = "That link is already saved for another post. Open this post on LinkedIn and copy its own link.";

/**
 * Whether another post, of any fellow, already has this LinkedIn post's link: the same id, or its other id (a post's
 * activity and share ids are made moments apart, see sameLinkedInPost). Ids are compared, never the link's text, so
 * the same post written another way is still caught. Only yes or no comes back, and the page's answer is the same
 * whoever's post it is, so nothing of another fellow's links shows.
 */
async function linkTaken(exec: { execute: typeof db.execute }, id: number, link: { id: bigint }): Promise<boolean> {
  // Ids within the window differ by less than this; the exact test is sameLinkedInPost.
  const near = ((SAME_POST_MS + 1n) << 22n).toString();
  const others = rows<{ post_url: string }>(await exec.execute(sql`
    SELECT post_url FROM (
      SELECT post_url, substring(lower(post_url) from '(?:activity|share|ugcpost)[:-]([0-9]{15,22})') AS lid
      FROM ugc_creator_posts WHERE post_url IS NOT NULL AND id <> ${id}
    ) p
    WHERE lid IS NOT NULL AND abs(lid::numeric - ${link.id.toString()}::numeric) < ${near}::numeric
  `));
  return others.some((o) => sameLinkedInPost(linkedInId(o.post_url), link.id));
}

type Tx = Parameters<Parameters<typeof db.transaction>[0]>[0];

/** Runs fn in a transaction that holds this fellow's write lock, so a burst of requests can't race past a check. */
function withFellowLock<T>(fellow: FellowRow, fn: (tx: Tx) => Promise<T>): Promise<T> {
  return db.transaction(async (tx) => {
    await tx.execute(sql`SELECT pg_advisory_xact_lock(hashtext('fellow-page'), ${fellow.id})`);
    return fn(tx);
  });
}

const STORY_MAX = 8000;
const NEEDS_LINK = "Paste the link to your post on LinkedIn. With no photo added here, we need the link to see your post.";
const WAITING_VERSION = "Your version of this post is with Studojo for approval. Post it once it's approved, or withdraw it to post the original.";
const POST_TEXT_MAX = 3000; // LinkedIn's limit for one post

/**
 * One change from the page. Throws FellowInputError with a message the page can
 * show. The fellow comes from the address, never from the request body.
 */
export async function applyFellowChange(fellow: FellowRow, body: Record<string, unknown>): Promise<void> {
  // Posts can be acted on up to the end of this week (the page shows no later ones), earlier weeks included.
  const weekEnd = addDays(weekOf(istDate()), 6);

  switch (body.intent) {
    case "copied": {
      const id = postId(body.postId);
      await refuseBeforeStudojo(db, fellow, id);
      await db.execute(sql`
        UPDATE ugc_creator_posts SET copied_at = COALESCE(copied_at, now()), updated_at = now()
        WHERE id = ${id} AND creator_id = ${fellow.id} AND status = 'ready' AND due_date <= ${weekEnd}::date
      `);
      return;
    }
    case "line": {
      const id = postId(body.postId);
      const line = cleanText(body.line, 220, true);
      const r = await db.execute(sql`
        UPDATE ugc_creator_posts SET own_line = ${line || null}, updated_at = now()
        WHERE id = ${id} AND creator_id = ${fellow.id} AND status = 'ready' AND due_date <= ${weekEnd}::date
      `);
      if (!updated(r)) await refuseChange(db, fellow, id, "This post is already posted, so your line can't change now.");
      return;
    }
    case "posted": {
      // A post from an earlier week can still be marked, late; the page lists those in Your activity.
      // The link is optional ("Did you post it?" can be answered without one) when the post has a photo here, and
      // a post marked without a link can get its link later, once. The admin panel marks posts the same way.
      const id = postId(body.postId);
      const typed = typeof body.url === "string" ? body.url.trim() : "";
      const raw = typed ? await expandShortLink(typed) : "";
      const link = raw ? postLinkOf(raw) : null;
      if (raw && !link) throw new FellowInputError(LINKEDIN_SHORT_LINK.test(raw) ? SHORT_LINK_FAILED : NOT_A_POST_LINK);
      const url = link?.url ?? null;
      await withFellowLock(fellow, async (tx) => {
        // The hard rule: a post never goes out without a photo. It's added here, or (the founder, 9 Nov 2026) the
        // fellow copied the post and put it up on LinkedIn themselves with their own photo: then its link is the proof.
        const before = rows<Row>(await tx.execute(sql`
          SELECT status, photo_url, rewrite_body, due_date::text AS due FROM ugc_creator_posts WHERE id = ${id} AND creator_id = ${fellow.id}
        `))[0];
        if (!before) throw new FellowInputError(TAKEN_BACK, 404);
        refuseNotOpen(before);
        // Their own version goes out only once the team has approved it.
        if (before.status === "ready" && before.rewrite_body) throw new FellowInputError(WAITING_VERSION, 409);
        if (before.status === "ready") await refuseBeforeStudojo(tx, fellow, id);
        if (before.status === "ready" && !url && !photoTokens((before.photo_url as string | null) ?? null, fellow.id, id).length) {
          throw new FellowInputError(NEEDS_LINK, 409);
        }
        // One link, one post: a LinkedIn post already saved for another post can't complete this one as well.
        if (link && (await linkTaken(tx, id, link))) throw new FellowInputError(LINK_TAKEN, 409);
        const r = await tx.execute(sql`
          UPDATE ugc_creator_posts
          SET post_url = COALESCE(${url}::text, post_url),
              posted_at = CASE WHEN status = 'ready' THEN now() ELSE posted_at END,
              status = 'posted', updated_at = now()
          WHERE id = ${id} AND creator_id = ${fellow.id}
            AND ((status = 'ready' AND due_date <= ${weekEnd}::date)
              OR (status = 'posted' AND post_url IS NULL AND ${url}::text IS NOT NULL))
        `);
        if (!updated(r)) await refuseChange(tx, fellow, id, "This post is already marked as posted.");
      });
      return;
    }
    case "rewrite": {
      // The fellow's own version of the post: it waits for the team, and the post stays locked until they approve
      // it (it becomes the post) or keep the original. Sending again replaces the one waiting.
      const id = postId(body.postId);
      const text = cleanText(body.text, POST_TEXT_MAX);
      const cur = rows<Row>(await db.execute(sql`SELECT body FROM ugc_creator_posts WHERE id = ${id} AND creator_id = ${fellow.id}`))[0];
      const same = (a: string) => a.replace(/\s+/g, " ").trim();
      if (cur && same(String(cur.body)) === same(text)) throw new FellowInputError("That's the same as the post. Change it the way you'd write it, then send it.");
      if (text.length < 40) throw new FellowInputError("Write out your whole version of the post before you send it.");
      const r = await db.execute(sql`
        UPDATE ugc_creator_posts SET rewrite_body = ${text}, rewrite_at = now(), rewrite_reply = NULL, updated_at = now()
        WHERE id = ${id} AND creator_id = ${fellow.id} AND status = 'ready' AND due_date <= ${weekEnd}::date
      `);
      if (!updated(r)) await refuseChange(db, fellow, id, "This post is already posted, so it can't change now.");
      return;
    }
    case "rewrite-withdraw": {
      const id = postId(body.postId);
      await db.execute(sql`
        UPDATE ugc_creator_posts SET rewrite_body = NULL, rewrite_at = NULL, updated_at = now()
        WHERE id = ${id} AND creator_id = ${fellow.id} AND status = 'ready'
      `);
      return;
    }
    case "photo-help": {
      // The fellow has no photo of their own for this post: the page offers stock images for it. Adding a photo clears it.
      const id = postId(body.postId);
      const r = await db.execute(sql`
        UPDATE ugc_creator_posts SET photo_help_at = COALESCE(photo_help_at, now()), updated_at = now()
        WHERE id = ${id} AND creator_id = ${fellow.id} AND status = 'ready' AND due_date <= ${weekEnd}::date
      `);
      if (!updated(r)) await refuseChange(db, fellow, id, "This post is already posted.");
      return;
    }
    case "stock-use": {
      // The photo they chose, from our picks or their own search, saved on the post like their own photo. It's
      // looked up again here (the library, or Openverse by id): the page only sends which one.
      await openPost(fellow, body.postId);
      let pick: StockPick | null;
      let jpeg: Uint8Array;
      try {
        pick = await stockById(body.stockId);
        if (!pick) throw new FellowInputError("That photo isn't available any more. Pick another one.", 404);
        jpeg = await stockJpeg(pick, MAX_IMAGE_BYTES);
      } catch (e) {
        if (e instanceof FellowInputError) throw e;
        if (e instanceof StockTooBig) throw new FellowInputError("That photo is too big to use. Pick another one.", 413);
        console.error("[fellow-page] stock image fetch failed:", e instanceof Error ? e.message : "unknown");
        throw new FellowInputError(NO_STOCK, 503);
      }
      await addFellowImage("photo", fellow, body.postId, jpeg);
      await noteStock(fellow, postId(body.postId), [pick.id], true);
      return;
    }
    case "numbers": {
      const id = postId(body.postId);
      const impressions = wholeNumber(body.impressions, 50_000_000);
      const reactions = wholeNumber(body.reactions, 5_000_000);
      const comments = wholeNumber(body.comments, 1_000_000);
      if (impressions == null || reactions == null || comments == null) {
        throw new FellowInputError("Add impressions, reactions and comments as whole numbers. Use 0 if there were none.");
      }
      const r = await db.execute(sql`
        UPDATE ugc_creator_posts
        SET impressions = ${impressions}, reactions = ${reactions}, comments = ${comments}, metrics_at = now(), updated_at = now()
        WHERE id = ${id} AND creator_id = ${fellow.id} AND status = 'posted'
      `);
      if (!updated(r)) await refuseChange(db, fellow, id, "Numbers can be added once the post is marked as posted.");
      return;
    }
    case "connections": {
      const n = wholeNumber(body.connections, 30_000);
      if (n == null) throw new FellowInputError("Enter your connections as a whole number, up to 30,000.");
      // One reading a day, India time: saving again the same day replaces it, so the history stays small.
      await withFellowLock(fellow, async (tx) => {
        const r = await tx.execute(sql`
          UPDATE ugc_creator_connections SET connections = ${n}, recorded_at = now()
          WHERE creator_id = ${fellow.id}
            AND (recorded_at AT TIME ZONE 'Asia/Kolkata')::date = (now() AT TIME ZONE 'Asia/Kolkata')::date
        `);
        if (!updated(r)) await tx.execute(sql`INSERT INTO ugc_creator_connections (creator_id, connections) VALUES (${fellow.id}, ${n})`);
      });
      return;
    }
    case "story": {
      const text = cleanText(body.text, STORY_MAX + 1);
      if (text.length < 10) throw new FellowInputError("Write a few more words first.");
      if (text.length > STORY_MAX) throw new FellowInputError("That's longer than one story can be (8,000 characters). Please share it in two parts.");
      let prompt = STORY_PROMPTS.includes(String(body.prompt)) ? String(body.prompt) : null;
      // An answer to one of a read-back's follow-up questions: the question is taken from the stored
      // read-back (never from the request), and the answer remembers which story it follows up.
      let replyTo: number | null = null;
      if (body.replyTo != null) {
        const parent = storyId(body.replyTo);
        const row = rows<Row>(await db.execute(sql`SELECT coach FROM ugc_creator_stories WHERE id = ${parent} AND creator_id = ${fellow.id}`))[0];
        const next = (row?.coach as { next?: unknown } | null | undefined)?.next;
        const question = Array.isArray(next) && typeof body.q === "number" ? next[body.q] : undefined;
        if (typeof question === "string" && question) { prompt = question; replyTo = parent; }
      }
      // A page can't flood the team's queue: at most 30 stories a day, counted under the fellow's lock.
      await withFellowLock(fellow, async (tx) => {
        const today = await tx.execute(sql`
          SELECT count(*)::int AS n FROM ugc_creator_stories WHERE creator_id = ${fellow.id} AND created_at >= now() - interval '1 day'
        `);
        if (Number(rows<Row>(today)[0]?.n ?? 0) >= 30) throw new FellowInputError("That's a lot of stories for one day. Try again tomorrow.", 429);
        await tx.execute(sql`
          INSERT INTO ugc_creator_stories (creator_id, prompt, text, spoken, reply_to) VALUES (${fellow.id}, ${prompt}, ${text}, ${body.spoken === true}, ${replyTo})
        `);
      });
      return;
    }
    case "story-name": {
      // A fellow fixes a name in a story they shared (speech-to-text gets companies, colleges, places, people
      // and events wrong). Only a name can change: a short phrase that's in the story, swapped everywhere it
      // appears, for another short phrase. The rest of the story stays as they shared it. Its read-back was
      // written from the old words, so the same swap goes through that too.
      const id = storyId(body.storyId);
      const from = cleanText(body.from, NAME_MAX + 1, true), to = cleanText(body.to, NAME_MAX + 1, true);
      const words = (s: string) => s.split(" ").filter(Boolean).length;
      if (!from || !to) throw new FellowInputError("Add the name as it's written, and the right name.");
      if (from.length > NAME_MAX || to.length > NAME_MAX || words(from) > NAME_WORDS || words(to) > NAME_WORDS) {
        throw new FellowInputError(`Only names can be changed here, up to ${NAME_WORDS} words each.`);
      }
      await withFellowLock(fellow, async (tx) => {
        const row = rows<{ text: string; coach: unknown }>(await tx.execute(sql`SELECT text, coach FROM ugc_creator_stories WHERE id = ${id} AND creator_id = ${fellow.id}`))[0];
        if (!row) throw new FellowInputError("That story isn't on your page.", 404);
        const fixed = swapName(row.text, from, to);
        if (fixed === null) throw new FellowInputError(`"${from}" isn't in this story. Type it exactly as it's written there.`);
        if (fixed.length > STORY_MAX) throw new FellowInputError("That would make the story longer than 8,000 characters.");
        const coach = row.coach && typeof row.coach === "object" ? { ...(row.coach as Record<string, unknown>) } : null;
        if (coach) {
          const swap = (v: unknown) => (typeof v === "string" ? swapName(v, from, to) ?? v : v);
          for (const key of ["heard", "useful", "skip", "next"]) if (Array.isArray(coach[key])) coach[key] = (coach[key] as unknown[]).map(swap);
          coach.tip = swap(coach.tip);
        }
        await tx.execute(sql`
          UPDATE ugc_creator_stories SET text = ${fixed}, coach = ${coach ? JSON.stringify(coach) : null}::jsonb
          WHERE id = ${id} AND creator_id = ${fellow.id}
        `);
      });
      return;
    }
    case "coach":
      await coachTalk(fellow, body.storyIds);
      return;
    default:
      throw new FellowInputError("Unknown request.");
  }
}

const NAME_MAX = 60;
const NAME_WORDS = 6;
/** The text with every whole-word match of `from` (any case) swapped for `to`, or null when there's none. */
export function swapName(text: string, from: string, to: string): string | null {
  const re = new RegExp(`(?<![\\p{L}\\p{N}])${from.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![\\p{L}\\p{N}])`, "giu");
  if (!re.test(text)) return null;
  re.lastIndex = 0;
  return text.replace(re, () => to);
}

const storyId = (v: unknown) => {
  const n = typeof v === "number" ? v : typeof v === "string" && /^\d{1,10}$/.test(v) ? Number(v) : NaN;
  if (!Number.isInteger(n) || n <= 0 || n > 2147483647) throw new FellowInputError("That story isn't on your page.", 404);
  return n;
};

// ---------------------------------------------------------------- reading a talk back

/** A long talk is saved in parts of up to 8,000 characters; this many parts is well over an hour of talking. */
const TALK_PARTS_MAX = 12;
const FEEDBACK_DOWN = "Feedback isn't available right now. Your story is saved; try again in a minute.";
const FEEDBACK_DONE_TRYING = "We couldn't get feedback on this story. It's saved, and the team still gets it for your posts.";

/** Read-backs a story can still ask for (COACH_TRIES_MAX, less the ones tried). A story read back already has none left. */
export function coachTriesLeft(raw: unknown): number {
  const c = raw && typeof raw === "object" ? (raw as Record<string, unknown>) : null;
  if (c && Array.isArray(c.heard)) return 0;
  const tries = typeof c?.tries === "number" && Number.isFinite(c.tries) ? c.tries : 0;
  return Math.max(0, COACH_TRIES_MAX - tries);
}
// The same count in SQL, on ugc_creator_stories.coach.
const TRIES_SQL = sql.raw(`COALESCE(CASE WHEN jsonb_typeof(coach->'tries') = 'number' THEN (coach->>'tries')::numeric END, 0)`);

/** What the read-back knows about the fellow: their course and what they want, from their application. */
async function coachProfile(fellow: FellowRow): Promise<CoachProfile> {
  const app = fellow.application_id
    ? rows<Row>(await db.execute(sql`
        SELECT course, year_of_study, target_roles, looking_for, fellowship_goals::text AS goals, topics::text AS topics, avoid_topics
        FROM ugc_applications WHERE id = ${fellow.application_id}
      `).catch(() => ({ rows: [] })))[0] ?? {}
    : {};
  // JSON lists from the application form read as plain comma lists.
  const plain = (v: unknown) => String(v ?? "").replace(/^\[|\]$/g, "").replace(/"/g, "").replace(/\s+/g, " ").trim().slice(0, 300);
  return {
    first: firstNameOf(fellow.full_name),
    course: [plain(app.year_of_study), plain(app.course)].filter(Boolean).join(" "),
    college: fellow.college ?? "",
    field: fellow.field ?? "",
    wants: [plain(app.looking_for), plain(app.target_roles) && `roles like ${plain(app.target_roles)}`, plain(app.goals), plain(app.topics) && `topics: ${plain(app.topics)}`].filter(Boolean).join("; "),
    avoid: plain(app.avoid_topics),
  };
}

/**
 * Reads one talk back to the fellow and keeps the read-back on the talk's last saved part. A talk is
 * the stories the page saved for it, sent as their ids. A story is read once, and only within a day of
 * being shared. A read that fails can be asked for again, up to COACH_TRIES_MAX tries in all (each claim
 * counts one, in the coach column as { tries }), so there are at most that many model calls per story (and
 * stories are capped at 30 a day). Two pages asking at once: the first claims the talk and the other leaves
 * it; a claim left by a read that died can be taken again after COACH_WAIT_MS, while tries are left. The
 * model is never called inside a transaction.
 */
export async function coachTalk(fellow: FellowRow, rawIds: unknown, ask?: CoachAsk): Promise<void> {
  const ids = Array.isArray(rawIds) ? [...new Set(rawIds.map(storyId))].sort((a, b) => a - b) : [];
  if (!ids.length || ids.length > TALK_PARTS_MAX) throw new FellowInputError("That story isn't on your page.", 404);
  const talk = rows<{ id: number; prompt: string | null; text: string; reply_to: number | null }>(await db.execute(sql`
    SELECT id, prompt, text, reply_to FROM ugc_creator_stories
    WHERE creator_id = ${fellow.id} AND id = ANY(${`{${ids.join(",")}}`}::int[]) AND created_at >= now() - interval '1 day'
    ORDER BY id
  `));
  if (talk.length !== ids.length) throw new FellowInputError("Feedback is given within a day of sharing a story. Share a new one to get feedback.", 404);
  const last = ids[ids.length - 1];
  const claimed = rows<{ tries: unknown }>(await db.execute(sql`
    UPDATE ugc_creator_stories SET coach = jsonb_build_object('pending', true, 'at', now(), 'tries', ${TRIES_SQL} + 1)
    WHERE id = ${last} AND creator_id = ${fellow.id} AND ${TRIES_SQL} < ${COACH_TRIES_MAX}
      AND (coach IS NULL OR coach->>'failed' = 'true'
        OR (coach->>'pending' = 'true' AND (coach->>'at')::timestamptz < now() - ${`${COACH_WAIT_MS / 1000} seconds`}::interval))
    RETURNING coach->'tries' AS tries
  `));
  if (!claimed.length) {
    // Read already, or being read right now: the fresh view shows which. Out of tries: say so.
    const row = rows<{ coach: unknown }>(await db.execute(sql`SELECT coach FROM ugc_creator_stories WHERE id = ${last} AND creator_id = ${fellow.id}`))[0];
    const c = row?.coach as { pending?: unknown; heard?: unknown } | null | undefined;
    if (c && c.pending !== true && !Array.isArray(c.heard) && coachTriesLeft(c) <= 0) throw new FellowInputError(FEEDBACK_DONE_TRYING, 409);
    return;
  }
  const lastTry = Number(claimed[0].tries) >= COACH_TRIES_MAX;
  try {
    const earlier = rows<{ prompt: string | null; text: string; coach: unknown }>(await db.execute(sql`
      SELECT prompt, text, coach FROM ugc_creator_stories
      WHERE creator_id = ${fellow.id} AND NOT (id = ANY(${`{${ids.join(",")}}`}::int[]))
      ORDER BY created_at DESC LIMIT 8
    `)).map((s) => {
      const heard = (s.coach as { heard?: unknown } | null)?.heard;
      return Array.isArray(heard) && typeof heard[0] === "string" ? heard[0] : `${s.prompt ? s.prompt + ": " : ""}${s.text.slice(0, 140)}`;
    });
    // A follow-up answer is read with the story it follows up (that talk's parts, as its read-back lists them).
    let followsUp: string | null = null;
    if (talk[0].reply_to) {
      const parent = rows<{ coach: unknown }>(await db.execute(sql`SELECT coach FROM ugc_creator_stories WHERE id = ${talk[0].reply_to} AND creator_id = ${fellow.id}`))[0];
      const parts = (parent?.coach as { parts?: unknown } | null | undefined)?.parts;
      const partIds = (Array.isArray(parts) ? parts : [talk[0].reply_to]).map(Number).filter((n) => Number.isInteger(n) && n > 0).slice(0, TALK_PARTS_MAX);
      followsUp = rows<{ text: string }>(await db.execute(sql`
        SELECT text FROM ugc_creator_stories WHERE creator_id = ${fellow.id} AND id = ANY(${`{${partIds.join(",")}}`}::int[]) ORDER BY id
      `)).map((r) => r.text).join("\n\n") || null;
    }
    const coach = await readBack({ profile: await coachProfile(fellow), asked: talk[0].prompt, talk: talk.map((t) => t.text).join("\n\n"), earlier, followsUp }, ask);
    await db.execute(sql`
      UPDATE ugc_creator_stories SET coach = ${JSON.stringify({ ...coach, parts: ids, at: new Date().toISOString() })}::jsonb
      WHERE id = ${last} AND creator_id = ${fellow.id}
    `);
  } catch (e) {
    // The try counts: the fellow can ask again straight away while tries are left.
    await db.execute(sql`
      UPDATE ugc_creator_stories SET coach = jsonb_build_object('failed', true, 'tries', coach->'tries', 'at', now())
      WHERE id = ${last} AND creator_id = ${fellow.id} AND coach->>'pending' = 'true'
    `).catch(() => {});
    if (e instanceof CoachUnavailable) {
      console.warn("[fellow-coach]", e.message);
      throw new FellowInputError(lastTry ? FEEDBACK_DONE_TRYING : FEEDBACK_DOWN, 503);
    }
    throw e;
  }
}

// ---------------------------------------------------------------- the fellow's own files
// Photos go on posts before they go out; LinkedIn's analytics export on posts that went out. Analytics
// screenshots are no longer collected, but the ones already saved can still be opened.

export const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
export { MAX_ANALYTICS_BYTES };
const XLSX_TYPE = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
const SHOTS_RETIRED = "Screenshots aren't needed any more. Upload the post's analytics export from LinkedIn instead.";
const IMAGE_COLUMN: Record<ImageKind, ReturnType<typeof sql.raw>> = { shot: sql.raw("screenshot_url"), photo: sql.raw("photo_url") };
const NOT_ON_POST: Record<ImageKind, string> = { shot: "That screenshot isn't on this post.", photo: "That photo isn't on this post." };

/** A post's column as a list. Something in it the page doesn't recognise is kept, never dropped. */
function entriesOf(raw: string | null): string[] {
  const entries = shotEntries(raw);
  if (raw?.trim() && !entries.length) entries.push(raw.trim());
  return entries;
}

/** The post's status, once it is one of the fellow's and not on hold; otherwise why not. */
function livePost(row: Row | undefined): string {
  if (!row || !["ready", "posted", "blocked"].includes(String(row.status))) throw new FellowInputError(TAKEN_BACK, 404);
  if (row.status === "blocked") throw new FellowInputError(ON_HOLD, 409);
  return String(row.status);
}

/** The post's photos, once it can take another; otherwise why not. */
async function photoEntries(exec: { execute: typeof db.execute }, fellow: FellowRow, id: number): Promise<string[]> {
  const weekEnd = addDays(weekOf(istDate()), 6);
  const row = rows<Row>(await exec.execute(sql`
    SELECT status, due_date <= ${weekEnd}::date AS open, photo_url
    FROM ugc_creator_posts WHERE id = ${id} AND creator_id = ${fellow.id}
  `))[0];
  if (livePost(row) !== "ready") throw new FellowInputError("This post is already posted, so its photos can't change now.", 409);
  if (!row!.open) throw new FellowInputError("That post isn't on your page yet.", 404);
  const raw = (row!.photo_url as string | null) ?? null;
  if (photoTokens(raw, fellow.id, id).length >= PHOTOS_PER_POST) {
    throw new FellowInputError(`This post has ${PHOTOS_PER_POST} photos, the most it can have. Remove one to add another.`, 409);
  }
  return entriesOf(raw);
}

const NO_STOCK = "We couldn't get a stock image just now. Try again in a minute, or add your own photo.";

/** One of the fellow's posts that's on their page and not out yet: what a photo can still be added to. */
async function openPost(fellow: FellowRow, rawPostId: unknown) {
  const id = postId(rawPostId);
  const weekEnd = addDays(weekOf(istDate()), 6);
  const row = rows<Row>(await db.execute(sql`
    SELECT status, due_date <= ${weekEnd}::date AS open, title, kind, photo_idea
    FROM ugc_creator_posts WHERE id = ${id} AND creator_id = ${fellow.id}
  `))[0];
  if (livePost(row) !== "ready") throw new FellowInputError("This post is already posted, so its photos can't change now.", 409);
  if (!row!.open) throw new FellowInputError("That post isn't on your page yet.", 404);
  return { id, title: String(row!.title ?? ""), kind: String(row!.kind ?? ""), photoIdea: (row!.photo_idea as string | null) ?? null };
}

// Which stock photos each fellow was offered and used (8 Dec 2026), so they're never offered the same ones twice.
// Only this page uses it.
let stockTable: Promise<unknown> | null = null;
const ensureStockTable = () => (stockTable ??= db.execute(sql`
  CREATE TABLE IF NOT EXISTS ugc_creator_stock_seen (
    creator_id INTEGER NOT NULL,
    post_id INTEGER NOT NULL,
    stock_id TEXT NOT NULL,
    used BOOLEAN NOT NULL DEFAULT false,
    at TIMESTAMPTZ NOT NULL DEFAULT now(),
    PRIMARY KEY (creator_id, post_id, stock_id)
  )
`).catch((e) => { stockTable = null; throw e; }));

/** Writes down photos offered for (or used on) one of the fellow's posts. Never stops the page if it fails. */
async function noteStock(fellow: FellowRow, post: number, ids: string[], used: boolean) {
  if (!ids.length) return;
  try {
    await ensureStockTable();
    for (const id of ids) {
      await db.execute(sql`INSERT INTO ugc_creator_stock_seen (creator_id, post_id, stock_id, used) VALUES (${fellow.id}, ${post}, ${id}, ${used})
        ON CONFLICT (creator_id, post_id, stock_id) DO UPDATE SET used = ugc_creator_stock_seen.used OR EXCLUDED.used`);
    }
  } catch (e) {
    console.error("[fellow-page] noting stock photos failed:", e instanceof Error ? e.message : "unknown");
  }
}

/** The photos a fellow shouldn't be offered for this post: offered for their other posts (last 120 days), or used. */
async function stockSeen(fellow: FellowRow, post: number): Promise<{ avoid: Set<string>; used: Set<string> }> {
  try {
    await ensureStockTable();
    const seen = rows<Row>(await db.execute(sql`SELECT post_id, stock_id, used FROM ugc_creator_stock_seen WHERE creator_id = ${fellow.id} AND (used OR at > now() - interval '120 days')`));
    const used = new Set(seen.filter((r) => r.used === true).map((r) => String(r.stock_id)));
    return { avoid: new Set(seen.filter((r) => r.used === true || Number(r.post_id) !== post).map((r) => String(r.stock_id))), used };
  } catch (e) {
    console.error("[fellow-page] reading stock photos seen failed:", e instanceof Error ? e.message : "unknown");
    return { avoid: new Set(), used: new Set() };
  }
}

const STUDOJO_FIRST = "Post your Studojo post first. This one unlocks once it's up.";
/**
 * Studojo posts first (the founder, 8 Dec 2026): a personal post can't be copied or marked posted while a Studojo
 * post due on or before it isn't up yet. The page shows it locked; this is the same rule on our side.
 */
async function refuseBeforeStudojo(q: { execute: typeof db.execute }, fellow: FellowRow, id: number) {
  const r = rows<Row>(await q.execute(sql`
    SELECT 1 FROM ugc_creator_posts p
    WHERE p.id = ${id} AND p.creator_id = ${fellow.id} AND p.status = 'ready' AND p.kind <> 'studojo'
      AND EXISTS (SELECT 1 FROM ugc_creator_posts s WHERE s.creator_id = ${fellow.id} AND s.kind = 'studojo' AND s.status = 'ready' AND s.due_date <= p.due_date)
  `));
  if (r.length) throw new FellowInputError(STUDOJO_FIRST, 409);
}

/** Photos for one of the fellow's posts: what they searched for (q), or else the ones we picked for the post. */
export async function stockPicks(fellow: FellowRow, rawPostId: unknown, q?: unknown): Promise<StockPick[]> {
  const post = await openPost(fellow, rawPostId);
  const seen = await stockSeen(fellow, post.id);
  try {
    if (q) return await stockSearch(q, undefined, seen.used);
    const picks = await stockFor(post, undefined, { avoid: seen.avoid });
    await noteStock(fellow, post.id, picks.map((p) => p.id), false);
    return picks;
  } catch (e) {
    console.error("[fellow-page] stock search failed:", e instanceof Error ? e.message : "unknown");
    throw new FellowInputError(NO_STOCK, 503);
  }
}

/** Saves one photo (a JPEG the page has already re-encoded) on one of the fellow's posts. */
export async function addFellowImage(kind: ImageKind, fellow: FellowRow, rawPostId: unknown, jpeg: Uint8Array, now = Date.now()): Promise<void> {
  if (kind === "shot") throw new FellowInputError(SHOTS_RETIRED, 410);
  const id = postId(rawPostId);
  if (jpeg.length > MAX_IMAGE_BYTES) throw new FellowInputError("That picture is too big to send.", 413);
  if (jpeg.length < 4 || jpeg[0] !== 0xff || jpeg[1] !== 0xd8 || jpeg[2] !== 0xff) {
    throw new FellowInputError("That file isn't a picture the page can use. Choose another one.", 415);
  }
  await photoEntries(db, fellow, id); // refuse early, before anything is stored
  const blob = proofBlob("photo", fellow.id, id, `${now}-${randomBytes(6).toString("hex")}`);
  await proofStore.put(blob, jpeg, "image/jpeg");
  try {
    await withFellowLock(fellow, async (tx) => {
      const entries = await photoEntries(tx, fellow, id);
      entries.push(`${PROOF_CONTAINER}/${blob}`);
      // A photo also answers "I don't have a photo for this".
      await tx.execute(sql`
        UPDATE ugc_creator_posts SET photo_url = ${JSON.stringify(entries)}, photo_help_at = NULL, updated_at = now()
        WHERE id = ${id} AND creator_id = ${fellow.id}
      `);
    });
  } catch (e) {
    await proofStore.remove(blob).catch(() => {});
    throw e;
  }
}

const imageToken = (kind: ImageKind, v: unknown) => {
  if (typeof v !== "string" || !SHOT_TOKEN.test(v)) throw new FellowInputError(NOT_ON_POST[kind], 404);
  return v;
};

/** Removes a photo, until the post goes out. */
export async function removeFellowImage(kind: ImageKind, fellow: FellowRow, rawPostId: unknown, rawToken: unknown): Promise<void> {
  if (kind === "shot") throw new FellowInputError(SHOTS_RETIRED, 410);
  const id = postId(rawPostId);
  const token = imageToken(kind, rawToken);
  const blob = proofBlob("photo", fellow.id, id, token);
  await withFellowLock(fellow, async (tx) => {
    const row = rows<Row>(await tx.execute(sql`
      SELECT status, photo_url FROM ugc_creator_posts WHERE id = ${id} AND creator_id = ${fellow.id}
    `))[0];
    const entries = shotEntries((row?.photo_url as string | null) ?? null);
    if (!entries.includes(`${PROOF_CONTAINER}/${blob}`)) throw new FellowInputError(NOT_ON_POST.photo, 404);
    if (row?.status !== "ready") throw new FellowInputError("This post is already posted, so its photos stay.", 409);
    const rest = entries.filter((e) => e !== `${PROOF_CONTAINER}/${blob}`);
    await tx.execute(sql`
      UPDATE ugc_creator_posts SET photo_url = ${rest.length ? JSON.stringify(rest) : null}, updated_at = now()
      WHERE id = ${id} AND creator_id = ${fellow.id}
    `);
  });
  await proofStore.remove(blob);
}

/** One of the fellow's own images (a photo, or a screenshot saved before they were retired), or null if it isn't on that post. */
export async function readFellowImage(kind: ImageKind, fellow: FellowRow, rawPostId: unknown, rawToken: unknown): Promise<Uint8Array | null> {
  const id = postId(rawPostId);
  const token = imageToken(kind, rawToken);
  const r = await db.execute(sql`SELECT ${IMAGE_COLUMN[kind]} AS images FROM ugc_creator_posts WHERE id = ${id} AND creator_id = ${fellow.id}`);
  const raw = (rows<Row>(r)[0]?.images as string | null) ?? null;
  if (!proofTokens(kind, raw, fellow.id, id).includes(token)) return null;
  return proofStore.get(proofBlob(kind, fellow.id, id, token));
}

const UPLOADS_PER_DAY = 10;
const UPLOADS_FULL = "That's a lot of uploads for one day. The latest one counts; try again tomorrow if it needs changing.";

// Each upload that gets as far as being read, kept until it's saved (Dec 2026, audit). One that's refused as not an
// export, or never finishes, stays here and counts toward the day's UPLOADS_PER_DAY with the saved ones, so a fellow's
// address can't send file after file to be read. Only this page uses it; its rows are a day or two old at most.
let attemptsTable: Promise<unknown> | null = null;
const ensureAttemptsTable = () => (attemptsTable ??= (async () => {
  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS ugc_creator_upload_attempts (
      id SERIAL PRIMARY KEY,
      creator_id INTEGER NOT NULL,
      at TIMESTAMPTZ NOT NULL DEFAULT now()
    )
  `);
  await db.execute(sql`CREATE INDEX IF NOT EXISTS ugc_creator_upload_attempts_creator ON ugc_creator_upload_attempts (creator_id, at)`);
})().catch((e) => { attemptsTable = null; throw e; }));

/**
 * Counts this upload against the day's limit before the file is read, under the fellow's lock (so a burst can't all
 * pass the check), and returns its attempt's id: the saved upload clears it. Throws UPLOADS_FULL past the limit.
 * Without the attempts table (it can't be made), only saved uploads count, as before; the reader has its own limits.
 */
async function claimUpload(fellow: FellowRow): Promise<number | null> {
  let ready = true;
  await ensureAttemptsTable().catch((e) => {
    ready = false;
    console.error("[fellow-page] upload attempts table unavailable:", e instanceof Error ? e.message : "unknown");
  });
  return withFellowLock(fellow, async (tx) => {
    const saved = Number(rows<Row>(await tx.execute(sql`
      SELECT count(*)::int AS n FROM ugc_creator_analytics WHERE creator_id = ${fellow.id} AND uploaded_at > now() - interval '1 day'
    `))[0]?.n ?? 0);
    if (!ready) {
      if (saved >= UPLOADS_PER_DAY) throw new FellowInputError(UPLOADS_FULL, 429);
      return null;
    }
    await tx.execute(sql`DELETE FROM ugc_creator_upload_attempts WHERE creator_id = ${fellow.id} AND at < now() - interval '2 days'`);
    const tried = Number(rows<Row>(await tx.execute(sql`
      SELECT count(*)::int AS n FROM ugc_creator_upload_attempts WHERE creator_id = ${fellow.id} AND at > now() - interval '1 day'
    `))[0]?.n ?? 0);
    if (saved + tried >= UPLOADS_PER_DAY) throw new FellowInputError(UPLOADS_FULL, 429);
    return Number(rows<Row>(await tx.execute(sql`INSERT INTO ugc_creator_upload_attempts (creator_id) VALUES (${fellow.id}) RETURNING id`))[0].id);
  });
}

/** An attempt that didn't count against the fellow (storage or the database failed, not their file): forgotten. */
async function forgetAttempt(attempt: number | null) {
  if (attempt == null) return;
  await db.execute(sql`DELETE FROM ugc_creator_upload_attempts WHERE id = ${attempt}`).catch(() => {});
}

/**
 * Saves LinkedIn's content analytics export (the whole account over a period, usually the last 7 days)
 * and reads it. The file and everything in it are kept, a row an upload: the same week uploaded twice
 * keeps both, and the newest counts. Each of the fellow's posted posts listed in it, matched by the
 * activity number in its saved link, gets its impressions from the file, as if typed, but only when it
 * was published inside the period (for an older post the file counts only that period's impressions) and
 * the file's count is higher than the one saved (Dec 2026: a number the fellow typed, higher than the
 * file's, was overwritten). Reactions and comments stay as they are (the file has no counts of them for
 * each post). Uploads refused as not an export count toward the day's limit too (see claimUpload).
 */
export async function addFellowAnalytics(fellow: FellowRow, file: Uint8Array, now = Date.now()): Promise<void> {
  if (file.length > MAX_ANALYTICS_BYTES) throw new FellowInputError("That file is too big to be LinkedIn's analytics export.", 413);
  if (!looksLikeXlsx(file)) throw new FellowInputError(NOT_AN_EXPORT, 415);
  const attempt = await claimUpload(fellow);
  let week: WeekAnalytics;
  try {
    week = await readAnalyticsExport(file, now);
  } catch (e) {
    if (e instanceof AnalyticsFileError) {
      // Logged with the number that was refused, so a fellow's "it shows an error" can be looked into (Dec 2026: one
      // couldn't be, the file isn't kept). Only the fellow's id and the number, never the file.
      console.warn(`fellow ${fellow.id}: analytics file refused: ${e.detail ?? e.message}`);
      throw new FellowInputError(e.message, 422); // the attempt stays, and counts
    }
    await forgetAttempt(attempt);
    throw e;
  }
  const blob = proofBlob("analytics", fellow.id, null, `${now}-${randomBytes(6).toString("hex")}`);
  const ref = `${PROOF_CONTAINER}/${blob}`;
  try {
    await proofStore.put(blob, file, XLSX_TYPE);
  } catch (e) {
    await forgetAttempt(attempt);
    throw e;
  }
  try {
    await withFellowLock(fellow, async (tx) => {
      const mine = rows<{ id: number; post_url: string; posted_at: string | Date | null }>(await tx.execute(sql`
        SELECT id, post_url, posted_at FROM ugc_creator_posts
        WHERE creator_id = ${fellow.id} AND status = 'posted' AND post_url IS NOT NULL
      `));
      const byActivity = new Map(mine.map((p) => [activityOf(p.post_url), p] as const).filter(([a]) => a));
      const posts = week.posts.map((p) => ({ ...p, postId: byActivity.get(activityOf(p.url) ?? "")?.id ?? null }));
      const uploadedAt = new Date(now).toISOString();
      await tx.execute(sql`
        INSERT INTO ugc_creator_analytics (creator_id, file_url, period_start, period_end, data, uploaded_at)
        VALUES (${fellow.id}, ${ref}, ${week.periodStart}::date, ${week.periodEnd}::date, ${JSON.stringify({ ...week, posts })}::jsonb, ${uploadedAt}::timestamptz)
      `);
      // Saved: it counts as an upload now, not as an attempt.
      if (attempt != null) await tx.execute(sql`DELETE FROM ugc_creator_upload_attempts WHERE id = ${attempt}`);
      for (const p of posts) {
        const own = mine.find((m) => m.id === p.postId);
        const published = p.publishedOn ?? (own?.posted_at ? istDate(new Date(own.posted_at).getTime()) : null);
        if (!own || p.impressions == null || !week.periodStart || !published || published < week.periodStart) continue;
        const metrics = p.engagements != null ? { impressions: p.impressions, engagements: p.engagements } : { impressions: p.impressions };
        // Only a higher count than the one saved (as the page and the admin count it: a saved number needs its time).
        await tx.execute(sql`
          UPDATE ugc_creator_posts
          SET impressions = ${p.impressions}, metrics_at = now(), updated_at = now(),
              analytics = ${JSON.stringify({ uploadedAt, file: ref, postedOn: p.publishedOn, postUrl: p.url, metrics, demographics: {} })}::jsonb
          WHERE id = ${own.id} AND creator_id = ${fellow.id} AND status = 'posted'
            AND (impressions IS NULL OR metrics_at IS NULL OR impressions < ${p.impressions})
        `);
      }
    });
  } catch (e) {
    await proofStore.remove(blob).catch(() => {});
    await forgetAttempt(attempt);
    throw e;
  }
}
