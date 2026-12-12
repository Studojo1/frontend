// npx tsx app/lib/fellowship-files.test.mjs (the same rules as the admin panel's copy, Studojo1/admin-panel app/lib/fellowship-files.ts)
// FELLOW-FILES (21 Nov 2026): a fellow's LinkedIn file fills in their posts' impressions. The file lists posts as
// linkedin.com/posts/<name>_<opening-words>-share-<id>; fellows save links as that, as feed/update/urn:li:activity:<id>
// (a different id made moments apart), or not at all. Every person and post here is made up.
import { test } from "node:test";
import assert from "node:assert/strict";
import { linkWords, linkedInId, numbersFromFiles, sameLinkedInPost, sameOpening } from "./fellowship-files.ts";

// Two ids for one post, the activity made 436 ms after the share (the top bits are milliseconds).
const SHARE = 7527010149639622657n;
const ACTIVITY = SHARE + (436n << 22n) + 12345n;

test("an activity link and a share link of the same post are the same post; another post's id is not", () => {
  assert.equal(linkedInId(`https://www.linkedin.com/feed/update/urn:li:activity:${ACTIVITY}`), ACTIVITY);
  assert.equal(linkedInId(`https://www.linkedin.com/posts/asha-k_in-october-i-applied-share-${SHARE}-7CQh`), SHARE);
  assert.equal(linkedInId(`https://www.linkedin.com/posts/asha-k_internship-studojo-ugcPost-${SHARE}-8D_6`), SHARE);
  assert.equal(sameLinkedInPost(ACTIVITY, SHARE), true);
  assert.equal(sameLinkedInPost(SHARE + (12_000n << 22n), SHARE), true, "ids 12 seconds apart are the same post (Varad, 11 Nov)");
  assert.equal(sameLinkedInPost(SHARE + (120_000n << 22n), SHARE), false, "a post two minutes later is another post");
  assert.equal(sameLinkedInPost(null, SHARE), false);
  assert.equal(linkedInId("https://www.linkedin.com/posts/asha-k"), null, "a profile link has no post id");
});

test("opening words: the words LinkedIn puts in the link agree with the start of the post", () => {
  const url = `https://www.linkedin.com/posts/asha-k_in-october-i-had-applied-for-an-internship-share-${SHARE}-7CQh`;
  assert.deepEqual(linkWords(url), ["in", "october", "i", "had", "applied", "for", "an", "internship"]);
  assert.equal(sameOpening("In October, I had applied for an internship at a bank. Here's what happened.", url), true);
  assert.equal(sameOpening("In October I joined a club.", url), false);
  assert.equal(sameOpening("It’s not what I thought", "https://www.linkedin.com/posts/asha-k_its-not-what-i-thought-share-1"), false, "no long id: not a post link");
  assert.equal(sameOpening("It’s not what I thought at all", `https://www.linkedin.com/posts/asha-k_its-not-what-i-thought-share-${SHARE}`), true, "apostrophes dropped, as LinkedIn does");
  assert.equal(sameOpening("Hi all, big news", `https://www.linkedin.com/posts/asha-k_hi-all-big-news-share-${SHARE}`), false, "too few words to be sure");
});

const week = (periodStart, periodEnd, posts, uploadedAt = `${periodEnd}T12:00:00.000Z`) => ({ uploadedAt, periodStart, periodEnd, posts });
const post = (id, body, url, postedAt, status = "posted") => ({ id, body, url, postedAt, status });

test("a file fills in the post it lists, by id or by opening words, only when the post went up inside the file's period", () => {
  const ours = [
    post(1, "In October I had applied for an internship and got nothing back.", `https://www.linkedin.com/feed/update/urn:li:activity:${ACTIVITY}`, "2026-11-13T05:00:00Z"),
    post(2, "Six hackathons and six losses in two months taught me this.", null, "2026-11-13T09:00:00Z"),
    post(3, "Forty people stopped at our stall in one hour, here is why.", null, "2026-11-02T09:00:00Z"),
    post(4, "Not posted yet, so no numbers come in for it at all.", null, null, "ready"),
  ];
  const files = [
    week("2026-11-09", "2026-11-15", [
      { url: `https://www.linkedin.com/posts/asha-k_in-october-i-had-applied-for-an-internship-share-${SHARE}-7CQh`, publishedOn: "2026-11-13", impressions: 564 },
      { url: `https://www.linkedin.com/posts/asha-k_six-hackathons-and-six-losses-in-two-months-share-${SHARE + (9_000_000n << 22n)}-Iy_S`, publishedOn: "2026-11-13", impressions: 459 },
      // Went up before this period: the file has only this week's share of it.
      { url: `https://www.linkedin.com/posts/asha-k_forty-people-stopped-at-our-stall-in-one-share-${SHARE - (900_000_000n << 22n)}-a1`, publishedOn: "2026-11-02", impressions: 80 },
      { url: `https://www.linkedin.com/posts/asha-k_not-posted-yet-so-no-numbers-share-${SHARE + (86_400_000n << 22n)}`, publishedOn: "2026-11-14", impressions: 999 },
    ]),
    week("2026-11-16", "2026-11-22", [
      // A later file: post 1 is older than its period, so the 9-15 Nov count stands.
      { url: `https://www.linkedin.com/posts/asha-k_in-october-i-had-applied-for-an-internship-share-${SHARE}-7CQh`, publishedOn: "2026-11-13", impressions: 120 },
    ]),
  ];
  const got = numbersFromFiles(ours, files);
  assert.equal(got.get(1)?.impressions, 564, "activity link vs share link");
  assert.equal(got.get(2)?.impressions, 459, "no link saved: opening words");
  assert.equal(got.has(3), false, "older than the file's period");
  assert.equal(got.has(4), false, "a post not marked posted never takes numbers");
});

test("the highest count across files wins, and a file post that could be two of ours is left out", () => {
  const ours = [
    post(1, "I said no to an internship offer last week and here is why.", `https://www.linkedin.com/posts/asha-k_i-said-no-share-${SHARE}`, "2026-11-12T05:00:00Z"),
    post(2, "We moved our fest stall next to the food queue and it worked.", null, "2026-11-12T06:00:00Z"),
    post(3, "We moved our fest stall next to the food queue and it worked again.", null, "2026-11-13T06:00:00Z"),
  ];
  const files = [
    week("2026-11-08", "2026-11-14", [{ url: `https://www.linkedin.com/posts/asha-k_i-said-no-share-${SHARE}-x`, publishedOn: "2026-11-12", impressions: 300 }]),
    week("2026-11-10", "2026-11-16", [
      { url: `https://www.linkedin.com/posts/asha-k_i-said-no-share-${SHARE}-x`, publishedOn: "2026-11-12", impressions: 1063 },
      { url: `https://www.linkedin.com/posts/asha-k_we-moved-our-fest-stall-next-to-the-food-share-${SHARE + (5_000_000n << 22n)}`, publishedOn: "2026-11-12", impressions: 50 },
    ]),
  ];
  const got = numbersFromFiles(ours, files);
  assert.equal(got.get(1)?.impressions, 1063);
  assert.equal(got.get(1)?.periodEnd, "2026-11-16");
  assert.equal(got.has(2) || got.has(3), false, "same opening on two posts: not guessed");
});

// The fellow page (26 Nov 2026): a fellow who uploads every week shouldn't be asked to type numbers their files have.
import { fileWeekOf, postsWithFileNumbers } from "./fellowship-files.ts";

test("a fellow's page shows the numbers their files have, unless what's saved is higher", () => {
  const row = (id, body, extra = {}) => ({ id, body, post_url: null, posted_at: new Date("2026-11-13T09:00:00Z"), status: "posted", impressions: null, metrics_at: null, analytics: null, ...extra });
  const saved = [
    row(1, "Six hackathons and six losses in two months taught me this."),
    row(2, "Forty people stopped at our stall in one hour, here is why.", { impressions: 900, metrics_at: "2026-11-14T10:00:00Z" }),
    row(3, "We moved our fest stall next to the food queue and it worked well.", { impressions: 40, metrics_at: "2026-11-14T10:00:00Z" }),
    row(4, "Not posted yet, so no numbers come in for it at all.", { status: "ready", posted_at: null }),
  ];
  const file = fileWeekOf({
    uploaded_at: new Date("2026-11-15T12:00:00Z"), period_start: "2026-11-09", period_end: "2026-11-15",
    posts: [
      { url: `https://www.linkedin.com/posts/asha-k_six-hackathons-and-six-losses-in-two-months-share-${SHARE}-Iy_S`, publishedOn: "2026-11-13", impressions: 459 },
      { url: `https://www.linkedin.com/posts/asha-k_forty-people-stopped-at-our-stall-in-one-share-${SHARE + (9_000_000n << 22n)}`, publishedOn: "2026-11-13", impressions: 300 },
      { url: `https://www.linkedin.com/posts/asha-k_we-moved-our-fest-stall-next-to-the-food-share-${SHARE + (18_000_000n << 22n)}`, publishedOn: "2026-11-13", impressions: 512 },
      { url: `https://www.linkedin.com/posts/asha-k_not-posted-yet-so-no-numbers-share-${SHARE + (27_000_000n << 22n)}`, publishedOn: "2026-11-13", impressions: 999 },
      "not a post", null,
    ],
  });
  assert.equal(file.uploadedAt, "2026-11-15T12:00:00.000Z");
  assert.equal(file.posts.length, 6);
  const [a, b, c, d] = postsWithFileNumbers(saved, [file]);
  assert.equal(a.impressions, 459, "no numbers saved: the file's");
  assert.equal(a.metrics_at, "2026-11-15T12:00:00.000Z", "so the page shows them (it needs a time)");
  assert.equal(a.analytics.metrics.impressions, 459, "and says they came from the LinkedIn file");
  assert.equal(b, saved[1], "typed 900 beats the file's 300: left as it was");
  assert.equal(c.impressions, 512, "typed 40, file 512: the higher wins, as the admin counts it");
  assert.equal(d, saved[3], "a post not marked posted never takes numbers");
  assert.deepEqual(postsWithFileNumbers(saved, []), saved, "no uploads: nothing changes");
});

test("ids made seconds apart, and an opening line changed after posting: still the same post", () => {
  // The saved link's activity id was made 12 s after the file's ugcPost id, and the file's link words are the first
  // line before it was edited, so only the id window can match them (as with Varad's post of 11 Nov 2026).
  const UGC = SHARE + (777_000_000n << 22n);
  const ACT = UGC + (12_000n << 22n) + 4321n;
  const ours = [post(1, "A map is only useful once you know where you stand.", `https://www.linkedin.com/feed/update/urn:li:activity:${ACT}`, "2026-11-11T13:04:00Z")];
  const files = [week("2026-11-07", "2026-11-13", [
    { url: `https://www.linkedin.com/posts/asha-k_how-many-applications-have-you-sent-ugcPost-${UGC}-Zisy`, publishedOn: "2026-11-11", impressions: 175 },
  ])];
  assert.equal(numbersFromFiles(ours, files).get(1)?.impressions, 175);
});

// Dec 2026 (audit): a post can go up with the fellow's own line on top, or without its "In partnership with Studojo"
// first line. The link's words then start with those, so the opening is matched against all three. Made-up people.
import { openingWords, sameOpeningWords } from "./fellowship-files.ts";

test("opening words: the text, the fellow's own line then the text, or the text without the partnership line", () => {
  const body = "In partnership with Studojo\nI sent forty cold emails in one week and heard back from six of them.";
  const own = "Honestly did not expect this";
  const plain = `https://www.linkedin.com/posts/meera-t_in-partnership-with-studojo-i-sent-forty-share-${SHARE}-a1`;
  const withLine = `https://www.linkedin.com/posts/meera-t_honestly-did-not-expect-this-in-partnership-share-${SHARE}-a1`;
  const noPartner = `https://www.linkedin.com/posts/meera-t_i-sent-forty-cold-emails-in-one-week-share-${SHARE}-a1`;
  assert.equal(sameOpening(body, plain), true, "as written");
  assert.equal(sameOpening(body, withLine), false, "their line on top isn't in the text alone");
  assert.equal(sameOpening(body, withLine, own), true, "their own line, then the text");
  assert.equal(sameOpening(body, noPartner), true, "the partnership line left out");
  assert.equal(sameOpening("  \n" + body, noPartner), true, "blank space before the partnership line");
  assert.equal(sameOpening(body, `https://www.linkedin.com/posts/meera-t_i-sent-thirty-cold-emails-share-${SHARE}`), false, "other words still don't match");
  assert.equal(openingWords("Plain text with no partnership line at all", "  ").length, 1, "a blank own line adds nothing");
  assert.equal(openingWords(body, own).length, 3);
  assert.equal(sameOpeningWords(null, openingWords(body)), false);

  // As the page loads posts: own_line comes with each row.
  const row = { id: 1, body, own_line: own, post_url: null, posted_at: new Date("2026-11-13T09:00:00Z"), status: "posted", impressions: null, metrics_at: null, analytics: null };
  const file = { uploadedAt: "2026-11-15T12:00:00.000Z", periodStart: "2026-11-09", periodEnd: "2026-11-15", posts: [{ url: withLine, publishedOn: "2026-11-13", impressions: 321 }] };
  assert.equal(postsWithFileNumbers([row], [file])[0].impressions, 321, "found by the fellow's own line");
  assert.equal(postsWithFileNumbers([{ ...row, own_line: null }], [file])[0].impressions, null, "not without it");
  assert.equal(numbersFromFiles([post(1, body, null, "2026-11-13T09:00:00Z")], [{ ...file, posts: [{ url: noPartner, publishedOn: "2026-11-13", impressions: 77 }] }]).get(1)?.impressions, 77);
});

test("forty files of a hundred posts against two hundred of ours: each post's words are worked out once", () => {
  // Before Dec 2026 the words were split again for every pair: about 3 seconds for this, on every page load.
  const ours = Array.from({ length: 200 }, (_, i) => post(i + 1, `Post number ${i} about a day at college and what it taught me. ${"More words here. ".repeat(20)}`, null, "2026-11-13T05:00:00Z"));
  const files = Array.from({ length: 40 }, (_, w) => week("2026-11-09", "2026-11-15", Array.from({ length: 100 }, (_, j) => ({
    url: `https://www.linkedin.com/posts/asha-k_words-that-match-none-of-ours-${j}-share-${SHARE + BigInt(w * 1000 + j) * (90_000n << 22n)}-x`, publishedOn: "2026-11-13", impressions: 10,
  }))));
  const t0 = performance.now();
  assert.equal(numbersFromFiles(ours, files).size, 0);
  assert.ok(performance.now() - t0 < 1000, `matched in ${Math.round(performance.now() - t0)} ms`);
});
