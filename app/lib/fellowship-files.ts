// Numbers for the fellows' posts from their LinkedIn files (ugc_creator_analytics: each upload keeps every post the
// file lists, with its link, the day it went up and its impressions). Pure functions, tested in
// app/lib/fellowship-files.test.mjs. The same rules as the admin panel's copy (Studojo1/admin-panel
// app/lib/fellowship-files.ts), so a fellow's page and the admin count their posts the same way.
//
// 26 Nov 2026: the fellow page only took numbers the upload itself saved on a post, which needs an
// "activity:<id>" link, so a fellow who uploaded every week still saw "Add" on posts their files covered.
// Until 21 Nov 2026 no upload was ever matched to a post: the page matched on "activity:<id>" in the link, and the
// file lists every post as linkedin.com/posts/<name>_<opening-words>-share-<id> (or -ugcPost-<id>). So the admin
// counted only numbers fellows typed in, and the goal looked stuck. Here a file's post is matched to one of ours by
// its LinkedIn id, or else by its opening words, which LinkedIn puts in the link.

export interface FilePost { url: string | null; publishedOn: string | null; impressions: number | null }
export interface FileWeek { uploadedAt: string; periodStart: string | null; periodEnd: string | null; posts: FilePost[] }
/** ownLine: the line the fellow added to the top of the post (ugc_creator_posts.own_line), if any. */
export interface OurPost { id: number; body: string; url: string | null; postedAt: string | null; status: string; ownLine?: string | null }
export interface FileNumbers { impressions: number; uploadedAt: string; periodEnd: string | null; url: string | null }

const LINKEDIN_ID = /(?:activity|share|ugcPost)[:-](\d{15,22})/i;
/** The post's LinkedIn id from its link (activity, share or ugcPost), or null. */
export function linkedInId(url: string | null | undefined): bigint | null {
  const m = LINKEDIN_ID.exec(url ?? "");
  return m ? BigInt(m[1]) : null;
}

/**
 * LinkedIn ids carry the moment they were made in their top bits (milliseconds). One post has an activity id and a
 * share (or ugcPost) id made within moments of each other, so a link of either kind finds the same post.
 * Usually under a second apart, but Varad's "A search bar assumes..." (11 Nov 2026) had its two ids 12 seconds apart,
 * so the window is a minute (27 Nov 2026). Nobody puts up two different posts within the same minute.
 */
export const SAME_POST_MS = 60_000n;
export function sameLinkedInPost(a: bigint | null, b: bigint | null): boolean {
  if (a == null || b == null) return false;
  if (a === b) return true;
  const gap = (a >> 22n) - (b >> 22n);
  return (gap < 0n ? -gap : gap) <= SAME_POST_MS;
}

/** Words as LinkedIn writes them into a post's link: lower case, apostrophes dropped, anything else splits. */
export const wordsOf = (text: string) => text.toLowerCase().replace(/['’]/g, "").split(/[^a-z0-9]+/).filter(Boolean);
/** The opening words LinkedIn puts in a /posts/ link (name_opening-words-share-id), or null for any other link. */
export function linkWords(url: string | null | undefined): string[] | null {
  const m = /\/posts\/[^_/?#]+_(.+?)-(?:share|ugcPost|activity)-\d{15,22}/i.exec(url ?? "");
  return m ? m[1].split("-").filter(Boolean) : null;
}
/** At least this many opening words must agree (as many as both have, LinkedIn cuts long openings short). */
export const MIN_WORDS = 5;
const PARTNERSHIP_LINE = /^in partnership with studojo/i;
/**
 * What a post can open with on LinkedIn, as words: its text as we wrote it; the fellow's own line, then the text
 * (the page offers a line of their own to put first); and the text without a first line "In partnership with
 * Studojo..." (fellows who leave that line out). Dec 2026: only the text itself was tried, so a post that went up
 * with the fellow's line on top, or without the partnership line, never matched its file.
 */
export function openingWords(body: string, ownLine?: string | null): string[][] {
  const out = [wordsOf(body)];
  if (ownLine && ownLine.trim()) out.push(wordsOf(`${ownLine} ${body}`));
  const lines = body.replace(/^\s+/, "").split("\n");
  if (PARTNERSHIP_LINE.test(lines[0])) out.push(wordsOf(lines.slice(1).join("\n")));
  return out;
}
/** Whether the link's words agree with the start of one of the openings (words from linkWords and openingWords). */
export function sameOpeningWords(lw: string[] | null, openings: string[][]): boolean {
  if (!lw) return false;
  return openings.some((bw) => {
    const k = Math.min(lw.length, bw.length);
    if (k < MIN_WORDS) return false;
    for (let i = 0; i < k; i++) if (lw[i] !== bw[i]) return false;
    return true;
  });
}
export function sameOpening(body: string, url: string | null | undefined, ownLine?: string | null): boolean {
  return sameOpeningWords(linkWords(url), openingWords(body, ownLine));
}

const day = (iso: string | null) => (iso ? new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(iso)) : null);

/**
 * One fellow's posted posts and their LinkedIn files: the impressions each post has in them. A file counts a post in
 * full only when the post went up inside the file's period (for an older post it has only that period's share), and
 * the highest count across the files wins (each is a count so far). A file's post that could be more than one of
 * ours is left out, never guessed.
 */
export function numbersFromFiles(posts: OurPost[], weeks: FileWeek[]): Map<number, FileNumbers> {
  const posted = posts.filter((p) => p.status === "posted");
  const ids = new Map(posted.map((p) => [p.id, linkedInId(p.url)] as const));
  // Each post's openings are worked out once, not once for every post in every file.
  const openings = new Map(posted.map((p) => [p.id, openingWords(p.body, p.ownLine)] as const));
  const out = new Map<number, FileNumbers>();
  for (const w of weeks) {
    if (!w.periodStart) continue;
    for (const x of w.posts) {
      if (x.impressions == null || !Number.isFinite(x.impressions)) continue;
      const xid = linkedInId(x.url);
      // The same id first, then an id made moments apart (activity and share), then the opening words.
      let match = xid == null ? [] : posted.filter((p) => ids.get(p.id) === xid);
      if (!match.length) match = posted.filter((p) => sameLinkedInPost(ids.get(p.id) ?? null, xid));
      if (!match.length) {
        const lw = linkWords(x.url);
        match = lw ? posted.filter((p) => sameOpeningWords(lw, openings.get(p.id)!)) : [];
      }
      if (match.length !== 1) continue;
      const p = match[0];
      const published = x.publishedOn ?? day(p.postedAt);
      if (!published || published < w.periodStart) continue;
      const had = out.get(p.id);
      if (!had || x.impressions > had.impressions) out.set(p.id, { impressions: x.impressions, uploadedAt: w.uploadedAt, periodEnd: w.periodEnd, url: x.url });
    }
  }
  return out;
}

/** One upload as stored (ugc_creator_analytics: period dates and data->'posts'), read defensively. */
export function fileWeekOf(row: { uploaded_at: unknown; period_start: unknown; period_end: unknown; posts: unknown }): FileWeek {
  const list = Array.isArray(row.posts) ? row.posts : [];
  const at = row.uploaded_at instanceof Date ? row.uploaded_at.toISOString() : typeof row.uploaded_at === "string" ? row.uploaded_at : "";
  return {
    uploadedAt: at,
    periodStart: typeof row.period_start === "string" ? row.period_start.slice(0, 10) : null,
    periodEnd: typeof row.period_end === "string" ? row.period_end.slice(0, 10) : null,
    posts: list.map((x) => (x && typeof x === "object" ? (x as Record<string, unknown>) : {})).map((x) => ({
      url: typeof x.url === "string" ? x.url : null,
      publishedOn: typeof x.publishedOn === "string" ? x.publishedOn : null,
      impressions: typeof x.impressions === "number" ? x.impressions : null,
    })),
  };
}

interface PostRowLike { id: number; body: string; own_line?: string | null; post_url: string | null; posted_at: string | Date | null; status: string; impressions: number | null; metrics_at: string | Date | null; analytics?: unknown }
/**
 * A fellow's posts with the impressions their LinkedIn files have for them, where those are higher than what is
 * saved on the post (typed in, or saved by an upload). As the admin counts them: the higher number wins.
 */
export function postsWithFileNumbers<T extends PostRowLike>(posts: T[], weeks: FileWeek[]): T[] {
  if (!weeks.length) return posts;
  const iso = (v: string | Date | null) => (v == null ? null : v instanceof Date ? v.toISOString() : v);
  const found = numbersFromFiles(posts.map((p) => ({ id: p.id, body: p.body ?? "", ownLine: p.own_line ?? null, url: p.post_url, postedAt: iso(p.posted_at), status: p.status })), weeks);
  return posts.map((p) => {
    const n = found.get(p.id);
    if (!n || (p.impressions != null && p.metrics_at != null && p.impressions >= n.impressions)) return p;
    return { ...p, impressions: n.impressions, metrics_at: n.uploadedAt, analytics: { uploadedAt: n.uploadedAt, postUrl: n.url, metrics: { impressions: n.impressions } } };
  });
}
