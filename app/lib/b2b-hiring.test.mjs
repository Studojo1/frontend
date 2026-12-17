// B2B HIRING LIST (15 Dec 2026): the checks behind /b2b/hiring and /api/b2b-hiring.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { checkB2bHiring, emailSite, isFreeMail, siteHost, tidyLocations } from "./b2b-hiring.ts";

const good = {
  name: "Test Person", title: "Founder", workEmail: "Test@Acme-Labs.io", website: "https://www.acme-labs.io/careers",
  companySize: "11-50", roles: ["Tech / Engineering", "Design", "Nope"], levels: ["Interns"], hiresPerYear: "6-20",
  locations: ["Bengaluru", "Remote / WFH"], otherCity: "", nextHire: "Hiring now", consent: true,
};

const ok = checkB2bHiring(good);
assert.equal(ok.ok, true);
assert.equal(ok.value.workEmail, "test@acme-labs.io", "email lowercased");
assert.equal(ok.value.website, "acme-labs.io", "website kept as a bare host");
assert.deepEqual(ok.value.roles, ["Tech / Engineering", "Design"], "unknown options dropped");

const fails = (patch, field) => {
  const r = checkB2bHiring({ ...good, ...patch });
  assert.equal(r.ok, false, JSON.stringify(patch));
  assert.equal(r.field, field, JSON.stringify(patch));
};
fails({ name: "  " }, "name");
fails({ title: "" }, "title");
fails({ workEmail: "nope" }, "workEmail");
// any email is accepted, Gmail and Yahoo too (16 Dec 2026); the company website is still required
assert.equal(checkB2bHiring({ ...good, workEmail: "someone@gmail.com" }).ok, true, "gmail accepted");
assert.equal(checkB2bHiring({ ...good, workEmail: "someone@yahoo.co.in" }).ok, true, "yahoo accepted");
fails({ workEmail: "someone@gmail.com", website: "" }, "website");
fails({ website: "not a site" }, "website");
fails({ website: "localhost" }, "website");
fails({ companySize: "huge" }, "companySize");
fails({ roles: [] }, "roles");
fails({ roles: "Tech / Engineering" }, "roles");
fails({ levels: [] }, "levels");
fails({ hiresPerYear: "" }, "hiresPerYear");
fails({ locations: [], otherCity: "" }, "locations");
fails({ nextHire: "someday" }, "nextHire");
fails({ consent: "true" }, "consent");
assert.equal(checkB2bHiring({ ...good, locations: [], otherCity: "Jaipur" }).ok, true, "another city alone is enough");
assert.equal(checkB2bHiring(null).ok, false);

assert.equal(isFreeMail("a@Gmail.com"), true);
assert.equal(isFreeMail("a@acme.com"), false);
assert.equal(siteHost("acme.com"), "acme.com");
assert.equal(siteHost("http://WWW.Acme.co.in/"), "acme.co.in");
assert.equal(siteHost("ftp://acme.com"), "");
assert.equal(siteHost("1.2.3.4"), "");

// the website is filled in from a company email, never from a personal one
assert.equal(emailSite("hr@Acme.co.in"), "acme.co.in");
assert.equal(emailSite("someone@gmail.com"), "");
assert.equal(emailSite("half@"), "");
// Pan-India and single cities exclude each other; Remote / WFH stays with either
assert.deepEqual(tidyLocations(["Pune", "Remote / WFH"], ["Pune", "Remote / WFH", "Pan-India"]), ["Remote / WFH", "Pan-India"]);
assert.deepEqual(tidyLocations(["Pan-India"], ["Pan-India", "Mumbai"]), ["Mumbai"]);
assert.deepEqual(tidyLocations(["Pan-India"], ["Pan-India", "Remote / WFH"]), ["Pan-India", "Remote / WFH"]);
assert.deepEqual(tidyLocations(["Pune", "Mumbai"], ["Mumbai"]), ["Mumbai"]);
assert.equal(checkB2bHiring({ ...good, locations: ["Pan-India"] }).ok, true);

// ONE TABLE (15 Dec 2026): staging writes production's table through its own limited login, production uses
// DATABASE_URL; the server module reads B2B_HIRING_DATABASE_URL and never creates the table where it exists.
const ROOT = new URL("../../", import.meta.url).pathname;
const wf = readFileSync(`${ROOT}.github/workflows/deploy-web.yml`, "utf8");
assert.match(wf, /if \[ "\$NS" = "staging" \]; then\n\s+REFS='\[\{"name": "B2B_HIRING_DATABASE_URL", "valueFrom": \{"secretKeyRef": \{"name": "app-secrets", "key": "b2b-hiring-database-url", "optional": true\}\}\}\]'/);
const server = readFileSync(`${ROOT}app/lib/b2b-hiring.server.ts`, "utf8");
assert.match(server, /process\.env\.B2B_HIRING_DATABASE_URL/);
assert.match(server, /to_regclass\('public\.b2b_hiring_waitlist'\)/);

console.log("b2b-hiring: ok");
