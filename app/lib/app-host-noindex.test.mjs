// APP NOINDEX: every page on app.studojo.com (the B2B product) says noindex; studojo.com and every other host are
// untouched. The host is the request's Host header only. Calls the real handleRequest (HEAD).
import assert from "node:assert/strict";

const { default: handleRequest } = await import("../entry.server.tsx");
const head = (host, extra = {}) => handleRequest(new Request(`https://${host}/blog`, { method: "HEAD", headers: { host, ...extra } }), 200, new Headers(), {}, {});

assert.equal((await head("app.studojo.com")).headers.get("x-robots-tag"), "noindex", "app.studojo.com pages say noindex");
assert.equal((await head("APP.studojo.com:443")).headers.get("x-robots-tag"), "noindex", "any case, any port");
assert.equal((await head("studojo.com")).headers.get("x-robots-tag"), null, "studojo.com pages never do");
assert.equal((await head("dashboard.studojo.com")).headers.get("x-robots-tag"), null, "other hosts never do");
assert.equal((await head("studojo.com", { "x-forwarded-host": "app.studojo.com" })).headers.get("x-robots-tag"), null, "only the Host header counts");
console.log("app-host-noindex: ok");
