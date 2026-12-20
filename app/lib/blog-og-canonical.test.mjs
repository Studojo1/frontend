// SEO-CTR1 (19 Dec 2026): the blog cover SVG at /api/blog-og/<slug> carries an HTTP canonical to its post, so Google
// stops ranking the image URL as a page. Only for a real post; no noindex; type and cache headers unchanged.
import assert from "node:assert/strict";
import db, { pool } from "./db.ts";

const { loader, canonicalLinkHeader } = await import("../routes/api.blog-og.$slug.tsx");

let rows = [];
db.execute = async () => ({ rows });

const get = async (slug) => (await loader({ params: { slug } })).headers;

// A real post: the cover names its post as canonical.
rows = [{ title: "Sick Leave Email to Manager", categories: ["career"], reading_time: 4 }];
let h = await get("sick-leave-email-to-manager");
assert.equal(h.get("Link"), '<https://studojo.com/blog/sick-leave-email-to-manager>; rel="canonical"');
assert.equal(h.get("Content-Type"), "image/svg+xml");
assert.equal(h.get("Cache-Control"), "public, max-age=300, stale-while-revalidate=3600");
assert.equal(h.get("X-Robots-Tag"), null, "no noindex: the image stays usable as a search thumbnail");

// No such post: the fallback cover gets no canonical.
rows = [];
h = await get("no-such-post");
assert.equal(h.get("Link"), null);
assert.equal(h.get("Content-Type"), "image/svg+xml");

// Database down: same fallback, no canonical.
db.execute = async () => { throw new Error("down"); };
assert.equal((await get("sick-leave-email-to-manager")).get("Link"), null);

// Odd slugs never reach the header raw.
assert.equal(canonicalLinkHeader("a\r\nSet-Cookie: x=1"), '<https://studojo.com/blog/a%0D%0ASet-Cookie%3A%20x%3D1>; rel="canonical"');
assert.equal(canonicalLinkHeader("a>; rel=x, <b"), '<https://studojo.com/blog/a%3E%3B%20rel%3Dx%2C%20%3Cb>; rel="canonical"');
assert.equal(canonicalLinkHeader("\uD800"), null, "lone surrogate is skipped");
assert.equal(canonicalLinkHeader(""), null);

await pool.end();
console.log("blog-og-canonical: ok");
