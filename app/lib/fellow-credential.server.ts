import { createHash } from "node:crypto";

// A Growth Fellowship certificate's credential ID, and the public address that checks it (Harsh, 3 Dec 2026: "a
// credential id so that this looks more genuine and a way for people to verify it"). LinkedIn's "Licenses and
// certifications" entry has a Credential ID and a Credential URL; these fill them.
//
// The ID comes from the fellow's private token (never shown, never changed) and the milestone, so it is the same
// every time, needs nothing stored, and nobody can work out another fellow's ID from their own.

// No 0/O or 1/I/L: people read these out and type them.
const ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
const ID_RE = /^SGF-[A-HJKMNP-Z2-9]{4}-[A-HJKMNP-Z2-9]{4}$/;

/** Fellow pages live on app.studojo.com (studojo.com/fellowship-growth/... only redirects there). */
export const CREDENTIAL_BASE = "https://app.studojo.com/fellowship-growth/verify/";

/** "SGF-7K3M-Q9TX": Studojo Growth Fellowship, then 8 characters from the fellow's token and the milestone. */
export function credentialId(token: string, milestoneId: string): string {
  const h = createHash("sha256").update(`studojo-growth-fellowship-certificate:${milestoneId}:${token}`).digest();
  let s = "";
  for (let i = 0; i < 8; i++) s += ALPHABET[h[i] % ALPHABET.length];
  return `SGF-${s.slice(0, 4)}-${s.slice(4)}`;
}

export const credentialUrl = (id: string) => CREDENTIAL_BASE + id;

/** An ID as typed or pasted (any case, stray spaces), or null if it can't be one of ours. */
export function normaliseCredentialId(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const v = raw.trim().toUpperCase();
  return ID_RE.test(v) ? v : null;
}

/** Milestones that are certificates: the same test as the fellow page's own (public/fellowship/fellow.js, isCert). */
export const isCertificate = (m: { id: string; name: string }) => /certificate/i.test(m.name) || m.id === "trial" || m.id === "month";

/** "2026-12-02" as "2 December 2026". */
export function longDate(day: string | null | undefined): string | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(day ?? "");
  if (!m) return null;
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  return `${Number(m[3])} ${months[Number(m[2]) - 1]} ${m[1]}`;
}
