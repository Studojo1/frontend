// SEO-CUT1 (23 Dec 2026): the pages that earned no Google click from 23 Nov to 20 Dec are hidden from search. They stay
// live, send X-Robots-Tag: noindex from the real page handler, say noindex in a blog post's robots tag, and leave the
// sitemap. Pages that earned a click are untouched.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { HIDDEN_BLOG_SLUGS, HIDDEN_REPORT_SLUGS, REMOVED_BLOG_SLUGS, hiddenFromSearch, removedSitemapXml } from "./search-hidden.ts";
import { CRAWL_NOINDEX } from "./crawl-policy.ts";

const { default: handleRequest } = await import("../entry.server.tsx");

// ── 1. The lists: the owner's lighter cut, 323 posts and 423 reports, slugs only.
assert.equal(HIDDEN_BLOG_SLUGS.size, 323);
assert.equal(HIDDEN_REPORT_SLUGS.size, 423);
for (const s of [...HIDDEN_BLOG_SLUGS, ...HIDDEN_REPORT_SLUGS]) assert.match(s, /^[a-z0-9-]+$/, s);

// ── 2. Which paths count. Pages that earned clicks before the drop stay in search.
const blog = [...HIDDEN_BLOG_SLUGS][0];
const report = [...HIDDEN_REPORT_SLUGS][0];
assert.equal(hiddenFromSearch(`/blog/${blog}`), true);
assert.equal(hiddenFromSearch(`/blog/${blog}/`), true, "trailing slash");
assert.equal(hiddenFromSearch(`/blog/${blog.toUpperCase()}`), true, "any case: the blog loader matches any case");
assert.equal(hiddenFromSearch(`/reports/${report}`), true);
assert.equal(hiddenFromSearch(`/blog/${report}`), HIDDEN_BLOG_SLUGS.has(report), "a report slug under /blog is not hidden by the report list");
for (const p of ["/", "/blog", "/reports", "/blog/sick-leave-email-to-manager", "/blog/eod-full-form", "/blog/po-full-form-in-company", "/reports/summer-internships-2027-india", `/blog/${blog}/extra`, "/blog/%E0%A4"])
  assert.equal(hiddenFromSearch(p), false, p);

// ── 3. The real page handler: noindex on hidden pages, nothing on kept ones, staging keeps its own rule.
const head = (host, path) => handleRequest(new Request(`https://${host}${path}`, { method: "HEAD", headers: { host } }), 200, new Headers(), {}, {});
assert.equal((await head("studojo.com", `/blog/${blog}`)).headers.get("x-robots-tag"), CRAWL_NOINDEX);
assert.equal((await head("studojo.com", `/reports/${report}`)).headers.get("x-robots-tag"), CRAWL_NOINDEX);
assert.equal((await head("studojo.com", "/blog/sick-leave-email-to-manager")).headers.get("x-robots-tag"), null);
assert.equal((await head("studojo.com", "/reports/summer-internships-2027-india")).headers.get("x-robots-tag"), null);
assert.equal((await head("studojo.pro", `/blog/${blog}`)).headers.get("x-robots-tag"), "noindex, nofollow");

// ── 4. The blog robots tag and the sitemap read the same lists.
const post = readFileSync(new URL("../routes/blog.$slug.tsx", import.meta.url), "utf8");
assert.match(post, /HIDDEN_BLOG_SLUGS\.has\(String\(post\.slug\)\.toLowerCase\(\)\)\s*\?\s*"noindex, follow"/);
const sitemap = readFileSync(new URL("../routes/sitemap.xml.tsx", import.meta.url), "utf8");
assert.match(sitemap, /staticPages\.filter\(\(page\) => !hiddenFromSearch\(page\.loc\)\)/);
assert.match(sitemap, /blogPosts\.filter\(\(post\) => !HIDDEN_BLOG_SLUGS\.has\(String\(post\.slug\)\.toLowerCase\(\)\)\)/);

// ── 5. SEO-CUT2: the temporary sitemap lists all 800 hidden or removed pages, dated the day of the cut, until 13 Jan
// 2027 (IST), then nothing. The main sitemap is unchanged.
assert.equal(REMOVED_BLOG_SLUGS.size, 54);
for (const s of REMOVED_BLOG_SLUGS) assert.equal(HIDDEN_BLOG_SLUGS.has(s), false, `${s} is on both lists`);
const live = removedSitemapXml(new Date("2026-12-23T12:00:00Z"));
const locs = [...live.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
assert.equal(locs.length, 800);
assert.equal(new Set(locs).size, 800, "no duplicates");
assert.ok(locs.includes(`https://studojo.com/blog/${blog}`) && locs.includes(`https://studojo.com/reports/${report}`));
assert.ok(locs.includes(`https://studojo.com/blog/${[...REMOVED_BLOG_SLUGS][0]}`));
assert.equal([...live.matchAll(/<lastmod>2026-12-23<\/lastmod>/g)].length, 800);
assert.ok(live.startsWith('<?xml version="1.0" encoding="UTF-8"?>') && live.includes("sitemaps.org/schemas/sitemap/0.9"));
assert.equal(removedSitemapXml(new Date("2027-01-12T18:29:00Z")).match(/<loc>/g)?.length, 800, "12 Jan 23:59 IST: still listed");
assert.equal(removedSitemapXml(new Date("2027-01-12T18:31:00Z")).includes("<loc>"), false, "13 Jan 00:01 IST: empty");
assert.match(sitemap, /searchParams\.get\("set"\) === "removed"[\s\S]{0,80}removedSitemapXml\(\)/);

console.log("search-hidden: ok");
