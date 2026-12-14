// RESET-ON (14 Dec 2026, the owner: "yes do it"): password reset emails are back on, and only those. Every other email
// this app could send (welcome, verification, marketing, team mail) stays held: app/lib/events.ts drops student
// templates and events, app/lib/email-pause.server.ts holds the rest.
//
// The path is the one reset used before the 2 Nov relaunch paused it, minus the browser's call to api.studojo.com:
//   1. /forgot-password asks better-auth (POST /api/auth/request-password-reset, rate limited per IP below). better-auth
//      answers the same whether or not the email has an account, and calls sendResetPassword only for a real one.
//   2. sendResetPassword asks the emailer service, inside the cluster (EMAILER_SERVICE_URL), for its forgot-password
//      email, as the old page did through the control plane. The emailer makes a one-hour token in better-auth's own
//      verification table and sends its "forgot-password" template from its support sender, with the link
//      EMAIL_FRONTEND_URL/reset-password?token=... (https://studojo.com on production, https://studojo.pro on staging).
//      A Google-only account gets the template's "Create your password" wording. The emailer's own pause
//      (EMAILS_PAUSED) lets this one template through.
//   3. /reset-password posts the token and the new password to better-auth (POST /api/auth/reset-password). It sets
//      the password, adds a password sign-in to a Google-only account, deletes the token and signs every device out.
//
// better-auth's own token from step 1 is never mailed, so it is deleted at once: one live link per request, and three emails per account per 24 hours. The emailer
// is not awaited, so the answer takes the same time whether or not the account exists. Tested end to end against an
// in-memory better-auth in app/lib/password-reset.test.mjs.

/** How long a reset link works (the emailer's tokens are one hour too). */
export const RESET_TOKEN_SECONDS = 60 * 60;

/**
 * Reset emails one account can get in 24 hours (owner, 15 Dec 2026: "you only have 2 or 3 attempts at max").
 * Counted across pods from marker rows in better-auth's verification table (identifier "reset-sent:<user>:<id>",
 * expiring after the window). The reset links themselves cannot be counted for this: better-auth deletes every
 * expired verification row on each lookup, so a link is gone an hour after it was made.
 */
export const RESET_EMAILS_PER_DAY = 3;
export const RESET_COUNT_WINDOW_SECONDS = 24 * 60 * 60;

/** better-auth's rate limit on POST /api/auth/request-password-reset, per client IP: 5 asks, then 15 minutes' wait. */
export const RESET_REQUEST_LIMIT = { window: 15 * 60, max: 5 };

export type ResetResult = "sent" | "held" | "off" | "failed";

export type ResetDeps = {
  /** The emailer's base URL inside the cluster (EMAILER_SERVICE_URL). */
  emailerUrl: string | undefined;
  /** GOOGLE_ONLY: no passwords, so no reset emails either. */
  googleOnly: () => boolean;
  /** Deletes better-auth's own (never mailed) token. */
  dropOwnToken: (token: string) => Promise<void>;
  /** Reset emails this user was sent in the last 24 hours (RESET_COUNT_WINDOW_SECONDS). */
  recentResets: (userId: string) => Promise<number>;
  /** Records one sent reset email, so recentResets sees it for the next 24 hours. */
  recordReset: (userId: string) => Promise<void>;
  fetch?: typeof fetch;
  /** Tests: called with the outcome once the background work ends. */
  onResult?: (result: ResetResult) => void;
};

/** One reset email for a real account, through the emailer. Never throws; logs the user id, never the address. */
export async function sendResetEmail(user: { id: string; email: string }, token: string, deps: ResetDeps): Promise<ResetResult> {
  try {
    await deps.dropOwnToken(token);
  } catch (err) {
    console.error(`[reset] could not delete better-auth's own token for ${user.id}:`, err);
  }
  if (deps.googleOnly()) return "off";
  let recent = 0;
  try {
    recent = await deps.recentResets(user.id);
  } catch (err) {
    // Fail open: the student needs the email, and the per-IP limit still holds.
    console.error(`[reset] could not count recent links for ${user.id}:`, err);
  }
  if (recent >= RESET_EMAILS_PER_DAY) {
    console.warn(`[reset] held for ${user.id}: ${recent} reset emails in the last 24 hours`);
    return "held";
  }
  const base = (deps.emailerUrl ?? "").trim().replace(/\/+$/, "");
  if (!base) {
    console.error("[reset] EMAILER_SERVICE_URL is not set: no reset email sent");
    return "failed";
  }
  try {
    const res = await (deps.fetch ?? fetch)(`${base}/v1/email/forgot-password`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: user.email }),
      signal: AbortSignal.timeout(20_000),
    });
    if (!res.ok) {
      const body = await res.text().catch(() => "");
      console.error(`[reset] the emailer answered HTTP ${res.status} for ${user.id}: ${body.slice(0, 200)}`);
      return "failed";
    }
    console.info(`[reset] reset email asked of the emailer for ${user.id}`);
    try {
      await deps.recordReset(user.id);
    } catch (err) {
      // Fail open: the email is out; at worst this one is not counted.
      console.error(`[reset] could not record the send for ${user.id}:`, err);
    }
    return "sent";
  } catch (err) {
    console.error(`[reset] the emailer could not be reached for ${user.id}:`, err);
    return "failed";
  }
}

/** The emailAndPassword options that turn reset on (app/lib/auth.ts spreads them in). */
export function passwordResetOptions(deps: ResetDeps) {
  return {
    resetPasswordTokenExpiresIn: RESET_TOKEN_SECONDS,
    revokeSessionsOnPasswordReset: true,
    sendResetPassword: async ({ user, token }: { user: { id: string; email: string }; token: string }) => {
      // Not awaited: the answer must not take longer for a real account than for an unknown one.
      void sendResetEmail(user, token, deps).then((result) => deps.onResult?.(result));
    },
  };
}
