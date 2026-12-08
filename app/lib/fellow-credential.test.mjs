// npx tsx app/lib/fellow-credential.test.mjs
// A Growth Fellowship certificate's credential ID (Harsh, 3 Dec 2026): from the fellow's private token and the
// milestone, the same every time, one per certificate, readable, and only ever ours.
import assert from "node:assert/strict";

const { credentialId, credentialUrl, normaliseCredentialId, isCertificate, longDate } = await import("./fellow-credential.server.ts");

const a = credentialId("token-of-asha", "month");
assert.match(a, /^SGF-[A-HJKMNP-Z2-9]{4}-[A-HJKMNP-Z2-9]{4}$/, "SGF-XXXX-XXXX, no 0/O or 1/I/L");
assert.equal(credentialId("token-of-asha", "month"), a, "the same every time");
assert.notEqual(credentialId("token-of-kiran", "month"), a, "another fellow's differs");
assert.notEqual(credentialId("token-of-asha", "long"), a, "another certificate of theirs differs");
assert.ok(!a.includes("token") && !a.toLowerCase().includes("asha"), "nothing of the token shows");
const seen = new Set(Array.from({ length: 2000 }, (_, i) => credentialId(`t${i}`, "month")));
assert.equal(seen.size, 2000, "2,000 fellows, 2,000 different IDs");

assert.equal(credentialUrl(a), `https://app.studojo.com/fellowship-growth/verify/${a}`);
assert.equal(normaliseCredentialId(` ${a.toLowerCase()} `), a, "pasted in lower case or with spaces");
for (const bad of ["", "SGF-0000-0000", "SGF-AAAA-AAA", "ABC-AAAA-AAAA", "SGF-AAAA-AAAA-AAAA", "SGF-IIII-LLLL", "<script>", null, undefined, 12]) {
  assert.equal(normaliseCredentialId(bad), null, `${String(bad)} can't be one of ours`);
}

assert.equal(isCertificate({ id: "month", name: "1-month fellowship certificate" }), true);
assert.equal(isCertificate({ id: "x", name: "3-month Certificate" }), true);
assert.equal(isCertificate({ id: "outreach", name: "The new outreach tool" }), false);
assert.equal(isCertificate({ id: "long", name: "Hiring opportunity for top performers" }), false);

assert.equal(longDate("2026-12-02"), "2 December 2026");
assert.equal(longDate("2026-01-31"), "31 January 2026");
assert.equal(longDate(null), null);
assert.equal(longDate("2 Dec"), null);

console.log("fellow-credential: ok");
