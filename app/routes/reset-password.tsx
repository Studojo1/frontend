import { useState, useEffect } from "react";
import { Link, redirect, useSearchParams, useNavigate } from "react-router";
import { Footer, Header } from "~/components";
import { useSiteB2c } from "~/components/site-b2c/host";
import { AuthTop } from "~/components/site-b2c/auth-top";
import { PasswordInput } from "~/components/password-input";
import { authClient } from "~/lib/auth-client";
import { googleOnlyEnabled } from "~/lib/google-only";
import { toast } from "sonner";
import type { Route } from "./+types/reset-password";

// RESET-ON (14 Dec 2026, the owner: "yes do it"): the form is back. The link in the reset email
// (studojo.com/reset-password?token=..., app/lib/password-reset.ts) lands here, and the new password goes to
// better-auth (POST /api/auth/reset-password): it sets the password, adds a password sign-in to a Google-only
// account, deletes the token and signs every device out. With GOOGLE_ONLY on: straight to sign-in.

const BTN_PRIMARY =
  "rounded-2xl border-2 border-neutral-900 bg-purple-500 px-6 py-3 font-['Satoshi'] text-base font-medium leading-6 text-white shadow-[4px_4px_0px_0px_rgba(25,26,35,1)] transition-transform hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(25,26,35,1)] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none disabled:opacity-60 disabled:pointer-events-none";

const EXPIRED = "This link has expired or was already used. Ask for a new one below.";

/** What a failed reset says, from better-auth's error. Pure. */
function resetErrorText(status: number | undefined, code: string | undefined, message: string | undefined): string {
  if (status === 429) return "Too many tries in a row. Wait a minute, then try again.";
  if (code === "INVALID_TOKEN") return EXPIRED;
  if (code === "PASSWORD_TOO_SHORT") return "Password must be at least 8 characters long.";
  if (code === "PASSWORD_TOO_LONG") return "That password is too long. Please choose a shorter one.";
  return message || "Could not reset your password. Please try again.";
}

export function loader() {
  if (googleOnlyEnabled()) throw redirect("/auth?mode=signin");
  return null;
}

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Reset Password | Studojo" },
    { name: "description", content: "Reset your Studojo account password." },
    { name: "robots", content: "noindex" },
  ];
}

export default function ResetPassword() {
  // SITE-V2 (27 Oct 2026): on B2C hosts (studojo.pro, site-b2c/host.tsx) the page wears the site's calm white-card
  // look, visual only: the root gets "sv2-auth", the card and a few boxes a data-b2c mark (site-b2c/site-pages.css,
  // html[data-sv2="auth"]), Stu's head and a kicker top the card, the buttons gain .sv-btn and the compact site
  // footer follows. Fields, handlers, links and text are the same on both hosts (app/lib/auth-b2c.test.mjs).
  const b2c = useSiteB2c();
  const b2cMark = (part: string) => (b2c ? { "data-b2c": part } : {});
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const token = searchParams.get("token");

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (searchParams.get("error") === "INVALID_TOKEN") setError(EXPIRED);
    else if (!token) setError("Invalid or missing reset token. Please request a new password reset link.");
  }, [token, searchParams]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (!token) {
      setError("Invalid or missing reset token.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords don't match.");
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }

    setSubmitting(true);

    try {
      const { error: err } = await authClient.resetPassword({ newPassword: password, token });
      if (err) {
        const errorMessage = resetErrorText(err.status, err.code, err.message);
        setError(errorMessage);
        toast.error(errorMessage);
        return;
      }
      setSuccess(true);
      toast.success("Your new password is set. You can sign in now.");
      setTimeout(() => {
        navigate("/auth?mode=signin");
      }, 2000);
    } catch {
      const errorMessage = resetErrorText(undefined, undefined, undefined);
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className={b2c ? "sv2-auth" : "min-h-screen bg-white"}>
        <Header />
        <div className="mx-auto max-w-md px-4 py-16">
          <div {...b2cMark("shell")} className="rounded-2xl border-2 border-neutral-900 bg-green-50 p-8 shadow-[4px_4px_0px_0px_rgba(25,26,35,1)]">
            {b2c && <AuthTop kicker="your studojo account" size={56} />}
            <h1 className="mb-4 font-['Clash_Display'] text-2xl font-medium text-neutral-900">
              Your New Password Is Set
            </h1>
            <p role="status" className="mb-6 font-['Satoshi'] text-base text-neutral-700">
              Sign in with your email and your new password. If you signed up with Google, Continue with Google still works too. For your safety, we signed you out on your other devices.
            </p>
            <Link
              to="/auth?mode=signin"
              className={(b2c ? "sv-btn sv-btn-wide " : "") + BTN_PRIMARY + " block text-center"}
            >
              Go to Sign In
            </Link>
          </div>
        </div>
        {b2c && <Footer compact />}
      </div>
    );
  }

  return (
    <div className={b2c ? "sv2-auth" : "min-h-screen bg-white"}>
      <Header />
      <div className="mx-auto max-w-md px-4 py-16">
        <div {...b2cMark("shell")} className="rounded-2xl border-2 border-neutral-900 bg-white p-8 shadow-[4px_4px_0px_0px_rgba(25,26,35,1)]">
          {b2c && <AuthTop kicker="your studojo account" size={56} />}
          <h1 className="mb-2 font-['Clash_Display'] text-2xl font-medium text-neutral-900">
            Reset Your Password
          </h1>
          <p className="mb-6 font-['Satoshi'] text-base text-neutral-700">
            Enter your new password below.
          </p>

          {error && (
            <div {...b2cMark("error")} className="mb-4 rounded-xl border-2 border-red-500 bg-red-50 p-3">
              <p role="alert" className="font-['Satoshi'] text-sm text-red-700">{error}</p>
            </div>
          )}

          {!token && (
            <div {...b2cMark("warn")} className="mb-4 rounded-xl border-2 border-yellow-500 bg-yellow-50 p-3">
              <p className="font-['Satoshi'] text-sm text-yellow-700">
                No reset token found. Please use the link from your email or request a new one.
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <PasswordInput
              id="password"
              name="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 8 characters"
              required
              autoComplete="new-password"
              disabled={submitting || !token}
              minLength={8}
              showStrength={true}
              label="New Password"
            />

            <PasswordInput
              id="confirmPassword"
              name="confirmPassword"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Re-enter your password"
              required
              autoComplete="new-password"
              disabled={submitting || !token}
              minLength={8}
              label="Confirm Password"
            />

            <button
              type="submit"
              disabled={submitting || !token || !password || !confirmPassword}
              className={(b2c ? "sv-btn sv-btn-wide " : "") + BTN_PRIMARY + " w-full"}
            >
              {submitting ? "Resetting..." : "Reset Password"}
            </button>
          </form>

          <div {...b2cMark("switch")} className="mt-6 text-center">
            <Link
              to="/forgot-password"
              className="font-['Satoshi'] text-sm text-purple-600 hover:underline"
            >
              Request a new reset link
            </Link>
          </div>
        </div>
      </div>
      {b2c && <Footer compact />}
    </div>
  );
}
