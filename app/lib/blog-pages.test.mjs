// SEO-GSC2 (9 Dec 2026): the blog index pages are real links (search engines reach every page, so every post), and
// /blog?page=N names itself as canonical; a search results page still points at /blog and says noindex.
import assert from "node:assert/strict";
import { blogPageHref } from "../components/site-b2c/blog/BlogIndexB2C.tsx";
const { meta } = await import("../routes/blog._index.tsx");

assert.equal(blogPageHref(1), "/blog");
assert.equal(blogPageHref(2), "/blog?page=2");
assert.equal(blogPageHref(1, "resume"), "/blog?search=resume");
assert.equal(blogPageHref(3, "a b"), "/blog?page=3&search=a+b");

const tags = (search) => meta({ location: { search } });
const canon = (search) => tags(search).find((t) => t.rel === "canonical").href;
const robots = (search) => tags(search).find((t) => t.name === "robots").content;
assert.equal(canon(""), "https://studojo.com/blog");
assert.equal(canon("?page=1"), "https://studojo.com/blog");
assert.equal(canon("?page=7"), "https://studojo.com/blog?page=7");
assert.equal(canon("?page=abc"), "https://studojo.com/blog");
assert.equal(canon("?page=7&search=x"), "https://studojo.com/blog");
assert.equal(robots("?page=7"), "index, follow");
assert.equal(robots("?search=x"), "noindex, follow");
assert.equal(tags("")[0].title, "Studojo Blog | Internship Tips, Resume Advice & Career Guides", "page 1 title unchanged");
assert.match(tags("?page=7")[0].title, /^Studojo Blog, page 7 \| /);

const src = (await import("node:fs")).readFileSync(new URL("../components/site-b2c/blog/BlogIndexB2C.tsx", import.meta.url), "utf8");
assert.match(src, /href=\{blogPageHref\(page - 1, search\)\}/, "previous is a link");
assert.match(src, /href=\{blogPageHref\(page \+ 1, search\)\}/, "next is a link");
assert.match(src, /sv-blog-pagelist/, "every page is linked from each page");
console.log("blog-pages: ok");
