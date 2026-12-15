// B2B HIRING LIST (15 Dec 2026, the owner): studojo.com/b2b/hiring, a waitlist for companies that want to hire from
// Studojo once there are enough job seekers on Stu to fill their roles, or to hear from us sooner when Stu has someone
// who fits. Only the required fields for now (the optional "help Stu match you better" step comes later).
// Pure: the options and the checks, shared by the page (routes/b2b.hiring.tsx) and the API (routes/api.b2b-hiring.tsx),
// unit tested in app/lib/b2b-hiring.test.mjs.

export const B2B_SIZES = ["1-10", "11-50", "51-200", "201-1,000", "1,000+"] as const;
// HR's own words for the teams (owner, 15 Dec, round 2: "very HR-centric, so an HR understands").
export const B2B_ROLES = [
  "Tech / Engineering", "Product", "Design", "Data / Analytics", "Sales / BD", "Marketing", "Operations",
  "Finance / Accounts", "HR / Recruitment", "Customer Support", "Other",
] as const;
// Interns and freshers first: most people on Stu are students and new graduates, so those are the roles we can fill.
export const B2B_LEVELS = ["Interns", "Freshers (0-1 yr)", "1-3 years", "3-5 years", "5+ years"] as const;
export const B2B_HIRES = ["1-5", "6-20", "21-50", "51-200", "200+"] as const;
// "Pan-India" is one answer (any city), not a shortcut for the list: it also covers cities not shown. The page
// clears the single cities when it is picked and drops it when a single city is picked.
export const B2B_PAN_INDIA = "Pan-India";
export const B2B_REMOTE = "Remote / WFH";
export const B2B_CITIES = [
  B2B_PAN_INDIA, B2B_REMOTE, "Bengaluru", "Mumbai", "Delhi NCR", "Hyderabad", "Pune", "Chennai", "Kolkata", "Ahmedabad",
] as const;
export const B2B_NEXT = ["Hiring now", "In the next 3 months", "In 3-6 months", "Not right now"] as const;

// Personal mailboxes: the list is for companies, so a company address is required (it is also what makes the count
// mean something).
const FREE_MAIL = new Set([
  "gmail.com", "googlemail.com", "yahoo.com", "yahoo.co.in", "yahoo.in", "ymail.com", "rocketmail.com",
  "outlook.com", "outlook.in", "hotmail.com", "hotmail.co.in", "live.com", "live.in", "msn.com",
  "icloud.com", "me.com", "mac.com", "aol.com", "rediffmail.com", "rediff.com", "proton.me", "protonmail.com",
  "pm.me", "zohomail.in", "zohomail.com", "gmx.com", "gmx.net", "mail.com", "yandex.com", "yandex.ru", "tutanota.com",
]);

export type B2bHiringInput = {
  name: string;
  title: string;
  workEmail: string;
  website: string;
  companySize: string;
  roles: string[];
  levels: string[];
  hiresPerYear: string;
  locations: string[];
  otherCity: string;
  nextHire: string;
  consent: boolean;
};

export type B2bHiringCheck = { ok: true; value: B2bHiringInput } | { ok: false; field: keyof B2bHiringInput; error: string };

export function isFreeMail(email: string): boolean {
  const domain = (email.split("@")[1] || "").trim().toLowerCase();
  return FREE_MAIL.has(domain);
}

/** The company domain of a work email ("" for a personal mailbox), to fill in the website for them. */
export function emailSite(email: string): string {
  const e = email.trim().toLowerCase();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e) || isFreeMail(e)) return "";
  return siteHost(e.split("@")[1]);
}

/** Pan-India and single cities exclude each other; Remote / WFH goes with either. `next` is the list after a tap. */
export function tidyLocations(prev: string[], next: string[]): string[] {
  const added = next.find((c) => !prev.includes(c));
  if (added === B2B_PAN_INDIA) return next.filter((c) => c === B2B_PAN_INDIA || c === B2B_REMOTE);
  if (added && added !== B2B_REMOTE) return next.filter((c) => c !== B2B_PAN_INDIA);
  return next;
}

/** "acme.com", "www.acme.com/careers", "https://acme.in" -> "acme.com" style bare host, or "" when it is not a site. */
export function siteHost(raw: string): string {
  const s = raw.trim();
  if (!s || /\s/.test(s)) return "";
  try {
    const u = new URL(/^[a-z][a-z0-9+.-]*:\/\//i.test(s) ? s : `https://${s}`);
    if (u.protocol !== "https:" && u.protocol !== "http:") return "";
    const host = u.hostname.toLowerCase().replace(/^www\./, "").replace(/\.$/, "");
    return /^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(host) && /[a-z]/.test(host.split(".").pop() || "") ? host : "";
  } catch {
    return "";
  }
}

const str = (v: unknown, max: number) => String(v ?? "").trim().replace(/\s+/g, " ").slice(0, max);
const pick = (v: unknown, allowed: readonly string[]) => {
  const s = String(v ?? "");
  return allowed.includes(s) ? s : "";
};
const pickMany = (v: unknown, allowed: readonly string[]) =>
  Array.isArray(v) ? allowed.filter((a) => v.includes(a)) : [];

/** Checks one submission; the first problem, in form order, is returned with the field it belongs to. */
export function checkB2bHiring(body: unknown): B2bHiringCheck {
  const b = (body ?? {}) as Record<string, unknown>;
  const value: B2bHiringInput = {
    name: str(b.name, 120),
    title: str(b.title, 120),
    workEmail: str(b.workEmail, 200).toLowerCase(),
    website: siteHost(str(b.website, 300)),
    companySize: pick(b.companySize, B2B_SIZES),
    roles: pickMany(b.roles, B2B_ROLES),
    levels: pickMany(b.levels, B2B_LEVELS),
    hiresPerYear: pick(b.hiresPerYear, B2B_HIRES),
    locations: pickMany(b.locations, B2B_CITIES),
    otherCity: str(b.otherCity, 120),
    nextHire: pick(b.nextHire, B2B_NEXT),
    consent: b.consent === true,
  };
  if (!value.name) return { ok: false, field: "name", error: "Please add your name." };
  if (!value.title) return { ok: false, field: "title", error: "Please add your designation." };
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value.workEmail))
    return { ok: false, field: "workEmail", error: "That email address does not look right." };
  if (isFreeMail(value.workEmail))
    return { ok: false, field: "workEmail", error: "Please use your official company email ID, not Gmail or Yahoo." };
  if (!value.website) return { ok: false, field: "website", error: "Please add your company website, like acme.com." };
  if (!value.companySize) return { ok: false, field: "companySize", error: "Please pick your company size." };
  if (!value.roles.length) return { ok: false, field: "roles", error: "Pick the roles you hire for, or All roles." };
  if (!value.levels.length) return { ok: false, field: "levels", error: "Pick the experience level, or All levels." };
  if (!value.hiresPerYear) return { ok: false, field: "hiresPerYear", error: "Please pick roughly how many people you hire a year." };
  if (!value.locations.length && !value.otherCity)
    return { ok: false, field: "locations", error: "Pick a job location, or Pan-India." };
  if (!value.nextHire) return { ok: false, field: "nextHire", error: "Please pick when you are hiring." };
  if (!value.consent) return { ok: false, field: "consent", error: "Please tick the box so we can email you candidates." };
  return { ok: true, value };
}
