// The Growth Fellowship student page: turns one fellow's rows into the view the
// page renders (studojo.com/fellowship-growth/<slug>). Pure functions, no
// database, so the rules are tested directly (fellow-view.test.mjs).
//
// The tables belong to the admin panel (admin-panel app/lib/ugc-creators.server.ts),
// which creates them and holds the same week rules. Keep these in step:
// weeks run Wednesday to Tuesday, India time; a post belongs to the week of its
// due date; a week is complete when it has posts and every one is posted; the
// run counts complete weeks back from last week (this week joins it once complete).
//
// Only allow-listed columns ever reach this file. The page must never carry the
// team's notes, Claude's analysis, drafts, contact details or another fellow's
// identity (unless the programme rules turn cohort names on).

export interface FellowRow {
  id: number;
  slug: string;
  full_name: string;
  college: string | null;
  field: string | null;
  cohort: string | null;
  status: string;
  connections_at_join: number | null;
  joined_at: string | Date;
  linkedin_url: string | null;
  application_id: number | null;
  /** The programme they're on when it isn't the fellowship itself ("Internship 2.0", the founder, 8 Dec 2026). */
  programme_label?: string | null;
}

export interface ApplicationRow {
  course: string | null;
  year_of_study: string | null;
  city: string | null;
}

export interface FellowPostRow {
  id: number;
  title: string;
  body: string;
  kind: string;
  due_date: string | Date;
  /** The day it was first meant for, when a missed post has moved up the calendar since (admin, 29 Nov 2026). */
  planned_due?: string | Date | null;
  status: string;
  copied_at: string | Date | null;
  own_line: string | null;
  posted_at: string | Date | null;
  post_url: string | null;
  impressions: number | null;
  reactions: number | null;
  comments: number | null;
  metrics_at: string | Date | null;
  screenshot_url?: string | null;
  photo_idea?: string | null;
  photo_url?: string | null;
  photo_help_at?: string | Date | null;
  analytics?: unknown;
  /** The fellow's own version of the post, waiting for the team, and the team's note when they kept the original. */
  rewrite_body?: string | null;
  rewrite_at?: string | Date | null;
  rewrite_reply?: string | null;
}

export interface StoryRow {
  id: number;
  prompt: string | null;
  text: string;
  spoken: boolean;
  created_at: string | Date;
  /** The talk's read-back (fellow-coach.server.ts), kept on its last saved part; { pending, at } while it's being read. */
  coach?: unknown;
  reply_to?: number | null;
}

/** How long a read-back may take before the page offers to ask again, and how long a story can still get one. */
export const COACH_WAIT_MS = 2 * 60_000;
export const COACH_WINDOW_MS = 24 * 3600_000;

type StoryCoach = { heard: string[]; useful: string[]; skip: string[]; next: string[]; tip: string };
const coachLines = (v: unknown) => (Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : []);

/**
 * A story as the page shows it, with its read-back. A long talk is saved in parts and read back once, on
 * its last part; the other parts it covered don't offer feedback of their own.
 */
function storyViews(stories: StoryRow[], nowMs: number) {
  const coachOf = (s: StoryRow) => (s.coach && typeof s.coach === "object" ? (s.coach as Record<string, unknown>) : null);
  const covered = new Set(stories.flatMap((s) => {
    const parts = coachOf(s)?.parts;
    return Array.isArray(parts) ? parts.map(Number).filter((id) => id !== s.id) : [];
  }));
  return stories
    .slice()
    .sort((a, b) => toMs(b.created_at) - toMs(a.created_at))
    .map((s) => {
      const c = coachOf(s);
      const done = c && Array.isArray(c.heard);
      const reading = !!c && c.pending === true && nowMs - toMs(c.at as string) < COACH_WAIT_MS;
      const coach: StoryCoach | null = done
        ? { heard: coachLines(c.heard), useful: coachLines(c.useful), skip: coachLines(c.skip), next: coachLines(c.next), tip: typeof c.tip === "string" ? c.tip : "" }
        : null;
      return {
        id: String(s.id),
        prompt: s.prompt ?? "Your own topic",
        text: s.text,
        spoken: s.spoken,
        createdAt: istDateTime(toMs(s.created_at)),
        replyTo: s.reply_to ? String(s.reply_to) : null,
        coach,
        reading,
        canCoach: !coach && !reading && !covered.has(s.id) && nowMs - toMs(s.created_at) < COACH_WINDOW_MS,
      };
    });
}

export interface ConnectionRow {
  connections: number;
  recorded_at: string | Date;
}

export interface Milestone {
  id: string;
  weeks: number | null;
  name: string;
  detail: string;
}

export interface ProgrammeRules {
  postingDays?: string[];
  postsPerWeek?: number;
  studojoPerWeek?: number;
  partnershipLabel?: string;
  milestones?: { id: string; weeks: number; name: string; detail: string }[];
  hiringPipeline?: { id: string; name: string; detail: string };
}

/** The fellow's latest LinkedIn analytics export (ugc_creator_analytics): when it came in, its period, totals and demographics. */
export interface AnalyticsRow {
  uploaded_at: string | Date;
  period_start: string | null;
  period_end: string | null;
  totals: unknown;
  demographics?: unknown;
}

export interface FellowInput {
  fellow: FellowRow;
  application: ApplicationRow | null;
  posts: FellowPostRow[];
  stories: StoryRow[];
  connections: ConnectionRow[];
  rules: ProgrammeRules | null;
  analytics?: AnalyticsRow | null;
}

// ---------------------------------------------------------------- dates (India time)

const DAY = 86400000;
const IST_OFFSET = 330 * 60000;
const DOW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

/**
 * Milliseconds for a timestamp from the database. node-postgres hands back Date
 * objects, drizzle's execute can hand back text ("2026-10-27 14:10:00+00"),
 * and neither form is guaranteed to parse in every runtime, so normalise first.
 */
export function toMs(v: string | Date | null | undefined): number {
  if (v == null) return NaN;
  if (v instanceof Date) return v.getTime();
  let s = String(v).trim();
  const m = /^(\d{4}-\d{2}-\d{2})[ T](\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?)\s*(Z|[+-]\d{2}(?::?\d{2})?)?$/.exec(s);
  if (m) {
    let zone = m[3] ?? "Z";
    if (/^[+-]\d{2}$/.test(zone)) zone += ":00";
    else if (/^[+-]\d{4}$/.test(zone)) zone = zone.slice(0, 3) + ":" + zone.slice(3);
    s = `${m[1]}T${m[2]}${zone}`;
  } else if (/^\d{4}-\d{2}-\d{2}$/.test(s)) {
    s += "T00:00:00Z";
  }
  return new Date(s).getTime();
}

/** "YYYY-MM-DD" in India time for a moment. */
export function istDate(t: number | Date = Date.now()): string {
  const ms = t instanceof Date ? t.getTime() : t;
  return new Date(ms + IST_OFFSET).toISOString().slice(0, 10);
}

/** "YYYY-MM-DDTHH:MM:SS+05:30" in India time, the form the page reads. */
export function istDateTime(t: number): string {
  return new Date(t + IST_OFFSET).toISOString().slice(0, 19) + "+05:30";
}

/** A DATE column as "YYYY-MM-DD", whichever way the driver returned it. */
export function dayOf(v: string | Date): string {
  if (v instanceof Date) {
    // node-postgres turns a DATE into local midnight; read the calendar date back the same way.
    const y = v.getFullYear(), mo = v.getMonth() + 1, d = v.getDate();
    return `${y}-${String(mo).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
  }
  return String(v).slice(0, 10);
}

export function addDays(day: string, n: number): string {
  const [y, m, d] = day.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d) + n * DAY).toISOString().slice(0, 10);
}

/** The Wednesday of the week a "YYYY-MM-DD" date falls in: weeks run Wednesday to Tuesday (the founder, 5 Nov 2026). */
export function weekOf(day: string): string {
  const [y, m, d] = day.slice(0, 10).split("-").map(Number);
  const t = Date.UTC(y, m - 1, d);
  const dow = (new Date(t).getUTCDay() + 4) % 7; // Wednesday = 0
  return new Date(t - dow * DAY).toISOString().slice(0, 10);
}

function diffDays(a: string, b: string): number {
  return Math.round((Date.parse(b + "T00:00:00Z") - Date.parse(a + "T00:00:00Z")) / DAY);
}

const dowShort = (day: string) => DOW[new Date(day + "T00:00:00Z").getUTCDay()];

// ---------------------------------------------------------------- input checks

/**
 * The page address: first name and 8 random characters (admin-panel newCreatorSlug), or the older 8 hex
 * characters. The admin's backfill doesn't cap the name, so neither does this; lookups match exactly anyway.
 */
export const SLUG_RE = /^[a-z]{1,64}-[a-z0-9]{8}$/;

export function normaliseSlug(raw: string | undefined): string | null {
  const s = String(raw ?? "").trim().toLowerCase();
  return SLUG_RE.test(s) ? s : null;
}

// public/fellowship/feed.js checks links with the same pattern (LINK_OK): keep the two identical.
export const LINKEDIN_POST = /^(?:https?:\/\/)?(?:[a-z]{2,3}\.|www\.)?linkedin\.com\/(?:posts|feed\/update)\/[^\s<>"'?#/][^\s<>"']*$/i;

/**
 * A link to a LinkedIn post, as https://www.linkedin.com/..., or null. Tracking
 * parameters after "?" and trailing slashes are dropped; the post id is in the path.
 */
export function cleanPostUrl(raw: unknown): string | null {
  const s = String(raw ?? "").trim();
  if (!s || s.length > 600 || !LINKEDIN_POST.test(s)) return null;
  const path = s.replace(/^(?:https?:\/\/)?(?:[a-z]{2,3}\.|www\.)?linkedin\.com\//i, "").split(/[?#]/)[0].replace(/\/+$/, "");
  return `https://www.linkedin.com/${path}`;
}

/**
 * One post's own link, with its LinkedIn id, tested on the link as cleanPostUrl leaves it (with %3A read as ":"):
 * .../posts/<name>_<words>-activity-<id>-xxxx (or -share-, -ugcPost-), or .../feed/update/urn:li:activity:<id> (or
 * share, ugcPost). A profile's posts page (linkedin.com/posts/<name>) has no id (Dec 2026). The same as the server's
 * POST_LINK (fellow-page.server.ts postLinkOf) and the page's POST_LINK (public/fellowship/fellow.js): keep all three
 * identical.
 */
export const LINKEDIN_POST_LINK = /^https:\/\/www\.linkedin\.com\/(?:posts\/[^/]*-(?:activity|share|ugcPost)-\d{15,22}(?:-[^/]*)?|feed\/update\/urn:li:(?:activity|share|ugcPost):\d{15,22})$/i;

/**
 * LinkedIn's short link to a post: the phone app's "Copy link to post" gives https://lnkd.in/p/<code> (Dec 2026: a
 * fellow's page refused it, so she couldn't mark her posts). The server opens it once for the post's own link
 * (fellow-page.server.ts expandShortLink). The page's SHORT_LINK (public/fellowship/fellow.js): keep the two identical.
 */
export const LINKEDIN_SHORT_LINK = /^(?:https?:\/\/)?lnkd\.in\/p\/[A-Za-z0-9_-]{4,40}\/?$/i;

/** A whole number from what a student typed ("1,240", " 85 "), or null. */
export function wholeNumber(raw: unknown, max: number): number | null {
  if (typeof raw === "number") return Number.isInteger(raw) && raw >= 0 && raw <= max ? raw : null;
  const s = String(raw ?? "").replace(/[,\s]/g, "");
  if (!/^\d{1,9}$/.test(s)) return null;
  const n = Number(s);
  return n <= max ? n : null;
}

/** Plain text a student typed: control characters out, length capped. */
// Words after "her" that mean it's "you", not "your": "a photo of her at the fest", "her working on her laptop".
const HER_YOU = new Set("at in on with and or by from to near during while after before outside inside beside behind for of as".split(" "));

/**
 * A photo idea, said to the fellow. Claude writes it for the reviewer, about the fellow ("A photo of her at
 * her desk, or one with her dad"); their page shows it to them, so it reads "A photo of you at your desk, or
 * one with your dad". Their first name becomes "you" too. "They" and "their" are left as they are: they can
 * mean other people.
 */
export function toYou(text: string, first = ""): string {
  const name = first.trim();
  let s = text;
  if (name.length > 1) {
    const n = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    s = s.replace(new RegExp(`\\b${n}'s\\b`, "g"), "your").replace(new RegExp(`\\b${n}\\b`, "g"), "you");
  }
  s = s
    .replace(/\b(herself|himself)\b/gi, "yourself")
    .replace(/\b(she|he) (is|was|has)\b/gi, (_m, _p, v) => `you ${({ is: "are", was: "were", has: "have" } as Record<string, string>)[v.toLowerCase()]}`)
    .replace(/\b(she|he) ([a-z]+?)(ies|ches|shes|xes|oes|sses|s)\b/gi, (_m, _p, stem: string, end: string) =>
      `you ${stem}${({ ies: "y", ches: "ch", shes: "sh", xes: "x", oes: "o", sses: "ss" } as Record<string, string>)[end.toLowerCase()] ?? ""}`)
    .replace(/\b(she|he)\b/gi, "you")
    .replace(/\bhis\b/gi, "your")
    .replace(/\bhim\b/gi, "you")
    .replace(/\bher\b(\s+([A-Za-z]+))?/gi, (_m, gap: string | undefined, next: string | undefined) => {
      if (!next) return "you";
      const w = next.toLowerCase();
      return (HER_YOU.has(w) || w.endsWith("ing") ? "you" : "your") + gap;
    });
  // A sentence that now starts with "you" or "your" gets its capital back.
  return s.replace(/(^|[.!?]\s+)(you|your|yourself)\b/g, (_m, pre, w) => pre + w[0].toUpperCase() + w.slice(1));
}

export function cleanText(raw: unknown, max: number, oneLine = false): string {
  // eslint-disable-next-line no-control-regex -- stripping control characters is the point
  let s = String(raw ?? "").replace(/\r\n?/g, "\n").replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g, "");
  if (oneLine) s = s.replace(/\s+/g, " ");
  return s.trim().slice(0, max);
}

// ---------------------------------------------------------------- the programme

const DEFAULT_LABEL = "In partnership with Studojo";

// What fellows are asked to share. Their posts are written only from what they share. The founder (4 Nov 2026):
// why they chose their course, where they want to be and what they're proud of were covered on the selection
// call, so a new fellow is asked first for recent, specific moments, and those basics come later.
// A saved story keeps its prompt's text, so a prompt is never reworded once in use, only added or moved.
const CORE_PROMPTS = [
  "Something that happened this week that taught you something",
  "A time something didn't go to plan, and what you did next",
  "A conversation that changed how you think about your career",
  "A project or piece of work you're in the middle of right now",
  "A person who opened a door for you",
  "Something you do outside class that most people don't know about",
];
const MORE_PROMPTS = [
  "Something you learned the hard way",
  "A rejection that stung, and what it taught you",
  "The first time you were paid for your work, or the first thing you built",
  "A moment at college you'll remember for a long time",
  "Something that shaped who you are today",
  "An internship, project or job you're proud of",
  "Something you're proud of that isn't on your CV",
  "Why you chose your course, and whether you'd choose it again",
  "What you want to be doing a year from now, and what's in the way",
];
export const STORY_PROMPTS = [...CORE_PROMPTS, ...MORE_PROMPTS];

/** Stories a fellow is asked for before anything else on their page (counted as talks: talkCount). */
export const STORIES_WANTED = 3;

/** Parts of one talk saved this close together, with the same question, are one talk even before its read-back. */
export const TALK_GAP_MS = 15 * 60_000;

/**
 * How many talks a fellow has shared: what counts toward joining, and the one count of stories the page shows (the
 * founder, 12 Dec 2026). Main stories only: a follow-up answer belongs to the story it follows up. The parts of one
 * long talk (saved as separate stories) count once: the parts its read-back lists (coach.parts), or, for parts with
 * no read-back yet, consecutive stories with the same question saved within 15 minutes of each other.
 */
export function talkCount(stories: StoryRow[]): number {
  const main = stories.filter((s) => !s.reply_to).sort((a, b) => toMs(a.created_at) - toMs(b.created_at) || a.id - b.id);
  const ids = new Set(main.map((s) => s.id));
  const talkOf = new Map<number, number>(); // story id -> the read-back's story id, for parts a read-back lists
  for (const s of main) {
    const parts = s.coach && typeof s.coach === "object" ? (s.coach as Record<string, unknown>).parts : null;
    if (!Array.isArray(parts)) continue;
    for (const id of [s.id, ...parts.map(Number)]) if (ids.has(id) && !talkOf.has(id)) talkOf.set(id, s.id);
  }
  const seen = new Set<number>();
  let talks = 0;
  main.forEach((s, i) => {
    const t = talkOf.get(s.id);
    if (t != null) {
      if (!seen.has(t)) { seen.add(t); talks++; }
      return;
    }
    const prev = main[i - 1];
    const samePart = prev && !talkOf.has(prev.id) && prev.prompt === s.prompt && toMs(s.created_at) - toMs(prev.created_at) <= TALK_GAP_MS;
    if (!samePart) talks++;
  });
  return talks;
}

/** How many posts after this week the page lists under Coming up. */
export const COMING_UP_MAX = 10;

/**
 * The prompts in the order to ask them: the basics this fellow hasn't answered, in order; then the
 * other unanswered ones, starting somewhere new each day; answered ones last.
 */
export function promptOrder(answered: (string | null)[], today: string): string[] {
  const used = new Set(answered.filter(Boolean));
  const more = MORE_PROMPTS.filter((p) => !used.has(p));
  const shift = more.length ? Math.abs(diffDays("2026-01-01", today)) % more.length : 0;
  return [
    ...CORE_PROMPTS.filter((p) => !used.has(p)),
    ...more.slice(shift), ...more.slice(0, shift),
    ...STORY_PROMPTS.filter((p) => used.has(p)),
  ];
}

// The rules row is JSON the team edits: take text fields only when they are text.
const textOf = (v: unknown, fallback = ""): string => (typeof v === "string" ? v : typeof v === "number" ? `${v}` : fallback);

export function milestonesOf(rules: ProgrammeRules | null): Milestone[] {
  // A list of whole-week milestones; anything else the row might hold is skipped, never fatal.
  const raw: unknown[] = Array.isArray(rules?.milestones) ? (rules?.milestones as unknown[]) : [];
  const list: Milestone[] = raw
    .map((x) => (x && typeof x === "object" ? (x as Record<string, unknown>) : {}))
    .filter((m) => Number.isInteger(m.weeks) && (m.weeks as number) >= 1 && (m.weeks as number) <= 52 && textOf(m.name))
    .map((m) => ({ id: textOf(m.id, `m${m.weeks}`), weeks: m.weeks as number, name: textOf(m.name), detail: textOf(m.detail) }))
    .sort((a, b) => (a.weeks ?? 0) - (b.weeks ?? 0));
  const hp = rules?.hiringPipeline;
  if (hp && textOf(hp.name)) list.push({ id: textOf(hp.id, "pipeline"), weeks: null, name: textOf(hp.name), detail: textOf(hp.detail) });
  return list;
}

// ---------------------------------------------------------------- the view

/** A name as people write it on LinkedIn: words typed all in lower case get a capital ("veera allak" -> "Veera Allak"). */
export const displayName = (full: string) =>
  full.trim().split(/\s+/).map((w) => (w && w === w.toLowerCase() ? w[0].toUpperCase() + w.slice(1) : w)).join(" ");
export const firstNameOf = (full: string) => (displayName(full).split(" ")[0] || "").slice(0, 40);

// College, city and course as LinkedIn would show them, whatever case they were typed in. Words typed
// with capitals stay exactly as typed; only all-lower-case words change ("amity university" -> "Amity University").
const SMALL_WORDS = new Set(["of", "and", "for", "in", "at", "the", "&"]);
const ACRONYMS = new Set(["cse", "ece", "eee", "it", "ai", "ml", "ds", "hr"]);
export function tidyWords(text: string, acronyms = false): string {
  return text.trim().split(/\s+/).map((w, i) => {
    if (acronyms && ACRONYMS.has(w.toLowerCase())) return w.toUpperCase();
    if (!w || w !== w.toLowerCase()) return w;
    if (i > 0 && SMALL_WORDS.has(w)) return w;
    return w[0].toUpperCase() + w.slice(1);
  }).join(" ");
}
// "Bsc", "BSC", "b.sc" -> "B.Sc."; "BTech", "B. Tech" -> "B.Tech"; "Bcom" -> "B.Com". Anything else is left as typed.
const DEGREE = /^([bm])\.?\s?(tech|sc|com|des|e|a)\b\.?/i;
const DEGREE_TAIL: Record<string, string> = { tech: ".Tech", sc: ".Sc.", com: ".Com", des: ".Des", e: ".E.", a: "A" };
export function tidyCourse(course: string): string {
  const t = course.trim();
  const m = DEGREE.exec(t);
  const degree = m ? m[1].toUpperCase() + DEGREE_TAIL[m[2].toLowerCase()] : "";
  const rest = tidyWords(m ? t.slice(m[0].length) : t, true);
  return [degree, rest].filter(Boolean).join(" ");
}
// ---------------------------------------------------------------- the fellow's own files
// Three kinds, all in one private blob container:
// - the fellow's own photos for a post (photo_url, a JSON array of refs, oldest first):
//   "fellow-proof/<creatorId>/<postId>/photo/<token>.jpg". Every post goes out with one; the team can add
//   one from the admin panel in the same format.
// - LinkedIn's weekly analytics export, for the whole account (ugc_creator_analytics.file_url):
//   "fellow-proof/<creatorId>/analytics/<token>.xlsx".
// - analytics screenshots (screenshot_url): "fellow-proof/<creatorId>/<postId>/<token>.jpg". No longer
//   collected (the export replaced them); ones already saved can still be opened. A plain http(s) link the
//   team saved there is kept as it was.
export const PROOF_CONTAINER = "fellow-proof";
export const SHOT_TOKEN = /^\d{13}-[0-9a-f]{12}$/; // upload time in ms, then 12 random hex characters
export const PHOTOS_PER_POST = 4;
export type ImageKind = "shot" | "photo";
const IMAGE_DIR: Record<ImageKind, string> = { shot: "", photo: "photo/" };

export function shotEntries(raw: string | null | undefined): string[] {
  const t = (raw ?? "").trim();
  if (!t) return [];
  if (t.startsWith("[")) {
    try {
      const list: unknown = JSON.parse(t);
      return Array.isArray(list) ? list.filter((e): e is string => typeof e === "string") : [];
    } catch {
      return [];
    }
  }
  return /^https?:\/\//i.test(t) ? [t] : [];
}
/** Where a file is kept in the container: an image on its post, an analytics export on the fellow. */
export const proofBlob = (kind: ImageKind | "analytics", creatorId: number, postId: number | null, token: string) =>
  kind === "analytics" ? `${creatorId}/analytics/${token}.xlsx` : `${creatorId}/${postId}/${IMAGE_DIR[kind]}${token}.jpg`;
/** One post's images of one kind, by token (a screenshot list never includes photos, or the other way round). */
export function proofTokens(kind: ImageKind, raw: string | null | undefined, creatorId: number, postId: number): string[] {
  const prefix = `${PROOF_CONTAINER}/${creatorId}/${postId}/${IMAGE_DIR[kind]}`;
  return shotEntries(raw)
    .filter((e) => e.startsWith(prefix) && e.endsWith(".jpg"))
    .map((e) => e.slice(prefix.length, -".jpg".length))
    .filter((t) => SHOT_TOKEN.test(t));
}
export const photoTokens = (raw: string | null | undefined, creatorId: number, postId: number) => proofTokens("photo", raw, creatorId, postId);

/** When the post's numbers last came from an analytics export, or null if they never did. */
function analyticsAt(raw: unknown): number | null {
  const a = raw && typeof raw === "object" ? (raw as { uploadedAt?: unknown; metrics?: unknown }) : null;
  const ms = typeof a?.uploadedAt === "string" ? Date.parse(a.uploadedAt) : NaN;
  return a?.metrics && Number.isFinite(ms) ? ms : null;
}

/**
 * What the page shows from the latest export: its totals (impressions, people reached, followers) and the
 * top job title, location and industry of the people who saw the posts. It's the fellow's own LinkedIn data.
 */
function analyticsView(row: AnalyticsRow | null | undefined) {
  const at = row ? toMs(row.uploaded_at) : NaN;
  if (!row || !Number.isFinite(at)) return null;
  const t = row.totals && typeof row.totals === "object" ? (row.totals as Record<string, unknown>) : {};
  const n = (k: string) => (typeof t[k] === "number" && Number.isFinite(t[k]) ? (t[k] as number) : null);
  const day = (d: string | null) => (d && /^\d{4}-\d{2}-\d{2}$/.test(d) ? d : null);
  const demo = row.demographics && typeof row.demographics === "object" ? (row.demographics as Record<string, unknown>) : {};
  const top = (category: RegExp) => {
    const list = demo[Object.keys(demo).find((k) => category.test(k)) ?? ""];
    const first = Array.isArray(list) ? (list as { value?: unknown; pct?: unknown }[]).find((e) => typeof e?.value === "string" && typeof e?.pct === "number") : null;
    return first ? { value: (first.value as string).slice(0, 80), pct: first.pct as number } : null;
  };
  return {
    at: istDateTime(at),
    periodStart: day(row.period_start),
    periodEnd: day(row.period_end),
    impressions: n("impressions"),
    membersReached: n("membersReached"),
    newFollowers: n("newFollowers"),
    audience: { jobTitle: top(/job title|^titles?$/i), location: top(/location/i), industry: top(/industr/i) },
  };
}

// Year of study "Graduated" (or similar): the fellow is no longer a student, so the page never calls them one.
const GRADUATED = /graduat|alumn|passed out|completed|working|professional/i;

function initialsOf(full: string): string {
  const parts = full.trim().split(/\s+/).filter(Boolean);
  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
  return (first + last).toUpperCase() || "S";
}

/** "Cohort A", or "" when the team hasn't put the fellow in a cohort yet (the page then leaves it out). */
function cohortLabel(c: string | null): string {
  const s = (c ?? "").trim();
  if (!s) return "";
  return /^cohort\b/i.test(s) ? s : `Cohort ${s}`;
}

const isPosted = (p: { status: string }) => p.status === "posted";

export function buildFellowView(input: FellowInput, nowMs: number = Date.now()) {
  const { fellow, application, rules } = input;
  const today = istDate(nowMs);
  const thisWeek = weekOf(today);
  const label = rules?.partnershipLabel || DEFAULT_LABEL;

  // Posts by the week they're due ('ready' and 'posted'). A 'blocked' post is one the team has put on hold to
  // fix: it shows as a notice this week, and never counts as due or missed in any week.
  const posts = input.posts.filter((p) => p.status === "ready" || p.status === "posted");
  const onHold = input.posts.filter((p) => p.status === "blocked" && weekOf(dayOf(p.due_date)) === thisWeek);
  // A missed post moves up the calendar (the admin does it): it shows in the week it's due now, but counts toward
  // the week it was first meant for, so moving it never makes a week look complete.
  const dueWeek = (p: FellowPostRow) => weekOf(dayOf(p.due_date));
  const byWeek = new Map<string, FellowPostRow[]>();
  for (const p of posts) {
    const w = weekOf(dayOf(p.planned_due ?? p.due_date));
    if (!byWeek.has(w)) byWeek.set(w, []);
    byWeek.get(w)!.push(p);
  }
  const complete = (w: string) => {
    const ps = byWeek.get(w);
    return Boolean(ps && ps.length && ps.every(isPosted));
  };
  // Both exclude this week: the page adds it once it's complete (thisWeek.complete, on the same basis).
  let weeklyRun = 0;
  for (let w = addDays(thisWeek, -7); byWeek.has(w) && complete(w); w = addDays(w, -7)) weeklyRun++;
  const pastComplete = [...byWeek.keys()].filter((w) => w < thisWeek && complete(w)).sort();
  const completedWeeks = pastComplete.length;

  // When each week-count milestone was reached: the day the m-th week was completed, in the order
  // weeks were completed (a late post can finish an earlier week after a later one).
  const reachedOn = pastComplete
    .map((w) => {
      const last = Math.max(...byWeek.get(w)!.map((p) => toMs(p.posted_at)).filter(Number.isFinite));
      return Number.isFinite(last) ? istDate(last) : addDays(w, 6);
    })
    .sort();
  const milestones = milestonesOf(rules).map((m) => {
    if (m.weeks == null) return { ...m, status: "later" as const, weeksToGo: null };
    if (completedWeeks >= m.weeks) return { ...m, status: "earned" as const, earnedOn: reachedOn[m.weeks - 1] ?? null };
    return { ...m, status: "later" as const, weeksToGo: m.weeks - completedWeeks };
  });
  // Week 1 is the week of the first post the team approved onto the page, not the week they joined
  // (the founder, 3 Nov 2026): the fellowship's clock starts when posts start arriving. Until then it's week 1.
  const firstDue = input.posts.filter((p) => p.status === "ready" || p.status === "posted" || p.status === "blocked").map((p) => dayOf(p.due_date)).sort()[0];
  const startWeek = firstDue ? weekOf(firstDue) : null;
  const firstOpen = milestones.find((m) => m.status === "later" && m.weeks != null);
  if (firstOpen) (firstOpen as { status: string }).status = "next";

  // Studojo posts first (the founder, 8 Dec 2026): a personal post stays locked while a Studojo post due on or
  // before it isn't up yet. The admin puts each week's Studojo posts on its first days.
  const studojoFirst = (p: FellowPostRow) => {
    if (p.kind === "studojo" || p.status !== "ready") return null;
    const due = dayOf(p.due_date);
    const first = input.posts
      .filter((q) => q.kind === "studojo" && q.status === "ready" && dayOf(q.due_date) <= due)
      .sort((a, b) => dayOf(a.due_date).localeCompare(dayOf(b.due_date)) || a.id - b.id)[0];
    return first ? { id: String(first.id), title: first.title, day: dowShort(dayOf(first.due_date)), date: dayOf(first.due_date) } : null;
  };

  const postView = (p: FellowPostRow) => {
    const due = dayOf(p.due_date);
    const postedMs = toMs(p.posted_at);
    const posted = isPosted(p) && Number.isFinite(postedMs);
    const hasNumbers = p.impressions != null && toMs(p.metrics_at) > 0;
    if (p.status === "blocked") {
      // On hold: the page shows only that it's being updated, never the text or the team's reason.
      return { id: String(p.id), day: dowShort(due), date: due, kind: p.kind === "studojo" ? "studojo" : "personal", title: p.title, body: "",
        status: "blocked", copiedAt: null, ownLine: null, postedAt: null, url: null, metrics: null, numbersDue: null, analyticsAt: null as string | null,
        photoIdea: null as string | null, photos: [] as string[], photoHelp: false,
        yourVersion: null as { text: string; at: string } | null, versionReply: null as string | null,
        waitsFor: null as { id: string; title: string; day: string; date: string } | null };
    }
    return {
      id: String(p.id),
      day: dowShort(due),
      date: due,
      kind: p.kind === "studojo" ? "studojo" : "personal",
      title: p.title,
      body: p.body,
      status: posted ? "posted" : "ready",
      copiedAt: Number.isFinite(toMs(p.copied_at)) ? istDateTime(toMs(p.copied_at)) : null,
      ownLine: p.own_line || null,
      postedAt: posted ? istDateTime(postedMs) : null,
      url: posted ? p.post_url : null,
      // Reactions and comments stay unknown (null) when only impressions came in, from the analytics export.
      metrics: hasNumbers ? { impressions: p.impressions ?? 0, reactions: p.reactions ?? null, comments: p.comments ?? null } : null,
      numbersDue: posted ? addDays(istDate(postedMs), 7) : null,
      // When their latest LinkedIn analytics export came in (its numbers are already in metrics).
      analyticsAt: posted && analyticsAt(p.analytics) != null ? istDateTime(analyticsAt(p.analytics)!) : null,
      photoIdea: p.photo_idea?.trim() ? toYou(p.photo_idea.trim(), firstNameOf(fellow.full_name)) : null,
      photos: photoTokens(p.photo_url, fellow.id, p.id),
      // Asked the team for a photo, and none has arrived yet.
      photoHelp: Number.isFinite(toMs(p.photo_help_at)) && !photoTokens(p.photo_url, fellow.id, p.id).length,
      // Their own version, with the team until they approve it (the post is locked meanwhile), or the team's note when they kept the original.
      yourVersion: !posted && p.rewrite_body ? { text: p.rewrite_body, at: Number.isFinite(toMs(p.rewrite_at)) ? istDateTime(toMs(p.rewrite_at)) : "" } : null,
      versionReply: !posted && !p.rewrite_body ? p.rewrite_reply || null : null,
      // The Studojo post to put up before this one unlocks, or null.
      waitsFor: posted ? null : studojoFirst(p),
    };
  };

  const postedOrder = (p: FellowPostRow) => { const ms = toMs(p.posted_at); return Number.isFinite(ms) ? ms : Number.MAX_SAFE_INTEGER; };
  const thisWeekPosts = posts.filter((p) => dueWeek(p) === thisWeek).sort((a, b) => dayOf(a.due_date).localeCompare(dayOf(b.due_date)) || a.id - b.id);
  const history = [...byWeek.keys()]
    .filter((w) => w < thisWeek)
    .sort()
    .reverse()
    .map((w) => {
      const ps = byWeek.get(w)!;
      return {
        week: w,
        complete: complete(w),
        due: ps.length,
        // Posts that week that never went up: they can still be marked posted, late. One that moved up to this
        // week or later can be posted there instead, so it's under moved.
        missed: ps
          .filter((p) => !isPosted(p) && dueWeek(p) < thisWeek)
          .sort((a, b) => dayOf(a.due_date).localeCompare(dayOf(b.due_date)) || a.id - b.id)
          .map((p) => {
            const v = postView(p);
            return { id: v.id, day: v.day, date: v.date, title: v.title, kind: v.kind, body: v.body, ownLine: v.ownLine,
              photoIdea: v.photoIdea, photos: v.photos, photoHelp: v.photoHelp, yourVersion: v.yourVersion, versionReply: v.versionReply, waitsFor: v.waitsFor };
          }),
        // Posts planned for that week that haven't gone up and have moved to this week or later (the queue moves a
        // missed post to the next free day): listed in their first week too, so a week's count (due) and its rows
        // (missed, moved and posts) always agree. date is the day it's due now.
        moved: ps
          .filter((p) => !isPosted(p) && dueWeek(p) >= thisWeek)
          .sort((a, b) => dayOf(a.due_date).localeCompare(dayOf(b.due_date)) || a.id - b.id)
          .map((p) => {
            const date = dayOf(p.due_date);
            return { id: String(p.id), day: dowShort(date), date, title: p.title, kind: p.kind === "studojo" ? "studojo" : "personal" };
          }),
        // Every posted one, in the order they went up (one marked posted with no time, last).
        posts: ps
          .filter(isPosted)
          .sort((a, b) => postedOrder(a) - postedOrder(b) || a.id - b.id)
          .map((p) => {
            const v = postView(p);
            // url: null when it was marked posted without its link, which can still be added (the page's Numbers).
            return { id: v.id, day: v.day, date: v.date, title: v.title, kind: v.kind, postedAt: v.postedAt, url: p.post_url ?? null, metrics: v.metrics, numbersDue: v.numbersDue, analyticsAt: v.analyticsAt };
          }),
      };
    });

  // Coming up (the founder, 12 Dec 2026): the next ready posts after this week, read-only on Post. A missed post moves
  // to the next free day, and fellows thought it had vanished when it moved past this week. Day and title only: each
  // is posted in its own week.
  const comingUp = posts
    .filter((p) => p.status === "ready" && dueWeek(p) > thisWeek)
    .sort((a, b) => dayOf(a.due_date).localeCompare(dayOf(b.due_date)) || a.id - b.id)
    .slice(0, COMING_UP_MAX)
    .map((p) => {
      const date = dayOf(p.due_date);
      return { id: String(p.id), day: dowShort(date), date, title: p.title, kind: p.kind === "studojo" ? "studojo" : "personal" };
    });

  // Connections: the count at joining (if they gave one), then each update (one a day, the last that day).
  // An unknown count stays unknown: never shown as 0, and never backdated to the join date.
  const joinedMs = toMs(fellow.joined_at);
  const joinedDay = Number.isFinite(joinedMs) ? istDate(joinedMs) : today;
  const atJoin = fellow.connections_at_join ?? null;
  const hist: { date: string; n: number }[] = atJoin != null ? [{ date: joinedDay, n: atJoin }] : [];
  for (const c of input.connections.slice().sort((a, b) => toMs(a.recorded_at) - toMs(b.recorded_at))) {
    const ms = toMs(c.recorded_at);
    if (!Number.isFinite(ms)) continue;
    const d = istDate(ms);
    const last = hist[hist.length - 1];
    if (last && last.date === d) last.n = c.connections;
    else hist.push({ date: d, n: c.connections });
  }

  const courseName = tidyCourse(application?.course ?? "");
  const collegeName = tidyWords(fellow.college ?? "");
  const year = application?.year_of_study?.trim() ?? "";
  const graduated = GRADUATED.test(year);
  const course = graduated ? (courseName ? `${courseName} graduate` : "Graduate") : [courseName, year].filter(Boolean).join(", ");
  const studying = graduated
    ? (courseName && collegeName ? `${courseName} graduate from ${collegeName}`
      : courseName ? `${courseName} graduate`
      : collegeName ? `Graduate of ${collegeName}`
      : "Graduate")
    : (courseName && collegeName ? `${courseName} student at ${collegeName}`
      : courseName ? `${courseName} student`
      : collegeName ? `Student at ${collegeName}`
      : "Student");
  // "Other" is a form choice, not something to show under their name.
  const field = /^other$/i.test(fellow.field?.trim() ?? "") ? "" : fellow.field?.trim();
  const headline = [studying, "Growth Fellow at Studojo", field].filter(Boolean).join(" | ");

  return {
    program: {
      name: "Studojo Growth Fellowship",
      cohort: cohortLabel(fellow.cohort),
      // Shown under "Growth Fellowship" at the top of the page; "" for everyone on the fellowship itself.
      label: (fellow.programme_label ?? "").trim().slice(0, 40),
      today,
      weekStart: thisWeek,
      postingDays: Array.isArray(rules?.postingDays) ? rules.postingDays : ["Mon", "Tue", "Wed", "Thu", "Fri"],
      postsPerWeek: typeof rules?.postsPerWeek === "number" ? rules.postsPerWeek : 5,
      studojoPerWeek: typeof rules?.studojoPerWeek === "number" ? rules.studojoPerWeek : 2,
      partnershipLabel: label,
      // Speaking a story uses the browser's own speech-to-text (the page shows it only where the browser has it).
      voice: true,
      photosPerPost: PHOTOS_PER_POST,
    },
    me: {
      name: displayName(fellow.full_name),
      first: firstNameOf(fellow.full_name),
      initials: initialsOf(fellow.full_name),
      headline,
      college: collegeName,
      course,
      city: tidyWords(application?.city ?? ""),
      field: fellow.field ?? "",
      joined: joinedDay,
      weekNo: startWeek ? Math.max(1, Math.floor(diffDays(startWeek, thisWeek) / 7) + 1) : 1,
      cohort: cohortLabel(fellow.cohort),
      paused: fellow.status === "paused",
      connections: { now: hist.length ? hist[hist.length - 1].n : null, atJoin, history: hist },
      weeklyRun,
      completedWeeks,
      milestones,
      thisWeek: {
        start: thisWeek,
        // The posts due this week (what the page shows and counts down), by due date.
        due: thisWeekPosts.length,
        posted: thisWeekPosts.filter(isPosted).length,
        // Whether this week counts toward the run and milestones, counted like every other week (by planned_due):
        // the page adds it to weeklyRun and completedWeeks only when this is true.
        complete: complete(thisWeek),
        posts: [...thisWeekPosts, ...onHold].sort((a, b) => dayOf(a.due_date).localeCompare(dayOf(b.due_date)) || a.id - b.id).map(postView),
      },
      history,
      comingUp,
      storyPrompts: promptOrder(input.stories.map((s) => s.prompt), today),
      storiesWanted: STORIES_WANTED,
      // Talks shared, toward storiesWanted: the page shows this one number wherever it counts stories.
      talks: talkCount(input.stories),
      stories: storyViews(input.stories, nowMs),
      analytics: analyticsView(input.analytics),
    },
  };
}

export type FellowView = ReturnType<typeof buildFellowView>;
