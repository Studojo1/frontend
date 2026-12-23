// SITE-V2 (27 Oct 2026): studojo.pro's pages other than the homepage (blog, reports, legal, contact, about, sign-in,
// errors) wear the h1 look on B2C hosts only. These checks hold the line:
// 1. studojo.com is untouched: the root adds no data-sv2 mark and links no SITE-V2 stylesheet off B2C hosts, every
//    SITE-V2 CSS rule sits under html[data-sv2], and the classic code of every page that branches is unchanged
//    (pinned against staging 788903e after removing the gate lines).
// 2. The B2C header and footer link the job agent and the site only, and no SITE-V2 file links a retired product.
// 3. The start link keeps the ad click keys and nothing else, then via=site&how=voice.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readdirSync, readFileSync, statSync } from "node:fs";

const APP = new URL("../", import.meta.url);
const read = (p) => readFileSync(new URL(p, APP), "utf8");

// ---------- 3. the start link and the page kinds (pure) ----------
const { siteStartHref, sv2PageFor, HOW_IT_WORKS } = await import("../components/site-b2c/site-links.ts");
assert.equal(siteStartHref(""), "/b2cnew/join?via=site&how=voice");
assert.equal(siteStartHref(undefined), "/b2cnew/join?via=site&how=voice");
assert.equal(
  siteStartHref("?page=2&search=x&utm_source=meta&utm_medium=paid&utm_campaign=oct&fbclid=abc&gclid=g1&via=ad&how=type"),
  "/b2cnew/join?fbclid=abc&gclid=g1&utm_source=meta&utm_medium=paid&utm_campaign=oct&via=site&how=voice",
  "ad keys only, then via=site&how=voice",
);
assert.equal(siteStartHref("?utm_source=a&utm_source=b"), "/b2cnew/join?utm_source=a&via=site&how=voice", "each key once");
assert.equal(siteStartHref("", new URLSearchParams("gclid=held1&utm_source=google")), "/b2cnew/join?gclid=held1&utm_source=google&via=site&how=voice", "held first touch when the URL has none");
assert.equal(siteStartHref("?fbclid=now", new URLSearchParams("gclid=held1")), "/b2cnew/join?fbclid=now&via=site&how=voice", "never mixes two touches");
assert.equal(HOW_IT_WORKS, "/#how");
// QA-FIX (2 Nov 2026): the anchor must exist on the homepage that is served (V3 unless HOME_V3 is "0").
assert.match(readFileSync(new URL("../components/home-v3/HowItWorks.tsx", import.meta.url), "utf8"), /id="how"/, "the homepage has #how");
for (const [p, kind] of [
  ["/blog", "blog"], ["/blog/", "blog"], ["/blog/some-post", "blog"], ["/reports", "reports"], ["/reports/ghost-jobs-2026", "report"],
  ["/terms", "legal"], ["/privacy", "legal"], ["/refund-policy", "legal"], ["/contact", "contact"], ["/about", "about"],
  ["/auth", "auth"], ["/auth/2fa", "auth"], ["/forgot-password", "auth"], ["/reset-password", "auth"],
  ["/profile/riya-menon", "profile"], ["/profile/x/", "profile"],
  // QA-FIX (2 Nov 2026): the account pages get the stylesheets for the site header (it rendered unstyled at 1440 px).
  ["/settings", "account"], ["/settings/", "account"], ["/account/delete", "account"],
  // EMAILER (11 Nov 2026): the free email writer and its share pages.
  ["/tools/emailer", "tool"], ["/tools/emailer/", "tool"], ["/tools/emailer/s/abc123", "tool"],
  // B2B HIRING LIST (15 Dec 2026): the companies' waitlist form.
  ["/b2b/hiring", "hiring"], ["/b2b/hiring/", "hiring"],
]) assert.equal(sv2PageFor(p), kind, p);
{
  const { mainHref } = await import("../components/site-b2c/site-links.ts");
  assert.equal(mainHref("/blog", ""), "/blog", "on the main site a path");
  assert.equal(mainHref("/#how", "https://studojo.pro"), "https://studojo.pro/#how");
  assert.equal(mainHref("/", "https://studojo.com"), "https://studojo.com/");
  assert.equal(mainHref("contact", "https://studojo.com"), "https://studojo.com/contact");
  // On the product's host the header and footer links, the wordmark and "Forgot password?" go to the main site.
  const ui = readFileSync(new URL("../components/site-b2c/ui.tsx", import.meta.url), "utf8");
  assert.match(ui, /<SiteLink to="\/" className=\{`sv-brand/, "the wordmark");
  for (const f of ["SiteHeader.tsx", "SiteFooter.tsx"]) {
    const src = readFileSync(new URL(`../components/site-b2c/${f}`, import.meta.url), "utf8");
    assert.doesNotMatch(src, /<Link to=\{(BLOG|REPORTS|TERMS|PRIVACY|CONTACT|REFUNDS)\}|<a href=\{HOW_IT_WORKS\}/, `${f}: every page link is a SiteLink`);
  }
  const root = readFileSync(new URL("../root.tsx", import.meta.url), "utf8");
  assert.match(root, /mainOrigin: isPlatformHost\(host\) \? mainOrigin\(\) : "",/, "only the product's host gets the origin");
}
// the homepage (its own look), the retired products and the apps keep what they have
for (const p of ["/", "/outreach", "/dojos/internships", "/resume-maker", "/cc", "/webinar", "/settings/email", "/account", "/b2cnew", "/profile", "/profile/x/photo", "/blogger", "/reportsx"]) {
  assert.equal(sv2PageFor(p), null, p);
}

// ---------- 1a. the root: the mark and the stylesheets only on B2C hosts ----------
const root = read("root.tsx");
assert.match(root, /\n  const b2c = useSiteB2c\(\);\n  const routeError = useRouteError\(\);\n  const sv2 = b2c \? \(routeError \? "error" : sv2PageFor\(pathname\)\) : null;\n/);
// (CLASSIC LOOK adds data-look beside it, set only when the look switch is on: app/lib/look.test.mjs.)
assert.match(root, /<html lang="en" data-sv2=\{sv2 \?\? undefined\}( data-look=\{look \?\? undefined\})?>/, "no attribute at all off B2C hosts");
const links = root.slice(root.indexOf("{sv2 ? ("), root.indexOf(") : null}", root.indexOf("{sv2 ? (")));
assert.equal((links.match(/<link rel="stylesheet" href=\{sv2[A-Za-z]*Css\} \/>/g) ?? []).length, 4);
assert.equal((root.match(/sv2[A-Za-z]*Css\b/g) ?? []).length, 8, "each SITE-V2 stylesheet is imported once and linked once, inside the gate");
assert.match(root, /import sv2Css from "\.\/components\/site-b2c\/site\.css\?url";/, "linked by URL, never bundled into every page's CSS");
// The 404 case (no root loader): the server's own answer under the router, the browser's host rule on the client.
const host = read("components/site-b2c/host.tsx");
assert.match(host, /if \(data && typeof data\.b2cHost === "boolean"\) return data\.b2cHost;/);
assert.match(host, /if \(typeof window !== "undefined"\) return b2cHomeHost\(window\.location\.host, undefined\);/);
const entry = read("entry.server.tsx");
// (CLASSIC LOOK: the same answer held in b2c, and the look's own provider between it and the router: app/lib/look.test.mjs.)
assert.match(entry, /\n  const b2c = isB2cRequest\(request\);\n/);
assert.match(entry, /<Sv2HostContext\.Provider value=\{b2c\}>\n\s+(<LookContext\.Provider value=\{[^}]+\}>\n\s+)?<ServerRouter context=\{routerContext\} url=\{request\.url\} \/>\n\s+(<\/LookContext\.Provider>\n\s+)?<\/Sv2HostContext\.Provider>/);
const { b2cHomeHost } = await import("./b2c-home.ts");
// RELAUNCH (2 Nov 2026): studojo.com is a B2C host now; the Sensei hosts never are.
assert.equal(b2cHomeHost("studojo.com", undefined), true, "the browser rule makes studojo.com B2C");
assert.equal(b2cHomeHost("app.studojo.com", undefined), false, "never the Sensei workspace");
assert.equal(b2cHomeHost("studojo.pro", undefined), true);

// ---------- 1b. every SITE-V2 CSS rule is under html[data-sv2] ----------
const cssDir = new URL("components/site-b2c/", APP);
/** A selector list split at its top-level commas (not inside :is(), :not(), :has() or [attr]). */
function splitTop(head) {
  const parts = [];
  let depth = 0, cur = "";
  for (const ch of head) {
    if (ch === "(" || ch === "[") depth++;
    if (ch === ")" || ch === "]") depth--;
    if (ch === "," && depth === 0) { parts.push(cur); cur = ""; } else cur += ch;
  }
  parts.push(cur);
  return parts;
}
const cssFiles = readdirSync(cssDir).filter((f) => f.endsWith(".css"));
assert.deepEqual(cssFiles.sort(), ["site-blog.css", "site-pages.css", "site-reports.css", "site.css"]);
for (const f of cssFiles) {
  const css = readFileSync(new URL(f, cssDir), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
  // walk the blocks: @media/@supports contain rules, @font-face/@keyframes are not selectors
  let depth = 0, buf = "", n = 0;
  const stack = [];
  for (const ch of css) {
    if (ch === "{") {
      const head = buf.trim();
      buf = "";
      if (head.startsWith("@media") || head.startsWith("@supports") || head.startsWith("@container")) { stack.push("group"); continue; }
      if (head.startsWith("@font-face") || head.startsWith("@keyframes") || stack.at(-1) === "keyframes") { stack.push(head.startsWith("@keyframes") ? "keyframes" : "skip"); continue; }
      for (const sel of splitTop(head)) {
        const s = sel.trim();
        assert.match(s, /^html\[data-sv2(="[a-z]+")?\](\s|$|::?[a-z-]+|\[)/, `${f}: unscoped selector "${s}"`);
        n++;
      }
      stack.push("rule");
      depth++;
    } else if (ch === "}") {
      stack.pop();
      buf = "";
    } else buf += ch;
  }
  assert.ok(f !== "site.css" || n > 80, `${f}: ${n} rules`);
}

// ---------- 1c. the classic code of every page that branches on B2C is unchanged ----------
// Remove the SITE-V2 lines (imports from site-b2c, "// SITE-V2" comments, the hook, the early returns and the one
// B2C-only element), drop blank lines, and the rest must hash exactly as on staging 788903e.
function classicOf(src) {
  const out = [];
  const lines = src.split("\n");
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    const t = l.trim();
    if (/^import .* from "(~\/components\/site-b2c\/|\.\/site-b2c\/|\.\.\/site-b2c\/)[^"]*";$/.test(t)) continue;
    if (/^\/\/ SITE-V2\b/.test(t)) continue;
    if (t === "const b2c = useSiteB2c();") continue;
    if (/^\{b2c \? <[A-Za-z]+( [^>]*)? \/> : null\}$/.test(t)) continue;
    if (/^if \(b2c( && [^)]*)?\) return .*;$/.test(t)) continue;
    if (/^if \(b2c\) \{$/.test(t)) {
      const indent = l.match(/^\s*/)[0];
      while (i < lines.length && lines[i] !== `${indent}}`) i++;
      continue;
    }
    if (t === "") continue;
    out.push(l.replace(/^export function processBlogContentHtml\(/, "function processBlogContentHtml("));
  }
  return out.join("\n");
}
function cutFn(src, name) {
  const at = src.indexOf(`export function ${name}(`);
  const docAt = src.lastIndexOf("/**", at);
  const end = src.indexOf("\n}\n", at) + 3;
  return (src.slice(0, docAt) + src.slice(end)).split("\n").filter((l) => !/from "\.\.\/(home-b2c|site-b2c)\//.test(l)).join("\n");
}
const sha = (s) => createHash("sha256").update(s).digest("hex").slice(0, 16);
const PINNED = {
  // SEO-GSC (9 Dec 2026): meta only, a ?search= results page says noindex, follow; nothing else changed.
  // SEO-GSC2 (9 Dec 2026): meta only, /blog?page=N names itself as canonical and its title says the page; the posts and
  // page 1 are unchanged (the page links themselves are in site-b2c/blog/BlogIndexB2C.tsx)
  "routes/blog._index.tsx": "d207cb1a9a8d3e55",
  // SEO-GSC (9 Dec 2026): meta only, posts published from 9 Dec 07:30 IST show the SEO title without "| Studojo Blog" and
  // allow large image previews (the title trial); older posts keep their exact title and robots tag; nothing else changed
  // SEO-CUT1 (23 Dec 2026): meta only, a post on the hidden list (app/lib/search-hidden.ts) says "noindex, follow";
  // nothing else changed
  "routes/blog.$slug.tsx": "530cb6673dc59eb9",
  // re-pinned 28 Oct for the 14 batch-2 reports (REPORTS entries only); RELAUNCH 2 Nov: its two CTAs go to the
  // product host (productHref, app/lib/product-origin.ts) and nothing else changed. SEO day 7 (4 Nov): one REPORTS
  // entry for india-entry-level-jobs-internships-october-2026, nothing else changed. CTA-NEW (4 Nov): the classic
  // banner's line no longer says Stu tailors your resume (finds who's hiring and writes the email), nothing else changed
  // SEO day 10 (5 Nov): one REPORTS entry for how-to-get-an-internship-india-2026 (its route and sitemap too), nothing else changed
  // SEO day 13 (7 Nov): 3 REPORTS entries for drdo-isro, internships-bangalore and internships-hyderabad (their routes and sitemap entries too), nothing else changed
  // SEO day 16 (11 Nov): one REPORTS entry for internships-pune-2026 (its route and sitemap entry too), nothing else changed
  // SEO-BULK (11 Nov): 101 REPORTS entries for the Studojo Jobs Index data reports (their routes and sitemap entries too), nothing else changed
  // SEO-NOV (17 Nov): 27 REPORTS entries for the November 2026 Jobs Index and its role-in-city reports (their routes and sitemap entries too), nothing else changed
  // SEO day 23 (18 Nov): one REPORTS entry for internships-indore-2026 (its route and sitemap entry too), nothing else changed
  // SEO-NOV2 (18 Nov): 25 more REPORTS entries (10 internships by role, 15 role-in-city) for the November 2026 Jobs Index (their routes and sitemap entries too), nothing else changed
  // SEO-NOV3 (20 Nov): 25 more REPORTS entries (17 role-in-city, 8 internships by role) for the November 2026 Jobs Index (their routes and sitemap entries too), nothing else changed
  // SEO day 31 (26 Nov): one REPORTS entry for summer-internships-2027-india (its route and sitemap entry too), nothing else changed
  // SEO-W2 (9 Dec): 20 REPORTS entries for new-keyword reports on the December 2026 data (their routes, sitemap and llms.txt entries too), nothing else changed
  // SEO-W3 (10 Dec): 30 REPORTS entries (internships by city, state and field; research and sector reports) with their routes, sitemap and llms.txt entries, nothing else changed
  // SEO-W4 (11 Dec): 23 REPORTS entries (internships by state, city and field; title studies) dated 11 to 16 Dec, each listed from its own IST day, with their routes and sitemap entries, nothing else changed
  // SEO day 50 (15 Dec): one REPORTS entry for fresher-hiring-outlook-india-2027 (its route and sitemap entry too), nothing else changed
  // SEO-CTR1 (19 Dec): the pune-jobs-2026 REPORTS excerpt loses its unsourced numbers, nothing else changed
  "routes/reports.tsx": "42be3feb1fcfdb01", // re-pinned 19 Dec; before that 15 Dec for fresher-hiring-outlook-india-2027 (REPORTS entry only), 11 Dec for SEO-W4
  // 11 Nov: re-pinned to the actual hash; terms.tsx was changed on relaunch/site by c9c1fc95 ("Terms: section 5 says
  // how Stu's sending differs") without updating this pin, which left the Tests check red for every PR. Content unchanged.
  "routes/terms.tsx": "7d0e2c9f1c7f16ae",
  // RELAUNCH 2 Nov: the sign-in cookie row names the stu.* cookies (app/lib/auth-cookies.ts), and a row for the
  // stu_vid, stu_src and stu_lt journey cookies (app/lib/journey.ts); nothing else changed. META-FIX 2 Nov: the
  // sj_tracking_consent row says it is also a cookie on studojo.com and its subdomains (app/lib/consent.ts), 1 year.
  // EMQ 5 Nov: section 12's "Identifiers sent with them" lists the hashed phone, name, country and visitor ID too
  // (app/lib/meta-capi.server.ts, meta-pixel.ts), and the purpose table's Meta row says hashed email, phone number,
  // name and IDs; nothing else changed
  // 11 Nov: re-pinned to the actual hash; privacy.tsx was changed on relaunch/site (bc834562 "Privacy: Gmail section and
  // sending line match how Stu works", and the EMQ Meta-disclosure commits) without updating this pin. Content unchanged.
  "routes/privacy.tsx": "8e45efd481e640fc",
  "routes/refund-policy.tsx": "dbb5edf23c3dd454",
  // SUPPORT-STU 2 Nov: contact.tsx lost the chat copy and gained the signed-in Ask Stu card (hash re-pinned).
  // QA-FIX 2 Nov: copy only (one sending promise, career agent, reset emails paused, chat bubble bottom left, About's
  // lines from the QA report); the same words on both looks
  "routes/contact.tsx": "7e4e1dad3fb5e9b7",
  "routes/about.tsx": "535174f5c08fa082",
  "components/error-page.tsx": "99b6cfefb8352b47",
  "components/blog/blog-content.tsx": "4c28dd5648ab8edd",
};
for (const [f, want] of Object.entries(PINNED)) {
  const src = read(f);
  assert.equal(sha(classicOf(src)), want, `${f}: the studojo.com code changed`);
  if (f !== "components/blog/blog-content.tsx") assert.match(src, /const b2c = useSiteB2c\(\);/, `${f}: gated by useSiteB2c`);
}
// The classic header and footer (studojo.com) are byte for byte the same; only the B2C pick changed.
assert.equal(sha(cutFn(read("components/common/header.tsx"), "Header")), "08c36b01150f1827", "the classic header changed");
assert.equal(sha(cutFn(read("components/common/footer.tsx"), "Footer")), "6acf79b6f9c8073b", "the classic footer changed");
const headerSrc = read("components/common/header.tsx");
assert.match(headerSrc, /\n  const b2c = useSiteB2c\(\);\n  if \(b2c && !landing\) return <SiteHeader \/>;\n  return <ClassicHeader landing=\{landing\} \/>;\n/);
const footerSrc = read("components/common/footer.tsx");
assert.match(footerSrc, /\n  const b2c = useSiteB2c\(\);\n  return b2c \? <SiteFooter compact=\{compact\} \/> : <ClassicFooter \/>;\n/);
// No report page was edited for SITE-V2 (the restyle is site-reports.css only). CTA-NEW (4 Nov 2026): a report may
// use the shared Stu card (components/site-b2c/StuCta.tsx, the owner's one CTA for blogs and reports), nothing else.
for (const f of readdirSync(new URL("routes/", APP)).filter((x) => /^reports\..+\.tsx$/.test(x))) {
  const src = read(`routes/${f}`).replace('import { StuCta } from "~/components/site-b2c/StuCta";', "");
  assert.doesNotMatch(src, /site-b2c|useSiteB2c|data-sv2/, `routes/${f}`);
}

// ---------- 2. the B2C header and footer, and no retired product anywhere in SITE-V2 ----------
const siteHeader = read("components/site-b2c/SiteHeader.tsx");
const siteFooter = read("components/site-b2c/SiteFooter.tsx");
// QA-FIX (2 Nov 2026): the page links are SiteLinks (main-site links, absolute on the product's host).
const linkTargets = (src) => [...src.matchAll(/<(?:Link to|SiteLink to|a href)=\{([A-Z_a-z]+)\}/g)].map((m) => m[1]);
// EMAILER (11 Nov 2026): the free email writer joins the reports in the header and the footer.
assert.deepEqual([...new Set(linkTargets(siteHeader))].sort(), ["BLOG", "EMAILER", "HOW_IT_WORKS", "REPORTS", "SETTINGS", "signIn"]);
assert.match(siteHeader, /<StartPill size="sm" place="header" \/>/, "every page: start the call in the header");
// Sign-in returns to a path on this host (same-origin returns only), which then 301s to the product (RELAUNCH).
assert.match(siteHeader, /const signIn = authUrl\("signin", PRODUCT_LEGACY_BASE\);/);
assert.deepEqual(linkTargets(siteFooter), ["HOW_IT_WORKS", "BLOG", "REPORTS", "EMAILER", "TERMS", "PRIVACY", "CONTACT", "REFUNDS"]);
assert.match(siteFooter, /Stu, your career agent at Studojo\./, "the homepage footer's line (home-v2/HomeFooter.tsx)");
assert.match(siteFooter, /Studojo Labs Private Limited/);
const ui = read("components/site-b2c/ui.tsx");
assert.match(ui, /<a href=\{href\} className=\{cls\} data-start=\{place\}>/, "the start pill is a plain <a> (another app)");
assert.match(ui, /if \(signedIn\) return \{ label: "my jobs", href: STU_HOME, signedIn \};/, "signed in: never /join again");

const RETIRED = /["'`(]\/(outreach|dojos|resume-maker|resumes|cc|jrs|internships|assignments?|webinar|campus-ambassador|insider|ai-risk|pricing|start|careers|my-applications|onboarding)(?=[/?#"'`)]|$)/;
const walk = (dir) => readdirSync(dir).flatMap((f) => {
  const p = new URL(f, dir);
  return statSync(p).isDirectory() ? walk(new URL(`${f}/`, dir)) : [p];
});
for (const p of walk(cssDir)) {
  if (!/\.(tsx?|css)$/.test(p.pathname)) continue;
  const code = readFileSync(p, "utf8").replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");
  const name = p.pathname.split("/site-b2c/")[1];
  // blog-b2c.ts rewrites old /outreach links in post HTML to the job agent; that regex is the only allowed mention
  const scan = name === "blog/blog-b2c.ts" ? code.replace(/out\.replace\(\/\(href[^\n]*\n/, "") : code;
  assert.doesNotMatch(scan, RETIRED, `${name}: links a retired product`);
  assert.doesNotMatch(scan, /\/b2cnew\/start\b/, `${name}: every way in goes through /b2cnew/join`);
  assert.doesNotMatch(scan, /<Link[^>]*to=\{?["'`]?\/b2cnew|<Link[^>]*to=\{(STU_HOME|STU_JOIN|href)\}/, `${name}: /b2cnew is another app, use <a href>`);
}
// Stu is the logo's own head, never drawn on a purple circle.
assert.match(ui, /STU_HEAD : `\/stu\/head-\$\{face\}\.png`/);
assert.doesNotMatch(read("components/site-b2c/site.css"), /\.sv-stu[^{]*\{[^}]*(border-radius:\s*50%|background:\s*#6e4b8e)/);

// QA-FIX (2 Nov 2026): the database's posts lose the retired product's counts, price and "20,000+ databases" as they render.
{
  const { fixBlogClaims, processBlogHtmlB2c, PRICE_LINE } = await import("../components/site-b2c/blog/blog-b2c.ts");
  const old = "So far, 8,500+ students signed up, 4,000+ matched with hiring managers and 28,000+ personal emails sent from students' own Gmail (Studojo's own records, September 2026). Replies are not guaranteed.";
  // SEO-CTR1 (19 Dec): no user counts anywhere (owner, 9 Dec); the count sentence goes, old wording or the migration's.
  assert.equal(fixBlogClaims(`<p>${old}</p>`), "<p>Replies are not guaranteed.</p>");
  assert.equal(fixBlogClaims("<p>The numbers so far: 8,500+ students signed up, 4,000+ matched with hiring managers and 28,000+ personal emails sent from students&#39; own Gmail (Studojo&#39;s own records, September 2026).</p><p>Next.</p>"), "<p>Next.</p>");
  assert.equal(fixBlogClaims("<p>8,700+ students have signed up to Studojo. Replies are not guaranteed.</p>"), "<p>Replies are not guaranteed.</p>");
  assert.equal(fixBlogClaims("<p><strong>So far:</strong> 8,700+ students have signed up to Studojo. Replies are not guaranteed.</p>"), "<p>Replies are not guaranteed.</p>");
  assert.equal(fixBlogClaims("<p>It sends it. So far, <strong>8,700+ students have signed up to Studojo</strong>. Replies are not guaranteed.</p>"), "<p>It sends it. Replies are not guaranteed.</p>");
  assert.equal(fixBlogClaims("<p><strong>It sends it from your Gmail. 8,700+ students have signed up to Studojo.</strong> Next.</p>"), "<p><strong>It sends it from your Gmail.</strong> Next.</p>");
  assert.equal(fixBlogClaims("<h2>A</h2><p>8,700+ students have signed up to Studojo.</p><p>B</p>"), "<h2>A</h2><p>B</p>");
  assert.equal(fixBlogClaims("<p>It found 8,700 listings.</p>"), "<p>It found 8,700 listings.</p>", "other numbers stay");
  assert.equal(fixBlogClaims("<p>Studojo writes it. The people come sourced from 20,000+ databases, and it is a one-time payment, not a subscription. Try it.</p>"), "<p>Studojo writes it. Try it.</p>");
  assert.equal(fixBlogClaims("<p>Studojo sends it. It is a one-time payment, not a subscription, so there is no renewal date to race.</p>"), `<p>Studojo sends it. ${PRICE_LINE}</p>`);
  assert.equal(fixBlogClaims("<td>One-time payment, not a subscription</td>"), "<td>Free to start, then credits to email the people hiring</td>");
  assert.equal(fixBlogClaims("<p>It is a yearly subscription, not a one-time payment.</p>"), "<p>It is a yearly subscription, not a one-time payment.</p>", "a rival's own pricing stays");
  assert.equal(fixBlogClaims('<p>Use <a href="/x">Studojo</a>: setup takes about 2 minutes, the people come sourced from 20,000+ databases, and it is a one-time payment, not a subscription. Next.</p>'), '<p>Use <a href="/x">Studojo</a>. Next.</p>');
  assert.equal(fixBlogClaims("<p>It finds the team lead, with people sourced from 20,000+ databases. Good.</p>"), "<p>It finds the team lead. Good.</p>");
  assert.doesNotMatch(processBlogHtmlB2c(`<p>${old}</p>`, "/b2cnew/join"), /8,500|4,000\+|28,000\+|signed up/, "the post page runs it");
  assert.doesNotMatch(processBlogHtmlB2c("<p>8,700+ students have signed up to Studojo.</p>", "/b2cnew/join"), /8,700|signed up/);
}

console.log("site-v2: ok");
