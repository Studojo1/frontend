// B2B HIRING LIST (15 Dec 2026): the checks behind /b2b/hiring and /api/b2b-hiring.
import assert from "node:assert/strict";
import { checkB2bHiring, isFreeMail, siteHost } from "./b2b-hiring.ts";

const good = {
  name: "Test Person", title: "Founder", workEmail: "Test@Acme-Labs.io", website: "https://www.acme-labs.io/careers",
  companySize: "11-50", roles: ["Engineering", "Design", "Nope"], levels: ["Intern"], hiresPerYear: "6-20",
  locations: ["Bengaluru", "Remote"], otherCity: "", nextHire: "Hiring now", consent: true,
};

const ok = checkB2bHiring(good);
assert.equal(ok.ok, true);
assert.equal(ok.value.workEmail, "test@acme-labs.io", "email lowercased");
assert.equal(ok.value.website, "acme-labs.io", "website kept as a bare host");
assert.deepEqual(ok.value.roles, ["Engineering", "Design"], "unknown options dropped");

const fails = (patch, field) => {
  const r = checkB2bHiring({ ...good, ...patch });
  assert.equal(r.ok, false, JSON.stringify(patch));
  assert.equal(r.field, field, JSON.stringify(patch));
};
fails({ name: "  " }, "name");
fails({ title: "" }, "title");
fails({ workEmail: "nope" }, "workEmail");
fails({ workEmail: "someone@gmail.com" }, "workEmail");
fails({ workEmail: "someone@yahoo.co.in" }, "workEmail");
fails({ website: "not a site" }, "website");
fails({ website: "localhost" }, "website");
fails({ companySize: "huge" }, "companySize");
fails({ roles: [] }, "roles");
fails({ roles: "Engineering" }, "roles");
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

console.log("b2b-hiring: ok");
