// The Growth Fellowship page's shell and script, without a database: every tab gets the right shell, the
// page's strict CSP holds (no inline styles or scripts), message pages carry nothing of the fellow, and the
// script calls every change the API takes, with nothing about other fellows and no partnership line.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

const { fellowPageHtml, FELLOW_TABS, FELLOW_SUBPAGES, isFellowSubpage, ASSET_VERSION, PAGE_HEADERS, PAGE_DATA_HEADERS } = await import("./fellow-page-html.server.ts");

const SLUG = "asha-k3m9x2qa";
const pages = ["today", ...FELLOW_SUBPAGES];
assert.deepEqual(FELLOW_TABS.map((t) => t.id), ["today", "post", "talk", "numbers", "you"], "five tabs, in order");
assert.deepEqual([...FELLOW_SUBPAGES].sort(), ["learn", "numbers", "post", "talk", "you"]);
for (const bad of ["", "today", "admin", "post/x", "POST", undefined]) assert.equal(isFellowSubpage(bad), false, `${bad} is not a tab address`);

for (const page of pages) {
  const html = fellowPageHtml("ok", page, SLUG);
  assert.match(html, new RegExp(`<body data-page="${page}" class="has-tabs">`), `${page}: the script knows which page to draw`);
  assert.match(html, /<meta name="robots" content="noindex, nofollow">/);
  assert.match(html, /<meta name="referrer" content="no-referrer">/);
  assert.ok(html.includes(`/fellowship/fellow.js?v=${ASSET_VERSION}`) && html.includes(`/fellowship/fellow.css?v=${ASSET_VERSION}`), `${page}: versioned assets`);
  assert.ok(!html.includes("feed.js") && !html.includes("tour.js"), `${page}: the old page's files are gone`);
  // The CSP is script-src 'self' and style-src 'self': nothing inline.
  assert.ok(!/<script(?![^>]*\bsrc=)/.test(html), `${page}: no inline script`);
  assert.ok(!/<style|\sstyle="/.test(html), `${page}: no inline style`);
  assert.ok(!/https?:\/\//.test(html), `${page}: nothing from another site`);
  // Studojo's logo, not a letter mark.
  assert.match(html, /<img class="mark" src="\/logo\.png" alt="Studojo"/);
  assert.ok(!/class="mark"[^>]*>S</.test(html), `${page}: no "S" mark`);
  // Both navs (top on desktop, bottom on phones) link every tab under this fellow's address.
  for (const t of FELLOW_TABS) {
    const href = t.path ? `/fellowship-growth/${SLUG}/${t.path}` : `/fellowship-growth/${SLUG}`;
    assert.equal(html.split(`href="${href}"`).length - 1, t.id === "today" ? 3 : t.id === "you" ? 3 : 2, `${page}: ${t.id} linked from both navs`);
  }
  const current = [...html.matchAll(/<a class="tab" href="([^"]+)" aria-current="page">/g)].map((m) => m[1]);
  const want = page === "today" ? `/fellowship-growth/${SLUG}` : `/fellowship-growth/${SLUG}/${page === "learn" ? "you" : page}`;
  assert.deepEqual(current, [want, want], `${page}: the right tab is current`);
}

for (const state of ["missing", "error"]) {
  const html = fellowPageHtml(state, "post", SLUG);
  assert.match(html, /<body data-page="message" class="no-tabs">/);
  assert.ok(!html.includes(SLUG) && !html.includes("<script"), `${state}: no fellow, no script`);
  assert.ok(!/\sstyle="/.test(html));
}
assert.match(fellowPageHtml("missing"), /This link isn't working/);
assert.match(fellowPageHtml("error"), /We couldn't load your page/);
assert.match(fellowPageHtml("ok", "today", ""), /This link isn't working/, "no slug, no page");

assert.equal(PAGE_HEADERS["Cache-Control"], "no-store");
assert.equal(PAGE_HEADERS["Referrer-Policy"], "no-referrer");
assert.match(PAGE_HEADERS["X-Robots-Tag"], /noindex/);
assert.match(PAGE_HEADERS["Content-Security-Policy"], /style-src 'self';/);
assert.match(PAGE_HEADERS["Content-Security-Policy"], /frame-ancestors 'none'/);
assert.equal(PAGE_DATA_HEADERS["Content-Type"], undefined);

// ---------------------------------------------------------------- the script and styles
const js = readFileSync(new URL("../../public/fellowship/fellow.js", import.meta.url), "utf8");
const css = readFileSync(new URL("../../public/fellowship/fellow.css", import.meta.url), "utf8");
// Every change the API takes (applyFellowChange), and the photo, stock and analytics addresses.
for (const intent of ["copied", "line", "posted", "rewrite", "rewrite-withdraw", "photo-help", "stock-use", "connections", "story", "story-name", "coach"]) {
  assert.ok(js.includes(`intent: "${intent}"`), `fellow.js sends ${intent}`);
}
// Numbers come only from the week's LinkedIn file, never typed in for one post (the founder, 14 Dec 2026).
assert.ok(!js.includes('intent: "numbers"') && !/Type your numbers|Edit numbers|add your numbers/.test(js), "no typing numbers for one post");
assert.ok(js.includes("/proof?post=") && js.includes("&kind=photo") && js.includes('method: "DELETE"'), "photos are added and removed");
assert.ok(js.includes("/stock?post=") && js.includes("/analytics`"), "stock photos and the analytics file");
assert.ok(js.includes('"Content-Type": "image/jpeg"') && js.includes('"Content-Type": XLSX'), "uploads use types a plain form can't send");
assert.ok(js.includes('r.lang = "en-IN"'), "speech to text in Indian English");
assert.ok(js.includes('"fellowNewLook:v1:" + SLUG'), "the new look note is remembered per fellow");
// The page's strict CSP: nothing the script draws carries an inline style.
assert.ok(!/\sstyle="/.test(js), "fellow.js draws no inline styles");
// Fellows see only themselves; Studojo posts carry no partnership line, and fellows tag @Studojo.
assert.ok(!/cohort(Size|Posted|Position|Feed|Rank)|leaderboard|other fellows/i.test(js), "nothing about other fellows");
assert.ok(!/In partnership|collaborator/i.test(js), "no partnership line, never 'collaborator'");
assert.ok(js.includes("Tag @Studojo"), "Studojo posts say to tag @Studojo");
// Only this site and LinkedIn: the composer link, and the fellow's own post links.
const hosts = new Set([...js.matchAll(/https?:\/\/([a-z0-9.-]+)/gi)].map((m) => m[1].toLowerCase()));
for (const h of hosts) assert.ok(/(^|\.)linkedin\.com$/.test(h) || h.endsWith("entrepreneur.com"), `fellow.js only names LinkedIn (and its sources), not ${h}`);
for (const f of [js, css]) assert.ok(!/[\u2013\u2014]/.test(f), "no em or en dashes in the page's copy");
// The analytics guide's screenshots and the logo are served from this site.
for (const img of ["export-1-impressions.png", "export-2-range.png", "export-3-export.png", "export-4-confirm.png"]) {
  assert.ok(js.includes(`/fellowship/guide/${img}`), `${img} is shown`);
  assert.ok(existsSync(new URL(`../../public/fellowship/guide/${img}`, import.meta.url)), `${img} exists`);
}
assert.ok(existsSync(new URL("../../public/logo.png", import.meta.url)));

// Talk (audit, 12 Dec 2026). The script's own text is checked here; each was also run in a browser.
{
  const body = (name) => {
    const at = js.indexOf(`function ${name}(`);
    assert.ok(at >= 0, `fellow.js has ${name}`);
    return js.slice(at, js.indexOf("\n  }\n", at));
  };
  const act = (name) => {
    const at = js.indexOf(`if (act === "${name}") {`);
    assert.ok(at >= 0, `fellow.js handles ${name}`);
    return js.slice(at, js.indexOf("\n    }\n", at));
  };
  // A long talk's part still saving when Share or Discard is tapped: Share waits for it, and a late result never
  // lands on the next talk (each talk has its own parts object).
  const part = body("savePart");
  assert.match(part, /const parts = T\.parts;/, "a part remembers its own talk");
  assert.match(part, /if \(T\.parts !== parts\) \{ call\(\)\.then/, "a late success isn't counted in the next talk, and the view is fetched fresh");
  assert.match(part, /if \(T\.parts !== parts\) return; \/\/ discarded/, "a late failure never joins the next talk's waiting parts");
  assert.match(part, /parts\.pending\.add\(job\)/);
  const share = act("story-save");
  assert.match(share, /while \(talk\.pending\.size\) await Promise\.all\(talk\.pending\);/, "Share waits for parts still saving");
  assert.ok(share.indexOf("talk.pending.size) await") < share.indexOf("while (talk.waiting.length)"), "and only then sends the waiting ones");
  // A typed story over 8,000 characters is shared in parts, same question and reply fields, read back together.
  assert.match(share, /const cut = rest\.length > STORY_MAX \? partEnd\(rest\) : rest\.length;/);
  assert.match(share, /text: rest\.slice\(0, cut\)\.trim\(\), spoken: T\.spoke \}, replyFields\(\)\)/);
  assert.match(share, /const parts = talk\.saved;/, "every part is read back");
  assert.match(js, /const PART_AT = 7500, STORY_MAX = 8000;/);
  // "Another question" with a story in the box (or saved parts) warns first, as "Back to the questions" does.
  const another = act("another");
  assert.match(another, /if \(unsent && !T\.leaveArmed\) \{/);
  assert.match(another, /T\.parts\.saved > 0/);
  assert.ok(another.indexOf("T.leaveArmed = true") < another.indexOf("T.promptIdx = "), "the question only changes after the warning");
  assert.ok(js.includes('${T.leaveArmed ? "Discard story" : "Another question"}'));
  for (const a of ["another", "reply-cancel"]) assert.match(act(a), /if \(T\.saving\) return;/, `${a} waits for a share in progress`);
  assert.match(act("reply-cancel"), /T\.parts\.pending\.size > 0/, "Discard answer counts a part still saving as unsent");
  // A stopped microphone's late results are ignored.
  assert.match(js, /r\.onresult = \(ev\) => \{\n(?:\s*\/\/.*\n)*\s*if \(rec !== r\) return;/);
  assert.match(js, /r\.onerror = \(ev\) => \{\n\s*if \(rec !== r\) return;/);
  // Background redraws keep a name being fixed and don't take the story box's focus.
  assert.ok(js.includes('T.edit[t.id === "se-from" ? "from" : "to"] = t.value'), "a name being fixed is kept as it's typed");
  const redraw = body("redrawTalkParts");
  assert.match(redraw, /!typing\("se-from"\) && !typing\("se-to"\)\) renderTold\(\);/);
  assert.match(redraw, /if \(!typing\("said"\)\) \{ drawTalk\(true\); return; \}/);
}
// A read-back is tried 3 times a story: once the server says no (409, or the story stops offering it), no "Try again".
assert.ok(js.includes("if (err && (err.status === 409 || !s.canCoach)) return `<p class=\"coach-none\">Feedback isn't available for this story.</p>`;"));
assert.ok(js.includes("T.coachErr[key] = { msg: e.message, status: e.status, ids };"));
// This week's LinkedIn file is judged by the period it covers (with a day's slack), not by when it was uploaded.
assert.ok(js.includes("return !!a && (a.periodEnd ? a.periodEnd >= addDays(since, -1) : a.at.slice(0, 10) >= since);"));
// A post marked posted without its link can get it later from any week: Numbers offers it on the row.
assert.match(js, /const needsLink = \(p\) => /);
assert.match(js, /needsLink\(p\) \? `\$\{main0\}<div class="item-more">.*data-act="add-link" data-id=/);
assert.match(js, /const lp = b\.dataset\.id \? findPost\(b\.dataset\.id\) \|\| postedEarlier\(b\.dataset\.id\) : p;/);
assert.match(js, /p = findPost\(SH\.id\) \|\| \(mode === "link" \? postedEarlier\(SH\.id\) : null\)/);

// A certificate's public check page (Harsh, 3 Dec 2026): the same strict page, the name escaped, nothing else.
{
  const { certificatePageHtml } = await import("./fellow-page-html.server.ts");
  const ok = certificatePageHtml({ id: "SGF-7K3M-Q9TX", name: "Asha <b>Test</b>", certificate: "1-month fellowship certificate", issuedOn: "2 December 2026" });
  const none = certificatePageHtml(null);
  for (const html of [ok, none]) {
    assert.match(html, /<meta name="robots" content="noindex, nofollow">/);
    assert.match(html, /<body data-page="message" class="no-tabs">/, "no tabs: it isn't anyone's page");
    assert.ok(!/<script/.test(html) && !/<style|\sstyle="/.test(html), "nothing inline (strict CSP)");
    assert.ok(!/https?:\/\//.test(html), "nothing from another site");
    assert.ok(!/[\u2013\u2014]/.test(html), "no em or en dashes");
  }
  assert.ok(ok.includes("Verified certificate") && ok.includes("SGF-7K3M-Q9TX") && ok.includes("2 December 2026") && ok.includes("Studojo"));
  assert.ok(ok.includes("Asha &lt;b&gt;Test&lt;/b&gt;") && !ok.includes("<b>Test</b>"), "the name is escaped");
  assert.ok(none.includes("couldn't find this certificate") && !none.includes("Verified"));
  assert.ok(js.includes('data-act="copy-cred"') && js.includes("linkedin.com/profile/add?") && js.includes("CERTIFICATION_NAME"), "You offers the credential and LinkedIn's Add to profile");
}

console.log("fellow-page-html: ok");
