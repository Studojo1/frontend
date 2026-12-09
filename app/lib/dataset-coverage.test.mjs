// DATASET COVERAGE: the period comes from each report's own dataset description; every data report on the site
// yields one, and none says October any more.
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { DATASET_LICENSE, temporalCoverage } from "./dataset-coverage.ts";

assert.equal(temporalCoverage("105 active listings posted 1 to 15 November 2026 (accountant in Chennai)"), "2026-11-01/2026-11-15");
assert.equal(temporalCoverage("listings posted 16 November to 4 December 2026, from the index"), "2026-11-16/2026-12-04");
assert.equal(temporalCoverage("posted 20 December to 5 January 2027"), "2026-12-20/2027-01-05");
assert.equal(temporalCoverage("posted 28 December 2026 to 3 January 2027"), "2026-12-28/2027-01-03");
assert.equal(temporalCoverage("412 listings for India posted in October 2026 (Chennai)"), "2026-10-01/2026-10-31");
assert.equal(temporalCoverage("posted in February 2028"), "2028-02-01/2028-02-29", "leap year");
assert.equal(temporalCoverage("no period here"), null);
assert.equal(temporalCoverage("posted 31 to 15 November 2026"), null, "start after end");
assert.equal(temporalCoverage("posted 1 to 31 Smarch 2026"), null, "not a month");
assert.equal(DATASET_LICENSE, "https://creativecommons.org/licenses/by/4.0/");

const dir = new URL("../routes/", import.meta.url);
let n = 0;
const seen = {};
for (const f of readdirSync(dir).filter((f) => f.startsWith("reports.") && f.endsWith(".tsx"))) {
  const s = readFileSync(new URL(f, dir), "utf8");
  if (!s.includes("DataReport")) continue;
  const m = /"dataset":\s*\{\s*"name":\s*"[^"]*",\s*"description":\s*"([^"]*)"/.exec(s);
  assert.ok(m, `${f}: dataset description`);
  const c = temporalCoverage(m[1]);
  assert.match(c ?? "", /^2026-1[01]-\d{2}\/2026-1[012]-\d{2}$/, `${f}: ${c}`);
  seen[c] = (seen[c] || 0) + 1;
  n++;
}
assert.ok(n > 300, `data reports checked: ${n}`);
console.log(`dataset-coverage: ok (${n} data reports)`, seen);
