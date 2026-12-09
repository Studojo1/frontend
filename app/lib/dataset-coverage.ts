// DATASET COVERAGE (9 Dec 2026): a data report's Dataset markup said "2026-10-01/2026-10-31" on every report, while
// only the October edition counts October: the November reports count 1 to 15 November and the December ones 16
// November to 4 December. The period is read from the dataset's own description ("posted in October 2026", "posted
// 1 to 15 November 2026", "16 November to 4 December 2026"); when the text names no period, there is no temporalCoverage at all rather than a wrong one. Pure.

const MONTHS = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"];

const pad = (n: number) => String(n).padStart(2, "0");

/** "2026-11-01/2026-11-15" for "1 to 15 November 2026" or "16 November to 4 December 2026"; null when none is named. */
export function temporalCoverage(description: string): string | null {
  const m = /\b(\d{1,2})(?: ([A-Za-z]+))?(?: (\d{4}))? (?:to|and|until) (\d{1,2}) ([A-Za-z]+) (\d{4})\b/.exec(description);
  if (!m) {
    // A whole month: "posted in October 2026" (the October edition).
    const w = /\bposted in ([A-Za-z]+) (\d{4})\b/.exec(description);
    const month = w ? MONTHS.indexOf(w[1].toLowerCase()) : -1;
    if (!w || month < 0) return null;
    const last = new Date(Date.UTC(Number(w[2]), month + 1, 0)).getUTCDate();
    return `${w[2]}-${pad(month + 1)}-01/${w[2]}-${pad(month + 1)}-${pad(last)}`;
  }
  const endMonth = MONTHS.indexOf(m[5].toLowerCase());
  const startMonth = m[2] ? MONTHS.indexOf(m[2].toLowerCase()) : endMonth;
  if (endMonth < 0 || startMonth < 0) return null;
  const endYear = Number(m[6]);
  const startYear = m[3] ? Number(m[3]) : startMonth > endMonth ? endYear - 1 : endYear;
  const start = new Date(Date.UTC(startYear, startMonth, Number(m[1])));
  const end = new Date(Date.UTC(endYear, endMonth, Number(m[4])));
  if (start.getUTCDate() !== Number(m[1]) || end.getUTCDate() !== Number(m[4]) || start > end) return null;
  const iso = (d: Date) => `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
  return `${iso(start)}/${iso(end)}`;
}

/** The licence the reports' data carries (the owner, 9 Dec 2026): reuse with credit to the Studojo Jobs Index. */
export const DATASET_LICENSE = "https://creativecommons.org/licenses/by/4.0/";
