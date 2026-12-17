import { useState, type FormEvent } from "react";
import { Link } from "react-router";
import { Footer, Header } from "~/components";
import { Kicker, TileIcon } from "~/components/site-b2c/ui";
import {
  B2B_CITIES, B2B_HIRES, B2B_LEVELS, B2B_NEXT, B2B_ROLES, B2B_SIZES, checkB2bHiring, emailSite, tidyLocations,
  type B2bHiringInput,
} from "~/lib/b2b-hiring";
import type { Route } from "./+types/b2b.hiring";

// B2B HIRING LIST (15 Dec 2026, the owner): the waitlist for companies that want to hire from Studojo. Required fields
// only; checks in app/lib/b2b-hiring.ts (the API runs the same ones). Wears the site's look: html[data-sv2="hiring"],
// site-pages.css.
// Round 2 (owner, same day): written for HR, with shortcuts (All roles, All levels, Pan-India, the website filled in
// from the work email), and the pitch is pre-screened candidates who are ready to join.

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Hire pre-screened candidates | Studojo" },
    {
      name: "description",
      content:
        "Every candidate has already talked with Stu, our AI career agent. Skills, expected salary, notice period and joining date known up front. Join the hiring list.",
    },
    { tagName: "link", rel: "canonical", href: "https://studojo.com/b2b/hiring" },
  ];
}

type Form = B2bHiringInput;
const EMPTY: Form = {
  name: "", title: "", workEmail: "", website: "", companySize: "", roles: [], levels: [], hiresPerYear: "",
  locations: [], otherCity: "", nextHire: "", consent: false,
};

function Chips({
  name, options, value, multi, allLabel, onChange, disabled,
}: {
  name: string;
  options: readonly string[];
  value: string | string[];
  multi?: boolean;
  /** A first chip that picks every option at once (tap again to clear). */
  allLabel?: string;
  onChange: (next: string | string[]) => void;
  disabled?: boolean;
}) {
  const list = multi ? (value as string[]) : [];
  const allOn = !!allLabel && options.every((o) => list.includes(o));
  return (
    <div className="svb-chips">
      {allLabel && (
        <label className={`svb-chip svb-chip-all${allOn ? " svb-chip-on" : ""}`}>
          <input
            type="checkbox"
            checked={allOn}
            disabled={disabled}
            onChange={() => onChange(allOn ? [] : [...options])}
          />
          <span>{allLabel}</span>
        </label>
      )}
      {options.map((opt) => {
        const on = multi ? list.includes(opt) : value === opt;
        return (
          <label key={opt} className={`svb-chip${on ? " svb-chip-on" : ""}`}>
            <input
              type={multi ? "checkbox" : "radio"}
              name={name}
              value={opt}
              checked={on}
              disabled={disabled}
              onChange={() => {
                if (!multi) return onChange(opt);
                onChange(on ? list.filter((v) => v !== opt) : [...list, opt]);
              }}
            />
            <span>{opt}</span>
          </label>
        );
      })}
    </div>
  );
}

export default function B2bHiring() {
  const [form, setForm] = useState<Form>(EMPTY);
  // The website is filled in from the work email until they type one of their own.
  const [siteTyped, setSiteTyped] = useState(false);
  const [trap, setTrap] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<{ field?: string; text: string } | null>(null);
  const [done, setDone] = useState(false);
  const set = <K extends keyof Form>(k: K, v: Form[K]) => {
    setForm((f) => ({ ...f, [k]: v }));
    if (error?.field === k) setError(null);
  };

  const onEmail = (email: string) => {
    setForm((f) => ({ ...f, workEmail: email, website: siteTyped ? f.website : emailSite(email) }));
    if (error?.field === "workEmail" || (!siteTyped && error?.field === "website")) setError(null);
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const check = checkB2bHiring(form);
    if (!check.ok) {
      setError({ field: check.field, text: check.error });
      document.getElementById(`b2b-${check.field}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/b2b-hiring", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, sj_trap: trap, source: "b2b-hiring" }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError({ field: data?.field, text: data?.error || "Something went wrong. Please try again." });
      } else {
        setDone(true);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    } catch {
      setError({ text: "Could not reach us. Check your connection and try again." });
    } finally {
      setLoading(false);
    }
  };

  const err = (field: keyof Form) =>
    error?.field === field ? <p className="svb-err" role="alert">{error.text}</p> : null;

  const allRoles = B2B_ROLES.every((r) => form.roles.includes(r));
  const rolesLine = allRoles || form.roles.length > 3 ? "open" : form.roles.join(", ");

  return (
    <>
      <Header />
      <main className="sv-page svb">
        <div className="sv-in">
          <header className="sv-pagehead">
            <Kicker>for hr and hiring teams</Kicker>
            <h1 className="sv-h1">Hire pre-screened candidates, ready to join</h1>
            <p className="sv-lead">
              Every candidate we send has already talked with Stu, our AI career agent. Skills, past work, expected
              salary, notice period and joining date are known before you meet them. You skip the screening calls and
              close the hire faster.
            </p>
          </header>

          <div className="svb-grid">
            {done ? (
              <section className="sv-card svb-form svb-done" aria-live="polite">
                <TileIcon name="spark" />
                <h2 className="sv-h3">You're on the hiring list</h2>
                <p className="sv-body">
                  Thanks, {form.name.split(" ")[0]}. We will email <strong>{form.workEmail}</strong> as soon as Stu has
                  pre-screened candidates for your {rolesLine} roles.
                </p>
                <Link to="/" className="sv-btn svb-submit">
                  Back to Studojo
                </Link>
              </section>
            ) : (
              <section className="sv-card svb-form" aria-labelledby="svb-form-h">
                <h2 id="svb-form-h" className="sv-h3">
                  Tell us who you are hiring
                </h2>
                <p className="svb-sub">Takes about a minute. Free to join.</p>

                <form onSubmit={onSubmit} className="svb-fields" noValidate>
                  <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
                    <label htmlFor="sj_trap">Leave this empty</label>
                    <input
                      id="sj_trap"
                      name="sj_trap"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={trap}
                      onChange={(e) => setTrap(e.target.value)}
                    />
                  </div>

                  <div className="svb-two">
                    <div id="b2b-name">
                      <label htmlFor="b2b-name-in">Your name</label>
                      <input
                        id="b2b-name-in"
                        type="text"
                        autoComplete="name"
                        placeholder="Full name"
                        value={form.name}
                        onChange={(e) => set("name", e.target.value)}
                        disabled={loading}
                      />
                      {err("name")}
                    </div>
                    <div id="b2b-title">
                      <label htmlFor="b2b-title-in">Designation</label>
                      <input
                        id="b2b-title-in"
                        type="text"
                        autoComplete="organization-title"
                        placeholder="HR Manager, Founder"
                        value={form.title}
                        onChange={(e) => set("title", e.target.value)}
                        disabled={loading}
                      />
                      {err("title")}
                    </div>
                  </div>

                  <div className="svb-two">
                    <div id="b2b-workEmail">
                      <label htmlFor="b2b-email-in">
                        Email ID<span className="svb-hint">work or personal</span>
                      </label>
                      <input
                        id="b2b-email-in"
                        type="email"
                        autoComplete="email"
                        placeholder="name@company.com"
                        value={form.workEmail}
                        onChange={(e) => onEmail(e.target.value)}
                        disabled={loading}
                      />
                      {err("workEmail")}
                    </div>
                    <div id="b2b-website">
                      <label htmlFor="b2b-site-in">
                        Company website{!siteTyped && form.website ? <span className="svb-hint">filled in for you</span> : null}
                      </label>
                      <input
                        id="b2b-site-in"
                        type="text"
                        inputMode="url"
                        autoComplete="url"
                        placeholder="company.com"
                        value={form.website}
                        onChange={(e) => {
                          setSiteTyped(true);
                          set("website", e.target.value);
                        }}
                        disabled={loading}
                      />
                      {err("website")}
                    </div>
                  </div>

                  <fieldset id="b2b-companySize">
                    <legend>Company size (employees)</legend>
                    <Chips name="companySize" options={B2B_SIZES} value={form.companySize} onChange={(v) => set("companySize", v as string)} disabled={loading} />
                    {err("companySize")}
                  </fieldset>

                  <fieldset id="b2b-roles">
                    <legend>
                      Roles you hire for <span className="svb-hint">pick any</span>
                    </legend>
                    <Chips name="roles" multi allLabel="All roles" options={B2B_ROLES} value={form.roles} onChange={(v) => set("roles", v as string[])} disabled={loading} />
                    {err("roles")}
                  </fieldset>

                  <fieldset id="b2b-levels">
                    <legend>
                      Experience level <span className="svb-hint">pick any</span>
                    </legend>
                    <Chips name="levels" multi allLabel="All levels" options={B2B_LEVELS} value={form.levels} onChange={(v) => set("levels", v as string[])} disabled={loading} />
                    {err("levels")}
                  </fieldset>

                  <fieldset id="b2b-hiresPerYear">
                    <legend>
                      Hires per year <span className="svb-hint">a rough number is fine</span>
                    </legend>
                    <Chips name="hiresPerYear" options={B2B_HIRES} value={form.hiresPerYear} onChange={(v) => set("hiresPerYear", v as string)} disabled={loading} />
                    {err("hiresPerYear")}
                  </fieldset>

                  <fieldset id="b2b-locations">
                    <legend>
                      Job location <span className="svb-hint">pick any</span>
                    </legend>
                    <Chips
                      name="locations"
                      multi
                      options={B2B_CITIES}
                      value={form.locations}
                      onChange={(v) => set("locations", tidyLocations(form.locations, v as string[]))}
                      disabled={loading}
                    />
                    <input
                      className="svb-other"
                      type="text"
                      aria-label="Other cities"
                      placeholder="Another city? Type it here (optional)"
                      value={form.otherCity}
                      onChange={(e) => {
                        set("otherCity", e.target.value);
                        if (error?.field === "locations") setError(null);
                      }}
                      disabled={loading}
                    />
                    {err("locations")}
                  </fieldset>

                  <fieldset id="b2b-nextHire">
                    <legend>When are you hiring?</legend>
                    <Chips name="nextHire" options={B2B_NEXT} value={form.nextHire} onChange={(v) => set("nextHire", v as string)} disabled={loading} />
                    {err("nextHire")}
                  </fieldset>

                  <div id="b2b-consent">
                    <label className="svb-consent">
                      <input
                        type="checkbox"
                        checked={form.consent}
                        onChange={(e) => set("consent", e.target.checked)}
                        disabled={loading}
                      />
                      <span>Email me pre-screened candidates when they match my roles.</span>
                    </label>
                    {err("consent")}
                  </div>

                  {error && !error.field && (
                    <div className="svb-result" role="alert">
                      {error.text}
                    </div>
                  )}

                  <button type="submit" disabled={loading} className="sv-btn svb-submit">
                    {loading ? "Joining..." : "Join the hiring list"}
                  </button>
                </form>
              </section>
            )}

            <aside className="svb-side" aria-labelledby="svb-side-h">
              <h2 id="svb-side-h" className="sv-h3">
                Why hire through Studojo
              </h2>
              <div className="sv-card svb-step">
                <TileIcon name="user" />
                <div>
                  <p className="svb-step-t">Pre-screened by Stu</p>
                  <p className="svb-step-d">
                    Stu has a detailed conversation with every candidate: skills, past work and the role they want. No
                    first-round screening call for you.
                  </p>
                </div>
              </div>
              <div className="sv-card svb-step">
                <TileIcon name="spark" />
                <div>
                  <p className="svb-step-t">Ready to close</p>
                  <p className="svb-step-d">
                    Expected salary, notice period, location and joining date are known up front, so a good interview
                    can turn into an offer the same week.
                  </p>
                </div>
              </div>
              <div className="sv-card svb-step">
                <TileIcon name="mail" />
                <div>
                  <p className="svb-step-t">Only real matches</p>
                  <p className="svb-step-d">
                    We send candidates only when they fit your role, experience level and location. Never a pile of
                    resumes.
                  </p>
                </div>
              </div>
              <div className="sv-card svb-step">
                <TileIcon name="shield" />
                <div>
                  <p className="svb-step-t">Free to join</p>
                  <p className="svb-step-d">No fee to join the list. You pay only when you make a hire.</p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>
      {/* compact: no job seeker "start the call" block on a page for companies */}
      <Footer compact />
    </>
  );
}
