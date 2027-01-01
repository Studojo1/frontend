import JSZip from "jszip";
import type { Readable } from "node:stream";

/**
 * Reads LinkedIn's content analytics export: on a computer, Post impressions on the feed, the last 7
 * days, then Export, which saves an .xlsx for the whole account over that time. The page keeps the file
 * and this reads what's in it: the period, the totals (impressions, members reached, followers), the
 * numbers for each day, every post listed with its impressions and engagements, and the top demographics
 * of who saw them.
 *
 * LinkedIn doesn't document the file, so nothing here depends on a sheet's name or a cell's position.
 * Every sheet is read. A table is found by its header row: Date with numbers beside it (each day), Post
 * URL with a date and numbers beside it (the posts; LinkedIn puts two lists side by side), or Category /
 * Value / Percentage (demographics). Outside a table, a number is matched by the label beside it, in any
 * case or spacing. A file with no impressions anywhere in it isn't one of these exports and is refused.
 *
 * Dates like 11/3/2026 could be read month first or day first. The file decides: a date with a part over
 * 12 settles it, and failing that, the reading that makes a sensible period (see slashOrder).
 *
 * An .xlsx is a zip, so a small upload can unpack to something huge: only the sheets and their shared
 * text are unpacked, each one stops at PART_MAX, and all of them together at TOTAL_MAX. The XML is then
 * read in one pass, within limits and a time budget (see "the sheets, as rows of cells").
 */

export const MAX_ANALYTICS_BYTES = 5 * 1024 * 1024;
const PART_MAX = 16 * 1024 * 1024;
const TOTAL_MAX = 32 * 1024 * 1024;
const SHEETS_MAX = 20;
const DAYS_MAX = 400;
const POSTS_MAX = 100;

export const NOT_AN_EXPORT =
  "That doesn't look like LinkedIn's analytics export. On LinkedIn on a computer, open Post impressions, choose 7 days, tap Export, and upload the file it saves (it ends in .xlsx).";

/** A file refused for what's in it. detail says which number, for the server's log (the fellow sees only the message). */
export class AnalyticsFileError extends Error {
  detail?: string;
  constructor(message: string, detail?: string) {
    super(message);
    this.detail = detail;
  }
}

/** One day's numbers, by key (impressions, engagements, newFollowers, ...), with its date. */
export type Day = { [key: string]: number | string; date: string };
export interface WeekAnalytics {
  periodStart: string | null;
  periodEnd: string | null;
  totals: Record<string, number>;
  daily: Day[];
  posts: { url: string; publishedOn: string | null; impressions: number | null; engagements: number | null }[];
  demographics: Record<string, { value: string; pct: number }[]>;
}

/** An .xlsx (any zip) starts with PK\x03\x04. */
export const looksLikeXlsx = (b: Uint8Array) => b.length >= 4 && b[0] === 0x50 && b[1] === 0x4b && b[2] === 0x03 && b[3] === 0x04;

// ---------------------------------------------------------------- unpacking

function unpack(file: JSZip.JSZipObject, budget: { left: number }): Promise<string> {
  return new Promise((resolve, reject) => {
    const s = file.nodeStream("nodebuffer") as Readable;
    const parts: Buffer[] = [];
    let size = 0;
    let done = false;
    const fail = () => {
      if (done) return;
      done = true;
      s.destroy?.();
      reject(new AnalyticsFileError(NOT_AN_EXPORT));
    };
    s.on("data", (chunk: Buffer) => {
      size += chunk.length;
      budget.left -= chunk.length;
      if (size > PART_MAX || budget.left < 0) return fail();
      parts.push(chunk);
    });
    s.on("error", fail);
    s.on("end", () => {
      if (done) return;
      done = true;
      resolve(Buffer.concat(parts).toString("utf8"));
    });
  });
}

// ---------------------------------------------------------------- the sheets, as rows of cells
// The XML is read by plain index scanning, never by a pattern that can backtrack: with patterns like
// /<row\b[^>]*?>([\s\S]*?)<\/row>/g, every tag left open made the reader go over the rest of the file again,
// so a 22 KB upload of unclosed tags (16 MB unpacked) held the server for hours (audit, Dec 2026). Here every
// character is looked at a fixed number of times, reading stops at the limits below (far above anything in
// LinkedIn's export: a few sheets of a few hundred rows of a few cells), and a read that still runs past
// PARSE_MS is refused as not an export.

type Cell = string | number;
type Row = { n: number; cells: { col: number; v: Cell }[] };

const ROWS_MAX = 5000; // rows read in one sheet
const CELLS_PER_ROW = 64; // cells read in one row
const CELLS_MAX = 20_000; // cells read in the whole workbook
const STRINGS_MAX = 50_000; // shared strings read
const TEXT_MAX = 1000; // characters kept of one cell's text
const RUNS_MAX = 1000; // runs of text joined into one string
const ATTRS_MAX = 256; // characters of a tag's attributes looked at
const POST_LISTS_MAX = 8; // Post URL lists side by side in one table
const SAMPLES_MAX = 5000; // dates looked at to tell month first from day first
export const PARSE_MS = 3000;

/** The time a read may take once the file is unpacked; past it, the file is refused like any other non-export. */
class Budget {
  private n = 0;
  constructor(private readonly until: number) {}
  check() {
    if (performance.now() > this.until) throw new AnalyticsFileError(NOT_AN_EXPORT);
  }
  tick() {
    if ((++this.n & 255) === 0) this.check();
  }
}

const ENTITY: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };
function decode(s: string): string {
  return s.replace(/&(#x[0-9a-f]{1,8}|#\d{1,8}|[a-z]{1,8});/gi, (m, e: string) => {
    if (e[0] !== "#") return ENTITY[e.toLowerCase()] ?? m;
    const code = e[1] === "x" || e[1] === "X" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
    return Number.isInteger(code) && code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : "";
  });
}

/** A letter, digit or underscore: what /\b/ won't split, so "<c" isn't "<col" and "<row" isn't "<rows". */
const nameChar = (c: number) => (c >= 48 && c <= 57) || (c >= 65 && c <= 90) || (c >= 97 && c <= 122) || c === 95;

/**
 * Calls fn with each <tag ...>body</tag> (or <tag .../>, body null) in xml, in order, until fn returns false: what
 * /<tag\b([^>]*?)(?:\/>|>([\s\S]*?)<\/tag>)/g finds, by index scanning. It stops at the first tag that never
 * closes: nothing after it can close either, and an empty <tag/> adds nothing to a row, a cell or a string.
 */
function eachElement(xml: string, tag: string, budget: Budget, fn: (attrs: string, body: string | null) => boolean | void): void {
  const open = `<${tag}`, close = `</${tag}>`;
  let at = 0;
  for (;;) {
    budget.tick();
    const i = xml.indexOf(open, at);
    if (i < 0) return;
    const a = i + open.length;
    if (nameChar(xml.charCodeAt(a))) { at = a; continue; }
    const gt = xml.indexOf(">", a);
    if (gt < 0) return;
    if (gt > a && xml.charCodeAt(gt - 1) === 47) { // "/>"
      if (fn(xml.slice(a, Math.min(gt - 1, a + ATTRS_MAX)), null) === false) return;
      at = gt + 1;
      continue;
    }
    const end = xml.indexOf(close, gt + 1);
    if (end < 0) return;
    if (fn(xml.slice(a, Math.min(gt, a + ATTRS_MAX)), xml.slice(gt + 1, end)) === false) return;
    at = end + close.length;
  }
}

/** The text between the first `open` and the `close` after it, as /open([\s\S]*?)close/ finds it. */
function between(s: string, open: string, close: string): string | undefined {
  const i = s.indexOf(open);
  if (i < 0) return undefined;
  const j = s.indexOf(close, i + open.length);
  return j < 0 ? undefined : s.slice(i + open.length, j);
}

/** The XML without the phonetic guides (<rPh>...</rPh>) some languages add to a string. */
function withoutPhonetic(xml: string, budget: Budget): string {
  if (!xml.includes("<rPh")) return xml;
  let out = "", at = 0;
  for (;;) {
    budget.tick();
    const i = xml.indexOf("<rPh", at);
    if (i < 0) break;
    if (nameChar(xml.charCodeAt(i + 4))) { out += xml.slice(at, i + 4); at = i + 4; continue; }
    const j = xml.indexOf("</rPh>", i + 4);
    if (j < 0) break; // none closes after this one, so none is removed
    out += xml.slice(at, i);
    at = j + 6;
  }
  return out + xml.slice(at);
}

/** The text of a shared or inline string: its runs joined, without phonetic guides, at most TEXT_MAX characters. */
function textOf(xml: string, budget: Budget): string {
  let raw = "", runs = 0;
  eachElement(withoutPhonetic(xml, budget), "t", budget, (_attrs, body) => {
    raw += body ?? "";
    // An entity is at most 10 characters for the one it stands for, so this is always enough text.
    return raw.length < TEXT_MAX * 10 && ++runs < RUNS_MAX;
  });
  return decode(raw.slice(0, TEXT_MAX * 10)).slice(0, TEXT_MAX);
}

function sharedStrings(xml: string, budget: Budget): string[] {
  const out: string[] = [];
  eachElement(xml, "si", budget, (_attrs, body) => {
    out.push(body == null ? "" : textOf(body, budget));
    return out.length < STRINGS_MAX;
  });
  return out;
}

const colIndex = (letters: string) => [...letters].reduce((n, ch) => n * 26 + ch.charCodeAt(0) - 64, 0) - 1;

function sheetRows(xml: string, strings: string[], budget: Budget, cellsLeft: { n: number }): Row[] {
  const out: Row[] = [];
  let rowNo = 0, rowsRead = 0;
  eachElement(xml, "row", budget, (rowAttrs, rowBody) => {
    if (++rowsRead > ROWS_MAX || cellsLeft.n <= 0) return false;
    const r = /\br="(\d{1,7})"/.exec(rowAttrs);
    rowNo = r ? Number(r[1]) : rowNo + 1;
    const cells: Row["cells"] = [];
    let col = -1, cellsRead = 0;
    eachElement(rowBody ?? "", "c", budget, (attrs, body) => {
      if (++cellsRead > CELLS_PER_ROW || --cellsLeft.n < 0) return false;
      const ref = /\br="([A-Z]{1,3})\d{1,7}"/.exec(attrs);
      col = ref ? colIndex(ref[1]) : col + 1;
      const type = /\bt="(\w{1,12})"/.exec(attrs)?.[1] ?? "n";
      const inner = body ?? "";
      const raw = between(inner, "<v>", "</v>");
      let v: Cell | null = null;
      if (type === "s") v = raw != null ? strings[Number(raw)] ?? null : null;
      else if (type === "inlineStr") v = textOf(between(inner, "<is>", "</is>") ?? "", budget);
      else if (type === "str" || type === "d") v = raw != null ? decode(raw.slice(0, TEXT_MAX * 10)).slice(0, TEXT_MAX) : null;
      else if (type === "n" && raw != null && raw.trim() !== "") v = raw.length <= 40 ? Number(raw) : null;
      if (typeof v === "number" && !Number.isFinite(v)) v = null;
      if (typeof v === "string") v = v.replace(/\s+/g, " ").trim();
      if (v === null || v === "") return;
      cells.push({ col, v });
    });
    if (cells.length) out.push({ n: rowNo, cells: cells.sort((a, b) => a.col - b.col) });
  });
  return out;
}

// ---------------------------------------------------------------- reading values

const norm = (s: string) => s.toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9%]+/g, " ").trim();

/** A number as LinkedIn writes it: 1234, "1,234", "12.5%" (as 0.125). */
function numberOf(v: Cell): number | null {
  if (typeof v === "number") return v;
  const m = /^(-?\d+(?:\.\d+)?)(%?)$/.exec(v.replace(/[,\s]/g, ""));
  if (!m) return null;
  return m[2] ? Number(m[1]) / 100 : Number(m[1]);
}

/**
 * A share between 0 and 1. In a Percentage column a plain 25 means 25%; elsewhere only a "%" or a
 * fraction below 1 counts, so a count like "Comments 4" is never read as a share. "< 1%" is kept as
 * 1%, its upper bound.
 */
function shareOf(v: Cell, inPctColumn: boolean): number | null {
  const t = typeof v === "number" ? "" : v.replace(/[<>~\s]/g, "");
  let n = typeof v === "number" ? v : numberOf(t);
  if (n == null || n < 0) return null;
  if (!t.endsWith("%")) {
    if (!inPctColumn && n >= 1) return null;
    if (n > 1) n /= 100;
  }
  return n > 1 ? null : Math.round(n * 10000) / 10000;
}

// The numbers the page and the admin panel know by name. Anything else is kept under its own label, camelCased.
const METRICS: [RegExp, string][] = [
  [/^impressions?$/, "impressions"],
  [/^(members? reached|unique (impressions|viewers)|reach)$/, "membersReached"],
  [/^(reactions?|likes?)$/, "reactions"],
  [/^comments?$/, "comments"],
  [/^(reposts?|shares?)$/, "reposts"],
  [/^saves?$/, "saves"],
  [/^sends?( on linkedin)?$/, "sends"],
  [/^profile (viewers|views)( from this post)?$/, "profileViewers"],
  [/^followers? gained( from this post)?$/, "followersGained"],
  [/^new followers$/, "newFollowers"],
  [/^engagements?$/, "engagements"],
];
const COUNT_KEYS = new Set(METRICS.map(([, k]) => k));
// The same limit the page's own numbers form uses for a post; a count no week reaches otherwise.
const MOST: Record<string, number> = { impressions: 50_000_000 };
// New followers over a period is a net change too (see check in readAnalyticsExport), so it can be below 0.
const LEAST: Record<string, number> = { newFollowers: -1_000_000 };
const METRICS_MAX = 40;

// Labels and headers are short: a long cell is never looked at as one.
const LABEL_MAX = 80;
const knownMetric = (label: string) => (label.length > LABEL_MAX ? null : METRICS.find(([re]) => re.test(norm(label)))?.[1] ?? null);
function metricKey(label: string): string | null {
  const known = knownMetric(label);
  if (known) return known;
  if (label.length > 60) return null;
  const words = norm(label).replace(/%/g, " percent ").split(" ").filter(Boolean);
  if (!words.length || /\b(date|time|url|link|on)\b/.test(words.join(" "))) return null;
  const key = words.map((w, i) => (i ? w[0].toUpperCase() + w.slice(1) : w)).join("").replace(/^\d+/, "");
  return key && key.length <= 48 ? key : null;
}

const DEMO_CATEGORY = /^(job titles?|titles?|locations?|industr(y|ies)|seniorit(y|ies)|company sizes?|compan(y|ies)|job functions?|functions?)$/;
/** A cell's text, normalised, when it's short enough to be a label or a header; else null. */
const labelOf = (v: Cell | undefined) => (typeof v === "string" && v.length <= LABEL_MAX ? norm(v) : null);
const isCategory = (v: Cell) => DEMO_CATEGORY.test(labelOf(v) ?? "");
const isPctHeader = (v: Cell) => /percent|^%$|^share$|^pct$/.test(labelOf(v) ?? "");
const isUrlHeader = (v: Cell) => /^post (url|link)$/.test(labelOf(v) ?? "");
const isDateHeader = (v: Cell) => /^(date|day)$/.test(labelOf(v) ?? "");
const LINKEDIN_URL = /^https?:\/\/([a-z]{2,3}\.|www\.)?linkedin\.com\/\S+$/i;


// ---------------------------------------------------------------- dates

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
const SLASH = /^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})$/;
type Order = "mdy" | "dmy" | null;

function ymd(y: number, m: number, d: number): string | null {
  const t = new Date(Date.UTC(y, m - 1, d));
  if (y < 2003 || y > 2100 || t.getUTCMonth() !== m - 1 || t.getUTCDate() !== d) return null;
  return t.toISOString().slice(0, 10);
}

const PERIOD_DAYS_MAX = 366;
const daysBetween = (a: string, b: string) => Math.round((Date.parse(b) - Date.parse(a)) / 86400000);

/**
 * Month first or day first, as the file's own dates show (see the note at the top). `all` is every slash date in
 * the file; `period` leaves out the rows that list posts (a post can be older than the period); `ranges` are the
 * periods the file states ("3/5/2026 - 3/11/2026").
 *
 * A date with a part over 12 settles it. Failing that, each reading is checked against what an export is: its
 * stated period runs forwards, its dates span at most a year and none comes after the day the file came in. Of the
 * readings that fit, the one whose dates span fewer days wins: dates a day apart, read the wrong way round, are a
 * month apart. Only when both span the same (a single date, say) does the reading nearest that day win. (Until Dec
 * 2026 that was the first test, so an old US export uploaded late read as day first: 3/5 to 3/11 became 3 May to
 * 3 November.)
 */
function slashOrder(all: string[], period: string[], ranges: [string, string][], nowMs: number): Order {
  let mdy = false, dmy = false;
  for (const s of all) {
    const m = SLASH.exec(s)!;
    if (+m[1] > 12 && +m[2] <= 12) dmy = true;
    if (+m[2] > 12 && +m[1] <= 12) mdy = true;
  }
  if (mdy !== dmy) return mdy ? "mdy" : "dmy";
  if (mdy && dmy) return null;
  const latestDay = addDay(new Date(nowMs).toISOString().slice(0, 10));
  const read = (s: string, order: "mdy" | "dmy") => {
    const m = SLASH.exec(s)!;
    return order === "mdy" ? ymd(+m[3], +m[1], +m[2]) : ymd(+m[3], +m[2], +m[1]);
  };
  const fit = (order: "mdy" | "dmy") => {
    const days = (period.length ? period : all).map((s) => read(s, order)).filter((d): d is string => !!d).sort();
    if (!days.length) return null;
    const first = days[0], last = days[days.length - 1], span = daysBetween(first, last);
    const forwards = ranges.every(([a, b]) => { const x = read(a, order), y = read(b, order); return !!x && !!y && x <= y; });
    return { ok: forwards && span <= PERIOD_DAYS_MAX && last <= latestDay, span, last };
  };
  const a = fit("mdy"), b = fit("dmy");
  if (!a || !b) return a ? "mdy" : b ? "dmy" : null;
  if (a.ok !== b.ok) return a.ok ? "mdy" : "dmy";
  if (a.span !== b.span) return a.span < b.span ? "mdy" : "dmy";
  // The same span both ways: the reading whose latest date is nearest the day the file came in, never after it.
  const near = (f: { last: string }) => (f.last <= latestDay ? f.last : "");
  return near(b) > near(a) ? "dmy" : "mdy";
}
const addDay = (d: string) => new Date(Date.parse(d) + 86400000).toISOString().slice(0, 10);

function dateOf(v: Cell, order: Order): string | null {
  if (typeof v === "number") {
    if (v < 30000 || v > 80000) return null;
    return new Date(Date.UTC(1899, 11, 30) + Math.floor(v) * 86400000).toISOString().slice(0, 10);
  }
  const s = v.trim().replace(/:$/, "");
  let m = /^(\d{4})-(\d{1,2})-(\d{1,2})/.exec(s);
  if (m) return ymd(+m[1], +m[2], +m[3]);
  m = SLASH.exec(s);
  if (m) {
    if (+m[1] === +m[2]) return ymd(+m[3], +m[1], +m[2]);
    return order === "mdy" ? ymd(+m[3], +m[1], +m[2]) : order === "dmy" ? ymd(+m[3], +m[2], +m[1]) : null;
  }
  m = /^([a-z]{3})[a-z]*\.? (\d{1,2}),? (\d{4})$/i.exec(s);
  if (m && MONTHS.includes(m[1].toLowerCase())) return ymd(+m[3], MONTHS.indexOf(m[1].toLowerCase()) + 1, +m[2]);
  m = /^(\d{1,2}) ([a-z]{3})[a-z]*\.?,? (\d{4})$/i.exec(s);
  if (m && MONTHS.includes(m[2].toLowerCase())) return ymd(+m[3], MONTHS.indexOf(m[2].toLowerCase()) + 1, +m[1]);
  return null;
}

// ---------------------------------------------------------------- the export

const DATE_TEXT = /\b\d{1,2}[/.-]\d{1,2}[/.-]\d{4}\b/g;
const RANGE = /(\d{4}-\d{1,2}-\d{1,2}|\d{1,2}[/.-]\d{1,2}[/.-]\d{4}|[a-z]{3,9}\.? \d{1,2},? \d{4}|\d{1,2} [a-z]{3,9}\.?,? \d{4})\s*(?:-|to|\u2013|\u2014)\s*(\d{4}-\d{1,2}-\d{1,2}|\d{1,2}[/.-]\d{1,2}[/.-]\d{4}|[a-z]{3,9}\.? \d{1,2},? \d{4}|\d{1,2} [a-z]{3,9}\.?,? \d{4})/i;

type Table =
  | { kind: "daily"; date: number; cols: Map<number, string> }
  | { kind: "posts"; groups: { url: number; date: number | null; cols: Map<number, string> }[] }
  | { kind: "demo"; cat: number; val: number; pct: number; last: string }
  | { kind: "section"; cat: string };

/** Reads one export. `budgetMs` is how long the read may take once the file is unpacked (tests shorten it). */
export async function readAnalyticsExport(file: Uint8Array, nowMs: number = Date.now(), { budgetMs = PARSE_MS }: { budgetMs?: number } = {}): Promise<WeekAnalytics> {
  if (!looksLikeXlsx(file)) throw new AnalyticsFileError(NOT_AN_EXPORT);
  let zip: JSZip;
  try {
    zip = await JSZip.loadAsync(file);
  } catch {
    throw new AnalyticsFileError(NOT_AN_EXPORT);
  }
  const sheetFiles = Object.values(zip.files)
    .filter((f) => !f.dir && /^xl\/worksheets\/sheet\d+\.xml$/.test(f.name))
    .sort((a, b) => Number(/\d+/.exec(a.name.slice(14))?.[0]) - Number(/\d+/.exec(b.name.slice(14))?.[0]));
  if (!sheetFiles.length || sheetFiles.length > SHEETS_MAX) throw new AnalyticsFileError(NOT_AN_EXPORT);
  // Everything is unpacked first, so the time budget below counts only the reading, never a wait.
  const size = { left: TOTAL_MAX };
  const shared = zip.file("xl/sharedStrings.xml");
  const sharedXml = shared ? await unpack(shared, size) : "";
  const sheetXml: string[] = [];
  for (const f of sheetFiles) sheetXml.push(await unpack(f, size));
  const budget = new Budget(performance.now() + budgetMs);
  const strings = sharedStrings(sharedXml, budget);
  const cellsLeft = { n: CELLS_MAX };
  const sheets: Row[][] = [];
  for (const xml of sheetXml) {
    budget.check();
    sheets.push(sheetRows(xml, strings, budget, cellsLeft));
  }

  // The slash dates, to tell month first from day first: all of them; those outside the rows that list posts
  // (a post can be older than the period); and the periods the file states.
  const all: string[] = [], period: string[] = [], ranges: [string, string][] = [];
  for (const r of sheets.flat()) {
    if (all.length >= SAMPLES_MAX) break;
    const listsPost = r.cells.some((x) => typeof x.v === "string" && LINKEDIN_URL.test(x.v));
    for (const x of r.cells) {
      if (typeof x.v !== "string") continue;
      const found = x.v.match(DATE_TEXT) ?? [];
      all.push(...found);
      if (!listsPost) period.push(...found);
      const m = found.length >= 2 && ranges.length < 4 ? RANGE.exec(x.v) : null;
      if (m && SLASH.test(m[1]) && SLASH.test(m[2])) ranges.push([m[1], m[2]]);
    }
  }
  budget.check();
  const order = slashOrder(all.slice(0, SAMPLES_MAX), period.slice(0, SAMPLES_MAX), ranges, nowMs);
  const dateIn = (v: Cell | undefined) => (v == null ? null : dateOf(v, order));

  const totals: Record<string, number> = {};
  const days = new Map<string, Record<string, number>>();
  const posts = new Map<string, WeekAnalytics["posts"][number]>();
  const demographics: WeekAnalytics["demographics"] = {};
  let periodStart: string | null = null, periodEnd: string | null = null;
  const addDemo = (category: string, value: Cell, pct: number) => {
    const cat = category.slice(0, 60);
    if (!demographics[cat] && Object.keys(demographics).length >= 12) return;
    const list = (demographics[cat] ??= []);
    if (list.length < 25) list.push({ value: String(value).slice(0, 120), pct });
  };
  const addTotal = (key: string | null, n: number) => {
    if (key && !(key in totals) && Object.keys(totals).length < METRICS_MAX) totals[key] = n;
  };

  for (const rows of sheets) {
    let table: Table | null = null;
    for (const row of rows) {
      budget.tick();
      const c = row.cells;
      // A row's cells by column (the first, if a column comes twice), so reading one is a lookup, not a search.
      const byCol = new Map<number, Cell>();
      for (const x of c) if (!byCol.has(x.col)) byCol.set(x.col, x.v);
      const at = (col: number) => byCol.get(col);

      // A header row starts a table.
      const urlCols = c.filter((x) => isUrlHeader(x.v)).map((x) => x.col).slice(0, POST_LISTS_MAX);
      if (urlCols.length) {
        table = {
          kind: "posts",
          groups: urlCols.map((u, i) => {
            const end = urlCols[i + 1] ?? Infinity;
            const mine = c.filter((x) => x.col > u && x.col < end && typeof x.v === "string");
            const date = mine.find((x) => /\bdate\b/.test(labelOf(x.v) ?? ""))?.col ?? null;
            const cols = new Map(mine.filter((x) => x.col !== date).map((x) => [x.col, metricKey(x.v as string)] as const).filter((e): e is [number, string] => !!e[1]));
            return { url: u, date, cols };
          }),
        };
        continue;
      }
      const catCol = c.find((x) => /demographic|^category$|^type$/.test(labelOf(x.v) ?? ""))?.col;
      const valCol = c.find((x) => /^(value|name|segment)$/.test(labelOf(x.v) ?? ""))?.col;
      const pctCol = c.find((x) => isPctHeader(x.v))?.col;
      if (catCol != null && valCol != null && pctCol != null) {
        table = { kind: "demo", cat: catCol, val: valCol, pct: pctCol, last: "" };
        continue;
      }
      const dateHead = c.find((x) => isDateHeader(x.v));
      if (dateHead) {
        const cols = new Map(c.filter((x) => x.col !== dateHead.col && typeof x.v === "string").map((x) => [x.col, metricKey(x.v as string)] as const).filter((e): e is [number, string] => !!e[1]));
        if (cols.size) {
          table = { kind: "daily", date: dateHead.col, cols };
          continue;
        }
      }

      // A row of the table it's in; a row that doesn't fit ends the table.
      if (table?.kind === "posts") {
        let hit = false;
        for (const g of table.groups) {
          const url = at(g.url);
          if (typeof url !== "string" || !LINKEDIN_URL.test(url) || posts.size >= POSTS_MAX && !posts.has(url)) continue;
          hit = true;
          const p = posts.get(url) ?? { url: url.slice(0, 500), publishedOn: null, impressions: null, engagements: null };
          if (g.date != null && !p.publishedOn) p.publishedOn = dateIn(at(g.date));
          for (const [col, key] of g.cols) {
            const n = at(col) != null ? numberOf(at(col)!) : null;
            if (n != null && (key === "impressions" || key === "engagements") && p[key] == null) p[key] = n;
          }
          posts.set(url, p);
        }
        if (hit) continue;
        table = null;
      } else if (table?.kind === "daily") {
        const date = dateIn(at(table.date));
        if (date) {
          if (!days.has(date) && days.size >= DAYS_MAX) continue;
          const day = days.get(date) ?? {};
          for (const [col, key] of table.cols) {
            const n = at(col) != null ? numberOf(at(col)!) : null;
            if (n != null && !(key in day)) day[key] = n;
          }
          days.set(date, day);
          continue;
        }
        table = null;
      } else if (table?.kind === "demo") {
        const cat = at(table.cat), val = at(table.val), pctCell = at(table.pct);
        const pct = pctCell != null ? shareOf(pctCell, true) : null;
        if (cat != null) table.last = String(cat);
        if (table.last && val != null && pct != null) {
          addDemo(table.last, val, pct);
          continue;
        }
        table = null;
      } else if (table?.kind === "section") {
        const pct = c.length >= 2 ? shareOf(c[c.length - 1].v, false) : null;
        if (typeof c[0].v === "string" && !knownMetric(c[0].v) && pct != null) {
          addDemo(table.cat, c[0].v, pct);
          continue;
        }
        table = null;
      }

      // Outside a table: the period, a category's rows, or a label and its number.
      for (const x of c) {
        const m = typeof x.v === "string" && !periodStart ? RANGE.exec(x.v) : null;
        if (m) { periodStart = dateIn(m[1]); periodEnd = dateIn(m[2]); }
      }
      if (isCategory(c[0].v)) {
        const pct = c.length >= 3 ? shareOf(c[c.length - 1].v, false) : null;
        if (pct != null && typeof c[1].v === "string") { addDemo(String(c[0].v), c[1].v, pct); continue; }
        if (c.length === 1 || (c.length === 2 && isPctHeader(c[1].v))) { table = { kind: "section", cat: String(c[0].v) }; continue; }
      }
      const li = c.findIndex((x) => typeof x.v === "string" && numberOf(x.v) == null);
      if (li < 0) continue;
      const label = c[li].v as string;
      const num = c.slice(li + 1).find((x) => numberOf(x.v) != null);
      if (!num) continue;
      // "Total followers on 11/3/2026:" names its own date.
      addTotal(/^total followers\b/.test(labelOf(label) ?? "") ? "totalFollowers" : metricKey(label), numberOf(num.v)!);
    }
  }

  const daily = [...days.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([date, d]): Day => ({ ...d, date }));
  // Totals the file gives only day by day.
  const summed = new Set<string>();
  for (const key of ["impressions", "engagements", "newFollowers"]) {
    if (!(key in totals) && daily.some((d) => typeof d[key] === "number")) {
      totals[key] = daily.reduce((n, d) => n + (typeof d[key] === "number" ? (d[key] as number) : 0), 0);
      summed.add(key);
    }
  }
  // A day's count is that day's net change: LinkedIn takes back reactions and comments that were removed, and followers
  // who left, so any day can be below 0, and so can a total added up from days (Jan 2027: a fellow's file was refused
  // for a day of -6 engagements, and the week's file couldn't be uploaded at all). A count the file states for the
  // period, or for one post, can't be below 0, except New followers (LEAST). None can be above MOST.
  const check = (key: string, n: number, where: string, net = false) => {
    const most = MOST[key] ?? 1_000_000_000;
    if (COUNT_KEYS.has(key) && (n < (net ? -most : LEAST[key] ?? 0) || n > most)) {
      throw new AnalyticsFileError("The numbers in that file don't look right. Check it's LinkedIn's export of your own analytics.", `${key} ${n} (${where})`);
    }
    return COUNT_KEYS.has(key) ? Math.round(n) : Math.round(n * 10000) / 10000;
  };
  for (const [key, n] of Object.entries(totals)) {
    if (Math.abs(n) > 1e12) delete totals[key];
    else totals[key] = check(key, n, summed.has(key) ? "total of the days" : "total", summed.has(key));
  }
  for (const d of daily) for (const [key, n] of Object.entries(d)) if (typeof n === "number") d[key] = check(key, n, `day ${d.date}`, true);
  for (const p of posts.values()) {
    if (p.impressions != null) p.impressions = check("impressions", p.impressions, "post");
    if (p.engagements != null) p.engagements = check("engagements", p.engagements, "post");
  }
  if (totals.impressions == null && ![...posts.values()].some((p) => p.impressions != null)) throw new AnalyticsFileError(NOT_AN_EXPORT);
  if (!periodStart && daily.length) { periodStart = daily[0].date; periodEnd = daily[daily.length - 1].date; }
  return { periodStart, periodEnd, totals, daily, posts: [...posts.values()], demographics };
}

/** The activity number in a LinkedIn post link (".../posts/name-activity-7254...-x" or ".../urn:li:activity:7254..."). */
export const activityOf = (url: string | null | undefined) => /activity[:-](\d{15,22})/i.exec(url ?? "")?.[1] ?? null;
