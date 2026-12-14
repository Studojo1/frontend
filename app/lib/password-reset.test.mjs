// RESET-ON (14 Dec 2026, the owner: "yes do it"): password reset, end to end against a real better-auth (the installed
// version, in memory) with the options app/lib/auth.ts uses (app/lib/password-reset.ts). The emailer is a fake
// that does what the real one does on POST /v1/email/forgot-password: a one-hour token in better-auth's verification
// table, then the email. Checks: the same answer for a known and an unknown email, one live link per ask, the per-IP
// limit and the per-account cap, one-hour and single-use tokens, every session signed out on reset, and a Google-only
// account getting a password it can sign in with.
import assert from "node:assert/strict";
import { betterAuth } from "better-auth";
import { memoryAdapter } from "better-auth/adapters/memory";
import {
  RESET_COUNT_WINDOW_SECONDS,
  RESET_EMAILS_PER_DAY,
  RESET_REQUEST_LIMIT,
  RESET_TOKEN_SECONDS,
  passwordResetOptions,
  sendResetEmail,
} from "./password-reset.ts";

assert.equal(RESET_TOKEN_SECONDS, 3600, "links work for one hour");
assert.deepEqual(RESET_REQUEST_LIMIT, { window: 900, max: 5 });
assert.equal(RESET_EMAILS_PER_DAY, 3);
assert.equal(RESET_COUNT_WINDOW_SECONDS, 86400);

const BASE = "http://localhost:3000";
const EMAILER = "http://emailer-service:8087";
const db = { user: [], session: [], account: [], verification: [], rateLimit: [] };
let googleOnly = false;
let emailerStatus = 200;
const emailerCalls = [];
const results = [];
let waiters = [];
let ctx; // better-auth's context, for the fake emailer and the checks

const fakeFetch = async (url, init) => {
  emailerCalls.push({ url: String(url), body: JSON.parse(init.body) });
  if (emailerStatus !== 200) return new Response("{}", { status: emailerStatus });
  // What the real emailer does (emailer-service internal/auth/tokens.go): a token in better-auth's table, one hour.
  const user = await ctx.internalAdapter.findUserByEmail(JSON.parse(init.body).email);
  if (user) {
    const token = `emailer-${emailerCalls.length}-${Math.random().toString(36).slice(2)}`;
    await ctx.internalAdapter.createVerificationValue({
      identifier: `reset-password:${token}`,
      value: user.user.id,
      expiresAt: new Date(Date.now() + 3600 * 1000),
    });
    emailerCalls.at(-1).token = token;
  }
  return new Response(JSON.stringify({ message: "If an account exists, a password reset link has been sent" }), { status: 200 });
};

const deps = {
  emailerUrl: `${EMAILER}/`,
  googleOnly: () => googleOnly,
  fetch: fakeFetch,
  dropOwnToken: async (token) => {
    db.verification = db.verification.filter((v) => v.identifier !== `reset-password:${token}`);
  },
  // Mirrors app/lib/auth.ts: marker rows in the verification table, counted over the 24 hour window.
  recentResets: async (userId) =>
    db.verification.filter(
      (v) => v.value === userId && v.identifier.startsWith("reset-sent:") && new Date(v.createdAt).getTime() > Date.now() - RESET_COUNT_WINDOW_SECONDS * 1000,
    ).length,
  recordReset: async (userId) => {
    db.verification.push({
      id: `m-${Math.random().toString(36).slice(2)}`,
      identifier: `reset-sent:${userId}:${Math.random().toString(36).slice(2)}`,
      value: userId,
      expiresAt: new Date(Date.now() + (RESET_COUNT_WINDOW_SECONDS + 60) * 1000),
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  },
  onResult: (r) => {
    results.push(r);
    const w = waiters;
    waiters = [];
    for (const f of w) f();
  },
};

const auth = betterAuth({
  baseURL: BASE,
  secret: "test-secret-test-secret-test-secret-42",
  database: memoryAdapter(db),
  emailAndPassword: { enabled: true, minPasswordLength: 6, requireEmailVerification: false, ...passwordResetOptions(deps) },
  rateLimit: { enabled: true, customRules: { "/request-password-reset": RESET_REQUEST_LIMIT } },
  logger: { disabled: true },
});
ctx = await auth.$context;

let ipN = 0;
const freshIp = () => `203.0.113.${++ipN}`;
const post = (path, body, ip = freshIp(), headers = {}) =>
  auth.handler(
    new Request(`${BASE}/api/auth${path}`, {
      method: "POST",
      headers: { "content-type": "application/json", "x-forwarded-for": ip, ...headers },
      body: JSON.stringify(body),
    }),
  );
/** Ask for a reset and wait for the background send (if one starts). */
async function ask(email, ip) {
  const before = results.length;
  const res = await post("/request-password-reset", { email }, ip);
  const body = await res.json();
  if (res.status === 200 && (await ctx.internalAdapter.findUserByEmail(email.toLowerCase()))) {
    if (results.length === before) await new Promise((r) => waiters.push(r));
  }
  return { status: res.status, body };
}
const signIn = (email, password) => post("/sign-in/email", { email, password });

// ── 1. A password account and a Google-only one.
const pw = await auth.api.signUpEmail({ body: { email: "pw@example.com", password: "old-pass-1", name: "Pw" } });
const google = await ctx.internalAdapter.createUser({ email: "g@example.com", name: "G", emailVerified: true });
await ctx.internalAdapter.createAccount({ userId: google.id, providerId: "google", accountId: "google-sub-1" });
assert.equal((await signIn("g@example.com", "anything-1")).status, 401, "a Google-only account has no password yet");

// ── 2. No enumeration: the same status and body for an unknown and a known email; no send for the unknown one.
const unknown = await ask("nobody@example.com");
const known = await ask("pw@example.com");
assert.equal(unknown.status, 200);
assert.deepEqual(unknown.body, known.body, "the same answer whether or not the account exists");
assert.equal(emailerCalls.length, 1, "only the real account asks the emailer");
assert.deepEqual(emailerCalls[0], { url: `${EMAILER}/v1/email/forgot-password`, body: { email: "pw@example.com" }, token: emailerCalls[0].token });
assert.equal(results.at(-1), "sent");
// One live link: better-auth's own (never mailed) token is gone, the emailer's is there.
const live = (userId) => db.verification.filter((v) => v.value === userId && v.identifier.startsWith("reset-password:"));
assert.deepEqual(live(pw.user.id).map((v) => v.identifier), [`reset-password:${emailerCalls[0].token}`]);
// Case and spaces in the typed address still find the account (the page trims; better-auth lowercases).
await ask("PW@Example.com");
assert.equal(emailerCalls.length, 2);
assert.equal(emailerCalls[1].body.email, "pw@example.com", "the emailer gets the stored address");

// ── 3. The reset: a session before it, the new password after, every session gone, the token single use.
const oldSession = await signIn("pw@example.com", "old-pass-1");
assert.equal(oldSession.status, 200);
assert.ok((await ctx.internalAdapter.listSessions(pw.user.id)).length >= 2, "signed in (sign-up and sign-in sessions)");
const reset = await post("/reset-password", { token: emailerCalls[1].token, newPassword: "new-pass-22" });
assert.equal(reset.status, 200, await reset.clone().text());
assert.equal((await ctx.internalAdapter.listSessions(pw.user.id)).length, 0, "every device is signed out");
assert.equal((await signIn("pw@example.com", "old-pass-1")).status, 401, "the old password is dead");
assert.equal((await signIn("pw@example.com", "new-pass-22")).status, 200, "the new one works");
const again = await post("/reset-password", { token: emailerCalls[1].token, newPassword: "other-pass-3" });
assert.equal(again.status, 400, "a used link does not work twice");
assert.equal((await again.json()).code, "INVALID_TOKEN");
// The other link from the same hour still works until it expires (the emailer does not revoke older links).
assert.equal(live(pw.user.id).length, 1);

// ── 4. Expiry: a link older than an hour is refused.
await ctx.internalAdapter.createVerificationValue({ identifier: "reset-password:stale", value: pw.user.id, expiresAt: new Date(Date.now() - 1000) });
const stale = await post("/reset-password", { token: "stale", newPassword: "late-pass-4" });
assert.equal(stale.status, 400);
assert.equal((await stale.json()).code, "INVALID_TOKEN");

// ── 5. A Google-only account: the email goes out, the reset adds a password sign-in, Google stays.
await ask("g@example.com");
const gToken = emailerCalls.at(-1).token;
assert.ok(gToken);
assert.equal((await post("/reset-password", { token: gToken, newPassword: "first-pass-5" })).status, 200);
const gAccounts = await ctx.internalAdapter.findAccounts(google.id);
assert.deepEqual(gAccounts.map((a) => a.providerId).sort(), ["credential", "google"]);
assert.equal((await signIn("g@example.com", "first-pass-5")).status, 200, "the Google account can now sign in with a password");

// ── 6. The per-account cap: three reset emails in 24 hours, then held (no emailer call), the answer unchanged.
const capUser = await auth.api.signUpEmail({ body: { email: "cap@example.com", password: "cap-pass-1", name: "Cap" } });
for (let i = 0; i < RESET_EMAILS_PER_DAY; i++) assert.equal((await ask("cap@example.com")).status, 200);
const callsBefore = emailerCalls.length;
const held = await ask("cap@example.com");
assert.equal(held.status, 200);
assert.deepEqual(held.body, unknown.body);
assert.equal(emailerCalls.length, callsBefore, "the fourth ask in 24 hours sends nothing");
assert.equal(results.at(-1), "held");
assert.equal(live(capUser.user.id).length, RESET_EMAILS_PER_DAY);

// The count outlives the links: better-auth sweeps expired links on any lookup, but the markers stay for the day.
db.verification = db.verification.filter((v) => !v.identifier.startsWith("reset-password:"));
assert.equal((await ask("cap@example.com")).status, 200);
assert.equal(emailerCalls.length, callsBefore, "still held after the links are swept away");
assert.equal(results.at(-1), "held");
// After 24 hours the markers are old and the account can ask again.
for (const v of db.verification) if (v.identifier.startsWith("reset-sent:")) v.createdAt = new Date(Date.now() - (RESET_COUNT_WINDOW_SECONDS + 5) * 1000);
assert.equal((await ask("cap@example.com")).status, 200);
assert.equal(emailerCalls.length, callsBefore + 1, "a day later it sends again");
assert.equal(results.at(-1), "sent");

// ── 7. The per-IP limit: five asks from one address, then 429 (unknown emails, so nothing is sent).
const ip = "198.51.100.9";
for (let i = 0; i < RESET_REQUEST_LIMIT.max; i++) assert.equal((await post("/request-password-reset", { email: `x${i}@example.com` }, ip)).status, 200);
assert.equal((await post("/request-password-reset", { email: "x9@example.com" }, ip)).status, 429, "the sixth ask from one IP waits");
assert.equal((await post("/request-password-reset", { email: "x9@example.com" }, "198.51.100.10")).status, 200, "another IP is not held");

// ── 8. Failures never change the answer: the emailer down, GOOGLE_ONLY on, no emailer URL.
emailerStatus = 500;
const down = await ask("pw@example.com");
assert.deepEqual(down.body, unknown.body);
assert.equal(results.at(-1), "failed");
emailerStatus = 200;
googleOnly = true;
const n = emailerCalls.length;
await ask("pw@example.com");
assert.equal(results.at(-1), "off");
assert.equal(emailerCalls.length, n, "GOOGLE_ONLY: no reset email");
googleOnly = false;
const noUrl = await sendResetEmail({ id: "u", email: "pw@example.com" }, "t", { ...deps, emailerUrl: "" });
assert.equal(noUrl, "failed");
assert.equal(emailerCalls.length, n);

console.log("password-reset: same answer for every email, one live link, 5 per IP per 15 min, 3 per account per 24 hours, one-hour single-use links, sessions revoked, Google-only gets a password");
