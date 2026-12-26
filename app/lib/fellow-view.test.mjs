// The Growth Fellowship student page's rules (app/lib/fellow-view.ts).
// Weeks and runs must match the admin panel's creatorStats, and nothing the
// team keeps private may reach a fellow's page.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  buildFellowView,
  cleanPostUrl,
  LINKEDIN_POST,
  LINKEDIN_POST_LINK,
  LINKEDIN_SHORT_LINK,
  normaliseSlug,
  promptOrder,
  STORY_PROMPTS,
  STORIES_WANTED,
  talkCount,
  COMING_UP_MAX,
  toMs,
  istDate,
  weekOf,
  wholeNumber,
  cleanText,
  tidyCourse,
  tidyWords,
  toYou,
} from "./fellow-view.ts";

// ---------------------------------------------------------------- dates
// Weeks run Wednesday to Tuesday (the founder, 5 Nov 2026).
// A photo idea is written about the fellow for the reviewer; their page says it to them.
assert.equal(toYou("A photo of her at Christ University in Bangalore, or one with her dad.", "Vanshika"), "A photo of you at Christ University in Bangalore, or one with your dad.");
assert.equal(toYou("A candid photo of her working on her laptop.", ""), "A candid photo of you working on your laptop.");
assert.equal(toYou("Her desk with the notebook she uses.", ""), "Your desk with the notebook you use.");
assert.equal(toYou("A photo of Harsh presenting, or Harsh's team at their table.", "Harsh"), "A photo of you presenting, or your team at their table.");
assert.equal(toYou("A photo of him with his team; he is in the middle.", ""), "A photo of you with your team; you are in the middle.");
assert.equal(toYou("A photo of the stall they set up.", ""), "A photo of the stall they set up.", "they can mean other people");

assert.equal(weekOf("2026-11-06"), "2026-11-04", "Friday belongs to Wednesday's week");
assert.equal(weekOf("2026-11-10"), "2026-11-04", "Tuesday ends the week");
assert.equal(weekOf("2026-11-11"), "2026-11-11", "Wednesday starts a new one");
assert.equal(weekOf("2026-11-04"), "2026-11-04", "week 1 began Wednesday 4 November");
assert.equal(istDate(Date.parse("2026-10-28T18:29:00Z")), "2026-10-28", "before IST midnight");
assert.equal(istDate(Date.parse("2026-10-28T18:30:00Z")), "2026-10-29", "IST midnight is 18:30 UTC");
assert.equal(toMs("2026-10-27 14:10:00+00"), Date.parse("2026-10-27T14:10:00Z"), "Postgres text with a bare hour offset");
assert.equal(toMs("2026-10-27 19:40:00+05:30"), Date.parse("2026-10-27T14:10:00Z"), "Postgres text with an IST offset");
assert.equal(toMs(new Date("2026-10-27T14:10:00Z")), Date.parse("2026-10-27T14:10:00Z"), "Date objects");
assert.equal(toMs("2026-10-29 13:53:39.668614+00"), Date.parse("2026-10-29T13:53:39.668Z"), "Postgres text with microseconds");
assert.ok(Number.isNaN(toMs(null)), "null is not a time");

// ---------------------------------------------------------------- input checks
assert.equal(normaliseSlug("riya-k3m9x2qa"), "riya-k3m9x2qa");
assert.equal(normaliseSlug("Riya-K3M9X2QA"), "riya-k3m9x2qa", "addresses are case-insensitive");
assert.equal(normaliseSlug("fellow-3f9a0c1d"), "fellow-3f9a0c1d", "older hex codes still open");
assert.equal(normaliseSlug("venkataramanasubramaniam-3f9a0c1d"), "venkataramanasubramaniam-3f9a0c1d", "the admin's backfill doesn't cap long first names");
for (const bad of ["riya", "riya-k3m9", "riya-k3m9x2qa1", "../etc-passwd12", "riya-k3m9x2q!", "", undefined]) {
  assert.equal(normaliseSlug(bad), null, `rejects ${bad}`);
}
assert.equal(cleanPostUrl("linkedin.com/posts/riya_internships-activity-1"), "https://www.linkedin.com/posts/riya_internships-activity-1");
assert.equal(
  cleanPostUrl("https://www.linkedin.com/feed/update/urn:li:activity:7254?utm_source=share&utm_medium=member_android"),
  "https://www.linkedin.com/feed/update/urn:li:activity:7254",
  "tracking parameters are dropped",
);
assert.equal(cleanPostUrl("https://in.linkedin.com/posts/x-1"), "https://www.linkedin.com/posts/x-1", "country subdomains");
assert.equal(cleanPostUrl("https://www.linkedin.com/feed/update/urn:li:activity:7254/"), "https://www.linkedin.com/feed/update/urn:li:activity:7254", "a trailing slash is the same link");
for (const bad of ["https://linkedin.com/in/riya", "https://evil.com/linkedin.com/posts/x", "javascript:alert(1)//linkedin.com/posts/x", "https://linkedin.com.evil.com/posts/x", "linkedin.com/posts/", "linkedin.com/posts/?x=1", "linkedin.com/feed/update//"]) {
  assert.equal(cleanPostUrl(bad), null, `rejects ${bad}`);
}
assert.equal(wholeNumber("1,240", 1e6), 1240);
assert.equal(wholeNumber(" 85 ", 1e6), 85);
assert.equal(wholeNumber("-3", 1e6), null);
assert.equal(wholeNumber("12.5", 1e6), null);
assert.equal(wholeNumber("40000", 30000), null, "above the cap");
assert.equal(cleanText("  one\n two\u0000 ", 100, true), "one two");
// The page checks links with the server's pattern, so it never turns away a link the server takes.
const pageJs = readFileSync(new URL("../../public/fellowship/fellow.js", import.meta.url), "utf8");
const linkOk = /const LINK_OK = \/(.+)\/i;\n/.exec(pageJs);
assert.ok(linkOk, "fellow.js defines LINK_OK");
assert.equal(linkOk[1], LINKEDIN_POST.source, "fellow.js LINK_OK matches the server's LINKEDIN_POST");

// ---------------------------------------------------------------- the view
const NOW = Date.parse("2026-10-31T08:00:00Z"); // Thu 29 Oct, 1:30 pm IST
const at = (day, hm = "19:40") => `${day} ${hm}:00+05:30`;
const post = (id, due, status, extra = {}) => ({
  id, title: `Post ${id}`, body: `Body ${id}`, kind: "personal", due_date: due, status,
  copied_at: null, own_line: null, posted_at: status === "posted" ? at(due) : null, post_url: status === "posted" ? `https://www.linkedin.com/posts/x-${id}` : null,
  impressions: null, reactions: null, comments: null, metrics_at: null, ...extra,
});
const SECRET = "TEAM-ONLY-NOTE-7741";
const fellow = {
  id: 7, slug: "asha-k3m9x2qa", full_name: "Asha Testfellow", college: "Test College", field: "Marketing", cohort: "A",
  status: "active", connections_at_join: 500, joined_at: "2026-10-14 10:00:00+05:30", linkedin_url: null, application_id: 3,
  // A careless SELECT * would bring these along; the view must never pass them on.
  team_notes: SECRET, learnings: SECRET, email: "asha@example.com", whatsapp: "+910000000000", nudged_at: SECRET, token: SECRET,
};
const rules = {
  postingDays: ["Tue", "Thu", "Sat"], postsPerWeek: 3, partnershipLabel: "In partnership with Studojo",
  milestones: [
    { id: "trial", weeks: 2, name: "2-week certificate", detail: "A certificate for completing the 2-week trial." },
    { id: "month", weeks: 4, name: "1-month intern certificate", detail: "d" },
  ],
  hiringPipeline: { id: "pipeline", name: "Hiring pipeline", detail: "High performers are considered." },
};
const posts = [
  // week of 12 Oct: complete
  post(1, "2026-10-15", "posted", { impressions: 900, reactions: 20, comments: 3, metrics_at: at("2026-10-22") }),
  post(2, "2026-10-17", "posted"),
  // week of 19 Oct: complete
  post(3, "2026-10-22", "posted"),
  post(4, "2026-10-24", "posted"),
  // this week: Tue posted, Thu and Sat ready
  post(5, "2026-10-29", "posted", { own_line: "My line" }),
  post(6, "2026-10-31", "ready", { copied_at: at("2026-10-31", "09:00") }),
  post(7, "2026-11-02", "ready", { kind: "studojo" }),
  // a draft must never be shown, even if one slipped into the rows
  post(8, "2026-10-31", "draft", { title: SECRET }),
];
const input = {
  fellow, application: { course: "BBA", year_of_study: "3rd year", city: "Pune" }, posts, stories: [], rules,
  connections: [{ connections: 520, recorded_at: "2026-10-21 09:00:00+05:30" }, { connections: 530, recorded_at: "2026-10-28 09:00:00+05:30" }],
};
const v = buildFellowView(input, NOW);
const json = JSON.stringify(v);
assert.ok(!json.includes(SECRET), "team notes, learnings, tokens and drafts never reach the page");
assert.ok(!json.includes("asha@example.com") && !json.includes("+910000000000"), "no contact details");

assert.equal(v.program.today, "2026-10-31");
assert.equal(v.program.weekStart, "2026-10-28");
assert.equal(v.me.weekNo, 3, "the first post was due in the week of 12 Oct, so this is week 3");
assert.equal(v.me.completedWeeks, 2, "two finished weeks, not counting this one");
assert.equal(v.me.weeklyRun, 2, "two in a row up to last week");
assert.deepEqual(v.me.thisWeek.posts.map((p) => p.id), ["5", "6", "7"], "this week's posts in date order, no draft");
assert.equal(v.me.thisWeek.due, 3);
assert.equal(v.me.thisWeek.posted, 1);
const tue = v.me.thisWeek.posts[0];
assert.equal(tue.postedAt, "2026-10-29T19:40:00+05:30", "posted time in India time");
assert.equal(tue.numbersDue, "2026-11-05", "numbers a week after posting");
assert.equal(tue.ownLine, "My line");
assert.equal(v.me.thisWeek.posts[1].copiedAt, "2026-10-31T09:00:00+05:30");
assert.equal(v.me.thisWeek.posts[2].kind, "studojo");

const ms = Object.fromEntries(v.me.milestones.map((m) => [m.id, m]));
assert.equal(ms.trial.status, "earned");
assert.equal(ms.trial.earnedOn, "2026-10-24", "earned the day the second week's last post went up");
assert.equal(ms.month.status, "next");
assert.equal(ms.month.weeksToGo, 2);
assert.equal(ms.pipeline.weeks, null, "the hiring pipeline has no week count");

assert.deepEqual(v.me.history.map((w) => [w.week, w.complete, w.due, w.posts.length, w.missed.length]), [["2026-10-21", true, 2, 2, 0], ["2026-10-14", true, 2, 2, 0]]);
assert.deepEqual(v.me.history[1].posts[0].metrics, { impressions: 900, reactions: 20, comments: 3 });

assert.deepEqual(v.me.connections, {
  now: 530, atJoin: 500,
  history: [{ date: "2026-10-14", n: 500 }, { date: "2026-10-21", n: 520 }, { date: "2026-10-28", n: 530 }],
});
assert.equal(v.me.headline, "BBA student at Test College | Growth Fellow at Studojo | Marketing");
assert.equal(v.me.course, "BBA, 3rd year");
assert.equal(v.me.cohort, "Cohort A");
assert.equal(v.program.label, "", "no programme label for a fellow on the fellowship itself");
assert.equal(buildFellowView({ ...input, fellow: { ...fellow, programme_label: " Internship 2.0 " } }, NOW).program.label, "Internship 2.0", "a fellow on another programme sees its name");

// Nothing about other fellows reaches a fellow's page: no counts, rankings or news (the founder, 8 Nov 2026).
assert.deepEqual(Object.keys(v.me).filter((k) => /cohort/i.test(k)), ["cohort"], "only their own cohort's label");
assert.ok(!/fellows have posted|your cohort|a fellow/i.test(json), "no line about how other fellows are doing");

// The headline leaves out what isn't known instead of guessing.
const headlineOf = (college, course) => buildFellowView({ ...input, fellow: { ...fellow, college, field: null }, application: course ? { course, year_of_study: null, city: null } : null }, NOW).me.headline;
assert.equal(headlineOf(null, "BBA"), "BBA student | Growth Fellow at Studojo", "no college: not 'Student at BBA'");
assert.equal(headlineOf("Test College", null), "Student at Test College | Growth Fellow at Studojo");
assert.equal(headlineOf(null, null), "Student | Growth Fellow at Studojo");

// A graduate is never called a student, and details typed in lower case read as LinkedIn would show them.
const meOf = (fellowBits, application) => buildFellowView({ ...input, fellow: { ...fellow, ...fellowBits }, application }, NOW).me;
const harsh = meOf({ college: "amity university", field: "Sales / Business development" }, { course: "BSC", year_of_study: "Graduated", city: "gurugram" });
assert.equal(harsh.headline, "B.Sc. graduate from Amity University | Growth Fellow at Studojo | Sales / Business development");
assert.equal(harsh.course, "B.Sc. graduate");
assert.equal(harsh.city, "Gurugram");
assert.ok(!/student/i.test(JSON.stringify(harsh)), "a graduate's page never says student");
assert.equal(meOf({ college: "Christ university", field: "Finance" }, { course: "Bcom financial analytics", year_of_study: "Graduated", city: "Pune" }).headline,
  "B.Com Financial Analytics graduate from Christ University | Growth Fellow at Studojo | Finance");
assert.equal(meOf({ college: "National institute of technology Calicut", field: "Other" }, { course: "B. Tech", year_of_study: "4th year", city: "Kozhikode" }).headline,
  "B.Tech student at National Institute of Technology Calicut | Growth Fellow at Studojo", "'Other' isn't shown as a field");
for (const [typed, shown] of [["Bsc", "B.Sc."], ["b.sc", "B.Sc."], ["BTech", "B.Tech"], ["B.Tech Cse", "B.Tech CSE"], ["B.E", "B.E."], ["BE", "B.E."],
  ["BA", "BA"], ["BBA", "BBA"], ["BBA-CA", "BBA-CA"], ["MBA", "MBA"], ["M.Tech", "M.Tech"], ["BTech Electronics & Telecommunication", "B.Tech Electronics & Telecommunication"],
  ["Bachelor of Arts", "Bachelor of Arts"], ["bachelor of arts", "Bachelor of Arts"]]) {
  assert.equal(tidyCourse(typed), shown, typed);
}
assert.equal(tidyWords("KJ Somaiya Institute of Technology"), "KJ Somaiya Institute of Technology", "typed capitals stay");
assert.equal(tidyWords("jain university banglore"), "Jain University Banglore");

// Milestones the team saved in the wrong shape are skipped, never fatal.
for (const bad of [{ trial: { weeks: 2, name: "x" } }, "2 weeks", 7, null]) {
  const view = buildFellowView({ ...input, rules: { ...rules, milestones: bad } }, NOW);
  assert.deepEqual(view.me.milestones.map((m) => m.id), ["pipeline"], `milestones: ${JSON.stringify(bad)}`);
}
const odd = buildFellowView({ ...input, rules: { ...rules, milestones: [{ id: "a", weeks: 2.5, name: "Half" }, { id: "b", weeks: 400, name: "Far" }, { id: "c", weeks: 0, name: "None" }, { id: "d", weeks: "4", name: "Text" }, { id: "ok", weeks: 3, name: "Fine" }] } }, NOW);
assert.deepEqual(odd.me.milestones.map((m) => m.id), ["ok", "pipeline"], "only whole weeks from 1 to 52");

// A milestone's date is when that many weeks were done, even when a late post finished an earlier week last.
const late = buildFellowView({ ...input, posts: posts.map((p) => (p.id === 2 ? post(2, "2026-10-17", "posted", { posted_at: at("2026-10-27") }) : p)) }, NOW);
assert.equal(late.me.milestones.find((m) => m.id === "trial").earnedOn, "2026-10-27", "the second week was done on 25 Oct, not 22 Oct");

// A fellow who joined mid-week, with nothing yet.
const fresh = buildFellowView({
  ...input, fellow: { ...fellow, joined_at: "2026-10-31 10:00:00+05:30", connections_at_join: null },
  posts: [], connections: [],
}, NOW);
assert.equal(fresh.me.weekNo, 1, "the week they join is week 1");

// Week 1 starts with the first approved post, not the day they joined (the founder, 3 Nov 2026).
const early = { ...fellow, joined_at: "2026-10-07 10:00:00+05:30" };
assert.equal(buildFellowView({ ...input, fellow: early, posts: [] }, NOW).me.weekNo, 1, "joined three weeks ago with no posts yet: still week 1");
assert.equal(buildFellowView({ ...input, fellow: early, posts: [post(20, "2026-10-31", "ready")] }, NOW).me.weekNo, 1, "the first post is this week: week 1");
assert.equal(buildFellowView({ ...input, fellow: early, posts: [post(20, "2026-11-05", "ready")] }, NOW).me.weekNo, 1, "the first post is next week: still week 1");
assert.equal(buildFellowView({ ...input, fellow: early, posts: [post(20, "2026-10-23", "posted"), post(21, "2026-10-31", "ready")] }, NOW).me.weekNo, 2, "the first post was last week: week 2");
assert.equal(buildFellowView({ ...input, fellow: early, posts: [post(20, "2026-10-23", "draft")] }, NOW).me.weekNo, 1, "a draft doesn't start the clock");
assert.equal(fresh.me.thisWeek.due, 0);
assert.equal(fresh.me.weeklyRun, 0);
assert.equal(fresh.me.completedWeeks, 0);
assert.equal(fresh.me.milestones.find((m) => m.status === "next")?.id, "trial");
assert.deepEqual(fresh.me.connections, { now: null, atJoin: null, history: [] }, "an unknown count stays unknown, not 0");
const firstCount = buildFellowView({
  ...input, fellow: { ...fellow, connections_at_join: null }, connections: [{ connections: 610, recorded_at: "2026-10-30 09:00:00+05:30" }],
}, NOW);
assert.deepEqual(firstCount.me.connections, { now: 610, atJoin: null, history: [{ date: "2026-10-30", n: 610 }] }, "a first count isn't backdated to the join date");

// A missed post breaks the run but not the completed count of other weeks.
const missed = buildFellowView({ ...input, posts: posts.map((p) => (p.id === 3 ? post(3, "2026-10-22", "ready") : p)) }, NOW);
assert.equal(missed.me.weeklyRun, 0, "last week isn't complete, so no run");
assert.equal(missed.me.completedWeeks, 1);
assert.equal(missed.me.history[0].complete, false);
assert.equal(missed.me.history[0].posts.length, 1, "only posted posts are listed");
assert.deepEqual(missed.me.history[0].missed.map((m) => [m.id, m.day, m.date, m.body]), [["3", "Thu", "2026-10-22", "Body 3"]], "the missed post can still be copied and marked");

// A post the team put on hold ('blocked') shows as a notice: no text, not due, not missed, not next.
const held = buildFellowView({ ...input, posts: [...posts, post(11, "2026-11-01", "blocked", { body: `HELD-${SECRET}`, own_line: SECRET }), post(12, "2026-10-23", "blocked")] }, NOW);
const h = held.me.thisWeek.posts.find((p) => p.id === "11");
assert.ok(h && h.status === "blocked", "the held post is on the page as a notice");
assert.equal(h.body, "", "never its text");
assert.equal(h.ownLine, null);
assert.ok(!JSON.stringify(held).includes(SECRET), "nothing of a held post's content reaches the page");
assert.equal(held.me.thisWeek.due, 3, "a held post isn't due");
assert.ok(!held.me.history.some((w) => w.missed.some((m) => m.id === "12")), "a held post is never missed");
assert.equal(held.me.weeklyRun, v.me.weeklyRun, "a held post doesn't break a week");
assert.equal(held.me.completedWeeks, v.me.completedWeeks);
// The programme's numbers come from the rules row, with five a week (two Studojo) as the default.
assert.deepEqual([v.program.postsPerWeek, v.program.studojoPerWeek, v.program.postingDays.join()], [3, 2, "Tue,Thu,Sat"]);
const noRules = buildFellowView({ ...input, rules: null }, NOW);
assert.deepEqual([noRules.program.postsPerWeek, noRules.program.studojoPerWeek, noRules.program.postingDays.join()], [5, 2, "Mon,Tue,Wed,Thu,Fri"]);

// Story questions: recent, specific moments first for someone new (the call covered the basics), unanswered
// ones before answered, and a new order each day.
const order0 = promptOrder([], "2026-11-03");
assert.equal(order0.length, STORY_PROMPTS.length);
assert.equal(order0[0], "Something that happened this week that taught you something", "a new fellow starts with something recent");
assert.equal(order0[1], "A time something didn't go to plan, and what you did next");
assert.ok(order0.indexOf("Why you chose your course, and whether you'd choose it again") > 5, "what the call covered comes later");
const done = promptOrder(["Something that happened this week that taught you something", null, "A time something didn't go to plan, and what you did next"], "2026-11-03");
assert.equal(done[0], "A conversation that changed how you think about your career", "answered questions aren't asked first again");
assert.deepEqual(done.slice(-2).sort(), ["A time something didn't go to plan, and what you did next", "Something that happened this week that taught you something"].sort(), "answered ones go last");
assert.equal(new Set(done).size, STORY_PROMPTS.length, "every question appears once");
const allCore = STORY_PROMPTS.slice(0, 6);
assert.notEqual(promptOrder(allCore, "2026-11-03")[0], promptOrder(allCore, "2026-11-04")[0], "returning fellows get a different first question the next day");
assert.equal(STORIES_WANTED, 3);
assert.equal(v.me.storiesWanted, 3);
assert.equal(v.me.storyPrompts[0], "Something that happened this week that taught you something");

// The page's columns never grow past the screen: one long unbroken line (a saved post link) once
// widened every post card on phones, and the phone zoomed the whole page out to fit it.
const css = readFileSync(new URL("../../public/fellowship/fellow.css", import.meta.url), "utf8");
const ruleOf = (rule) => new RegExp(`^\\${rule} \\{([^}]*)\\}`, "m").exec(css)?.[1] ?? "";
assert.match(ruleOf(".stack"), /grid-template-columns: minmax\(0, 1fr\)/, ".stack keeps its column within the screen");
for (const rule of [".card", ".li-text", ".ver-text", ".story-text"]) {
  assert.match(ruleOf(rule), /overflow-wrap: anywhere/, `${rule} breaks a long unbroken line instead of widening the page`);
}

console.log("fellow-view: ok");

// ---------------------------------------------------------------- moved up the calendar
// A missed post that the admin moved up to this week (planned_due keeps the day it was first meant for): it shows
// this week, but still counts against its first week, so that week isn't complete and the run doesn't grow.
{
  const moved = post(9, "2026-11-02", "ready", { planned_due: "2026-10-24" });
  const mv = buildFellowView({ ...input, posts: [...posts, moved] }, NOW);
  assert.ok(mv.me.thisWeek.posts.some((p) => String(p.id) === "9"), "a moved post shows in the week it's due now");
  assert.equal(mv.me.completedWeeks, v.me.completedWeeks - 1, "its first week (21 Oct) is no longer complete");
  assert.equal(mv.me.weeklyRun, 0, "and the run back from last week stops there");
  const week21 = mv.me.history.find((h) => h.week === "2026-10-21");
  assert.ok(week21 && !week21.complete && !week21.missed.some((p) => String(p.id) === "9"), "the first week shows incomplete, without listing the post twice");
  const late = buildFellowView({ ...input, posts: [...posts, { ...moved, status: "posted", posted_at: at("2026-10-31") }] }, NOW);
  assert.equal(late.me.completedWeeks, v.me.completedWeeks, "posting it late completes its first week again");
}
console.log("fellow-view: moved posts ok");

// ---------------------------------------------------------------- Studojo posts first (8 Dec 2026)
{
  const stu = post(20, "2026-10-29", "ready", { kind: "studojo" });
  const own = post(21, "2026-10-31", "ready");
  const sameDay = post(22, "2026-10-29", "ready");
  const before = post(23, "2026-10-27", "ready");
  const sv = buildFellowView({ ...input, posts: [stu, own, sameDay, before] }, NOW);
  const find = (id) => [...sv.me.thisWeek.posts, ...sv.me.history.flatMap((h) => h.missed)].find((p) => String(p.id) === String(id));
  assert.equal(find(21).waitsFor.id, "20", "a personal post after an unposted Studojo post waits for it");
  assert.equal(find(22).waitsFor.id, "20", "the same day counts too");
  assert.equal(find(20).waitsFor, null, "the Studojo post itself never waits");
  assert.equal(find(23).waitsFor, null, "a personal post due before it doesn't wait");
  const done = buildFellowView({ ...input, posts: [{ ...stu, status: "posted", posted_at: at("2026-10-29") }, own] }, NOW);
  assert.equal(done.me.thisWeek.posts.find((p) => String(p.id) === "21").waitsFor, null, "once the Studojo post is up, it unlocks");
  // The page shows the lock: no post buttons, a way to the Studojo post, and Today points there.
  assert.match(pageJs, /const waits = !posted && !locked && p\.waitsFor/);
  assert.match(pageJs, /data-pick="\$\{esc\(waits\.id\)\}">Go to your Studojo post/);
  assert.match(pageJs, /return p && p\.waitsFor \? findPost\(p\.waitsFor\.id\) \|\| p : p;/);
}
console.log("fellow-view: Studojo first ok");

// ---------------------------------------------------------------- this week, counted like every other week
// The page adds this week to the run and milestones only when thisWeek.complete says so, which counts by the week
// each post was first meant for (planned_due), as weeklyRun and completedWeeks do. thisWeek.due stays the posts due
// this week, which the page shows and counts down.
{
  const upPosts = posts.map((p) => ([6, 7].includes(p.id) ? { ...p, status: "posted", posted_at: at("2026-10-29") } : p));
  const allUp = buildFellowView({ ...input, posts: upPosts }, NOW);
  assert.equal(allUp.me.thisWeek.complete, true, "every post this week is up: the week counts");
  assert.equal(v.me.thisWeek.complete, false, "two still to go: it doesn't");
  assert.equal(fresh.me.thisWeek.complete, false, "no posts this week: nothing to complete");
  // A post first meant for this week, moved to next week: everything shown this week is up, but the week isn't
  // complete (the server won't count it), so the page doesn't claim it.
  const movedOut = buildFellowView({ ...input, posts: [...upPosts, post(30, "2026-11-05", "ready", { planned_due: "2026-10-31" })] }, NOW);
  assert.equal(movedOut.me.thisWeek.due, 3, "the moved post isn't due this week");
  assert.equal(movedOut.me.thisWeek.posted, 3);
  assert.equal(movedOut.me.thisWeek.complete, false, "it still counts toward this week, so the week isn't complete");
  // And the other way: a post moved in from last week isn't up, but this week's own posts are: this week counts
  // (last week doesn't), though the page still shows the moved post as one to put up.
  const movedIn = buildFellowView({ ...input, posts: [...upPosts, post(31, "2026-11-01", "ready", { planned_due: "2026-10-24" })] }, NOW);
  assert.equal(movedIn.me.thisWeek.due, 4, "the moved post shows this week");
  assert.equal(movedIn.me.thisWeek.posted, 3);
  assert.equal(movedIn.me.thisWeek.complete, true, "this week's own posts are all up");
  assert.equal(movedIn.me.weeklyRun, 0, "last week isn't complete until the moved post is up");
  // The page reads the flag; without it (an older server) it falls back to the due-date count.
  assert.match(pageJs, /const weekDone = \(\) => \(typeof V\.me\.thisWeek\.complete === "boolean" \? V\.me\.thisWeek\.complete : /);
  assert.match(pageJs, /const run = \(\) => V\.me\.weeklyRun \+ \(weekDone\(\) \? 1 : 0\);/);
  assert.match(pageJs, /const doneWeeks = \(\) => V\.me\.completedWeeks \+ \(weekDone\(\) \? 1 : 0\);/);
}
console.log("fellow-view: this week's basis ok");

// ---------------------------------------------------------------- a link added later, from any week
// A post marked posted without its link carries url: null in every week, so the page can offer to add it.
{
  const noLink = buildFellowView({ ...input, posts: posts.map((p) => (p.id === 2 ? { ...p, post_url: null } : p.id === 5 ? { ...p, post_url: null } : p)) }, NOW);
  const earlier = noLink.me.history.flatMap((w) => w.posts);
  assert.equal(earlier.find((p) => p.id === "2").url, null, "an earlier week's post without its link");
  assert.equal(earlier.find((p) => p.id === "1").url, "https://www.linkedin.com/posts/x-1", "one with its link");
  assert.equal(noLink.me.thisWeek.posts.find((p) => p.id === "5").url, null, "this week's, as before");
  assert.ok(earlier.every((p) => "url" in p), "every posted post says whether it has its link");
}
console.log("fellow-view: links later ok");

// ---------------------------------------------------------------- joining counts talks (the founder, 12 Dec 2026)
// Main stories only, and the parts of one long talk once: the parts its read-back lists, or, before a read-back,
// consecutive stories with the same question saved within 15 minutes of each other.
{
  const A = "Something that happened this week that taught you something", B = "A person who opened a door for you";
  const st = (id, prompt, time, extra = {}) => ({ id, prompt, text: `Made-up story ${id}`, spoken: true, created_at: `2026-10-30 ${time}:00+05:30`, ...extra });
  assert.equal(talkCount([]), 0);
  assert.equal(talkCount([st(1, A, "10:00")]), 1, "one story, one talk");
  assert.equal(talkCount([st(1, A, "10:00"), st(2, A, "10:09")]), 1, "two parts of one talk, no read-back yet: once");
  assert.equal(talkCount([st(1, A, "10:00"), st(2, A, "10:09"), st(3, A, "10:20")]), 1, "three parts, each within 15 minutes of the last");
  assert.equal(talkCount([st(1, A, "10:00"), st(2, A, "10:16")]), 2, "the same question more than 15 minutes later: two talks");
  assert.equal(talkCount([st(1, A, "10:00"), st(2, B, "10:05")]), 2, "a different question: two talks");
  assert.equal(talkCount([st(1, A, "10:00"), st(2, A, "10:40", { coach: { heard: ["x"], next: [], parts: [1, 2] } })]), 1, "the read-back lists both parts: once, however far apart");
  assert.equal(talkCount([st(1, A, "10:00", { coach: { heard: ["x"], next: [], parts: [1] } }), st(2, A, "10:05")]), 2, "a talk read back on its own, then a new one: two");
  assert.equal(talkCount([st(1, A, "10:00", { coach: { pending: true, at: "2026-10-30T04:31:00Z" } }), st(2, A, "10:05")]), 1, "a read-back still pending lists no parts: by time");
  assert.equal(talkCount([st(1, A, "10:00", { coach: { heard: ["x"], next: ["Who?"], parts: [1] } }), st(2, "Who?", "10:05", { reply_to: 1 }), st(3, "Who?", "10:07", { reply_to: 1 })]), 1, "follow-up answers don't count");
  assert.equal(talkCount([st(2, A, "10:09"), st(1, A, "10:00"), st(3, B, "11:00")]), 2, "in any order (the view gets them newest first)");
  // The view sends it, and the page shows it everywhere it counts stories, joining included.
  const tv = buildFellowView({ ...input, stories: [st(1, A, "10:00"), st(2, A, "10:05"), st(3, B, "11:00"), st(4, "Why?", "11:30", { reply_to: 3 })] }, NOW);
  assert.equal(tv.me.stories.length, 4, "every story is still listed");
  assert.equal(tv.me.talks, 2, "but two talks count toward joining");
  assert.match(pageJs, /const talks = \(\) => \(typeof V\.me\.talks === "number" \? V\.me\.talks : V\.me\.stories\.length\);/);
  assert.match(pageJs, /const asking = \(\) => talks\(\) < V\.me\.storiesWanted;/);
  assert.match(pageJs, /Finish joining · \$\{nf\(talks\(\)\)\} of/);
  assert.match(pageJs, /const wanted = V\.me\.storiesWanted, now = talks\(\);/);
  assert.ok(!/stories\.length (?:<|>=) /.test(pageJs) && !/nf\(M\.stories\.length\)/.test(pageJs), "no count of saved stories stands in for talks");
}
console.log("fellow-view: talks ok");

// ---------------------------------------------------------------- Coming up (the founder, 12 Dec 2026)
// The next ready posts after this week, read-only on Post: day, date, title and kind, never the text.
{
  const later = [
    post(40, "2026-11-12", "ready", { kind: "studojo", body: SECRET }),
    post(41, "2026-11-05", "ready", { planned_due: "2026-10-22" }), // a missed post moved up the calendar
    post(42, "2026-11-05", "posted"), // already up (posted early by the team): not coming up
    post(43, "2026-11-06", "blocked"),
    post(44, "2026-11-07", "draft", { title: SECRET }),
    ...Array.from({ length: 12 }, (_, i) => post(50 + i, `2026-12-${String(i + 1).padStart(2, "0")}`, "ready")),
  ];
  const cv = buildFellowView({ ...input, posts: [...posts, ...later] }, NOW);
  assert.equal(cv.me.comingUp.length, COMING_UP_MAX, "at most ten");
  assert.deepEqual(cv.me.comingUp.slice(0, 3).map((p) => [p.id, p.day, p.date, p.kind]), [["41", "Thu", "2026-11-05", "personal"], ["40", "Thu", "2026-11-12", "studojo"], ["50", "Tue", "2026-12-01", "personal"]], "by date, after this week only");
  assert.ok(!cv.me.comingUp.some((p) => ["7", "42", "43", "44"].includes(p.id)), "not this week's, posted, held or draft posts");
  assert.deepEqual(Object.keys(cv.me.comingUp[0]).sort(), ["date", "day", "id", "kind", "title"], "no text, photos or links");
  assert.ok(!JSON.stringify(cv.me.comingUp).includes(SECRET));
  assert.deepEqual(v.me.comingUp, [], "nothing after this week: an empty list");
  // The page lists them on Post, read-only: no buttons or links on those rows.
  const card = /function comingUpCard\(\) \{[\s\S]*?\n  \}\n/.exec(pageJs)?.[0] ?? "";
  assert.ok(card.includes("Coming up") && card.includes("Missed posts move to the next free day, so nothing is lost."));
  assert.ok(!/data-(?:act|pick)|<a |<button/.test(card), "read-only: nothing to tap");
  assert.ok(pageJs.includes("They'll show up here as soon as they're ready.\"}</p></div>${later}</div>`"), "shown when there's no post this week");
  assert.ok(pageJs.includes("We'll let you know when it's back.</p></div>\n      </div>${later}</div>`"), "under a held post");
  assert.ok(pageJs.includes('${later ? `<div class="stack">${later}</div>` : ""}'), "under this week's post");
}
console.log("fellow-view: coming up ok");

// ---------------------------------------------------------------- every earlier week lists what it counts
// A fellow (12 Dec 2026) saw "3 of 4 posted" with three posts listed, and weeks of "0 of 2" with nothing: the queue
// had moved their unposted posts to later days, so their first weeks counted them (planned_due) but didn't list them.
// Every post planned in a week is now one of its rows: missed (still postable late), moved (due later now) or posted.
{
  const rowsAgree = (view) => view.me.history.every((w) => w.due === w.missed.length + w.moved.length + w.posts.length);
  const mv = buildFellowView({ ...input, posts: [
    ...posts,
    post(60, "2026-11-02", "ready", { planned_due: "2026-10-24" }), // moved to this week
    post(61, "2026-11-12", "ready", { planned_due: "2026-10-22" }), // moved past this week
    post(62, "2026-10-27", "ready", { planned_due: "2026-10-22" }), // moved, but still before this week: missed
    post(63, "2026-11-19", "ready", { planned_due: "2026-10-15" }), // a whole earlier week moved on
    post(64, "2026-10-16", "posted", { posted_at: null }), // marked posted with no time
  ] }, NOW);
  const wk = (w) => mv.me.history.find((h) => h.week === w);
  assert.ok(rowsAgree(mv), "every earlier week lists as many posts as it counts");
  assert.ok(rowsAgree(v) && rowsAgree(missed) && rowsAgree(late), "in the other views too");
  assert.deepEqual([wk("2026-10-21").due, wk("2026-10-21").posts.length, wk("2026-10-21").missed.map((p) => p.id), wk("2026-10-21").moved.map((p) => [p.id, p.day, p.date])],
    [5, 2, ["62"], [["60", "Mon", "2026-11-02"], ["61", "Thu", "2026-11-12"]]], "two posted, one missed, two moved (with the day each is due now)");
  assert.deepEqual(wk("2026-10-14").moved.map((p) => p.id), ["63"]);
  assert.ok(wk("2026-10-14").posts.some((p) => p.id === "64" && p.postedAt === null), "a post marked posted with no time is still listed");
  assert.ok(!mv.me.history.some((w) => w.moved.some((p) => "body" in p)), "a moved row carries no text");
  assert.ok(mv.me.thisWeek.posts.some((p) => p.id === "60") && mv.me.comingUp.some((p) => p.id === "61"), "and each still shows where it's due now");
  assert.ok(!mv.me.history.some((w) => w.missed.some((p) => ["60", "61", "63"].includes(p.id))), "a moved post isn't offered as a late one");
  // The page lists them: this week's opens on Post, a later one just shows its new day.
  assert.ok(pageJs.includes("Not posted yet · moved to ${dshort(p.date)} ${dmed(p.date)}"));
  assert.match(pageJs, /\(wk\.missed \|\| \[\]\)\.map\(missedRow\)\.join\(""\) \+ \(wk\.moved \|\| \[\]\)\.map\(movedRow\)\.join\(""\) \+ wk\.posts\.map\(row\)\.join\(""\)/);
  assert.match(pageJs, /return findPost\(p\.id\) \? `<a class="item" href="\$\{HREF\.post\}\?id=/);
}
console.log("fellow-view: earlier weeks list what they count ok");

// ---------------------------------------------------------------- a post's own link, checked before it's sent
// The server takes only one post's own link, with its id (fellow-page.server.ts postLinkOf: cleanPostUrl, then
// POST_LINK). The page checks the same, so a fellow pasting their profile's posts page hears it at once.
{
  const grab = (name) => new RegExp(`const ${name} = (.+);\n`).exec(pageJs)?.[1];
  assert.equal(grab("POST_LINK"), `/${LINKEDIN_POST_LINK.source}/i`, "fellow.js POST_LINK matches LINKEDIN_POST_LINK");
  const pageOk = new Function(`const LINK_OK = ${grab("LINK_OK")}; const POST_LINK = ${grab("POST_LINK")}; const cleanLink = ${grab("cleanLink")}; return ${grab("postLinkOk")};`)();
  const serverOk = (raw) => { const u = cleanPostUrl(raw)?.replace(/%3A/gi, ":"); return !!u && LINKEDIN_POST_LINK.test(u); };
  const pid = (n) => (7254000000000000000n + BigInt(n) * (1_000_000n << 22n)).toString();
  const good = [`https://www.linkedin.com/posts/asha-x-activity-${pid(50)}-AbCd`, `https://www.linkedin.com/posts/asha-k_my-first-week-share-${pid(51)}-Zx_9/`,
    `https://in.linkedin.com/posts/asha-k_words-ugcPost-${pid(52)}-a1?utm_source=x`, `https://www.linkedin.com/feed/update/urn:li:activity:${pid(53)}/`,
    `linkedin.com/feed/update/urn%3Ali%3Ashare%3A${pid(54)}`, `https://www.linkedin.com/posts/asha-k_words-activity-${pid(55)}`, `www.linkedin.com/posts/asha-k_words-activity-${pid(58)}-x#top`];
  const bad = ["https://www.linkedin.com/posts/asha-testfellow", "https://www.linkedin.com/posts/asha-testfellow/", "https://www.linkedin.com/posts/asha-k_words-activity-123-x",
    "https://www.linkedin.com/feed/update/urn:li:activity:12345", "https://www.linkedin.com/in/asha-testfellow", "https://www.linkedin.com/feed/", `https://example.com/posts/x-activity-${pid(56)}`,
    `https://www.linkedin.com/posts/asha-k_words-activity-${pid(57)}/comments/1`, `https://www.linkedin.com/posts/asha-k_words-activity-${pid(59)}9999999`];
  for (const x of good) assert.ok(pageOk(x) && serverOk(x), `a post's own link: ${x}`);
  for (const x of bad) assert.ok(!pageOk(x) && !serverOk(x), `not one post's link: ${x}`);
  assert.ok(pageJs.includes('raw && !short && !postLinkOk(raw) ? "Paste the link to the post itself: open the post on LinkedIn and copy its link."'), "the page says so before sending");
  // The phone app's short link is let through to the server, which opens it (Dec 2026).
  assert.equal(grab("SHORT_LINK"), `/${LINKEDIN_SHORT_LINK.source}/i`, "fellow.js SHORT_LINK matches LINKEDIN_SHORT_LINK");
  for (const x of ["https://lnkd.in/p/eGETKrXD", "lnkd.in/p/eGETKrXD/", "http://lnkd.in/p/a1_b-2C3"]) assert.ok(LINKEDIN_SHORT_LINK.test(x), `a short post link: ${x}`);
  for (const x of ["https://lnkd.in/dQvwv5jM", "https://lnkd.in/p/", "https://lnkd.in/p/abc", "https://evil.example/lnkd.in/p/eGETKrXD", "https://lnkd.in/p/eGETKrXD?x=1", "https://lnkd.in/p/a/b"]) {
    assert.ok(!LINKEDIN_SHORT_LINK.test(x), `not a short post link: ${x}`);
  }
}
console.log("fellow-view: post links ok");
