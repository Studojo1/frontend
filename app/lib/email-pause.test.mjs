// EMAIL-PAUSE (29 Oct 2026): the owner ordered every email this app sends by
// itself switched off, user and internal team mail alike. The helper must hold
// by default, and each held sender must ask it before sending. That includes
// the internship application notification: it goes to the team inbox
// (INTERNSHIP_APPLICATIONS_NOTIFY_EMAIL), so it is internal team mail.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { emailsPaused } from "./email-pause.server.ts";

const saved = process.env.EMAILS_PAUSED;
try {
  delete process.env.EMAILS_PAUSED;
  assert.equal(emailsPaused(), true, "unset must hold (paused by default)");
  for (const v of ["", "1", "true", "false", "no", "00"]) {
    process.env.EMAILS_PAUSED = v;
    assert.equal(emailsPaused(), true, `EMAILS_PAUSED=${JSON.stringify(v)} must hold`);
  }
  process.env.EMAILS_PAUSED = "0";
  assert.equal(emailsPaused(), false, "only EMAILS_PAUSED=0 lifts the pause");
} finally {
  if (saved === undefined) delete process.env.EMAILS_PAUSED;
  else process.env.EMAILS_PAUSED = saved;
}

/** The source of one function: from its signature to the next top-level function. */
function body(file, signature) {
  const src = readFileSync(new URL(file, import.meta.url), "utf8");
  const start = src.indexOf(signature);
  assert.ok(start >= 0, `${file}: ${signature} not found`);
  const next = src.slice(start + signature.length).search(/\n(export )?(async )?function /);
  return next < 0 ? src.slice(start) : src.slice(start, start + signature.length + next);
}

const HELD = [
  ["./gmail-direct.server.ts", "export async function sendDirectGmail("],
  ["./notifications.server.ts", "export async function sendLinkedInConnectEmail("],
  ["./notifications.server.ts", "export async function sendInternshipApplicationNotification("],
  ["./mcp/errors.server.ts", "async function alertOnce("],
];
for (const [file, sig] of HELD) {
  const fn = body(file, sig);
  const gate = fn.indexOf("if (emailsPaused())");
  assert.ok(gate > 0, `${file}: ${sig} must check emailsPaused()`);
  for (const send of ["sendMail(", "fetch("]) {
    const at = fn.indexOf(send);
    if (at >= 0) assert.ok(gate < at, `${file}: the pause check must come before ${send}`);
  }
}

// RESET-ON (14 Dec 2026, the owner: "yes do it"): the password reset email is the one exception. Its sender
// (password-reset.ts) does not ask emailsPaused(), so it sends with EMAILS_PAUSED unset, but it can only ask
// the emailer for the forgot-password email, which the emailer itself lets through its own pause. Every sender above
// stays held, and the list of held senders may only grow.
assert.equal(HELD.length, 4, "the held senders are unchanged");
const resetSrc = readFileSync(new URL("./password-reset.ts", import.meta.url), "utf8").replace(/^\s*\/\/.*$/gm, "");
assert.doesNotMatch(resetSrc, /emailsPaused|EMAILS_PAUSED/, "the reset sender is not held by the pause");
const { sendResetEmail } = await import("./password-reset.ts");
const sent = [];
const deps = {
  emailerUrl: "http://emailer-service:8087",
  googleOnly: () => false,
  dropOwnToken: async () => {},
  recentResets: async () => 0,
  recordReset: async () => {},
  fetch: async (url, init) => {
    sent.push([String(url), init.body]);
    return new Response("{}", { status: 200 });
  },
};
const realLog = console.info;
console.info = () => {};
try {
  delete process.env.EMAILS_PAUSED;
  assert.equal(emailsPaused(), true, "everything else is still paused");
  assert.equal(await sendResetEmail({ id: "u1", email: "student@example.com" }, "t1", deps), "sent");
  assert.deepEqual(sent, [["http://emailer-service:8087/v1/email/forgot-password", JSON.stringify({ email: "student@example.com" })]]);
} finally {
  console.info = realLog;
  if (saved === undefined) delete process.env.EMAILS_PAUSED;
  else process.env.EMAILS_PAUSED = saved;
}

console.log("email-pause: ok");
