import { useState, type FormEvent } from "react";
import { Link } from "react-router";
import { Footer, Header } from "~/components";
import { Kicker, TileIcon } from "~/components/site-b2c/ui";
import {
  B2B_CITIES, B2B_HIRES, B2B_LEVELS, B2B_NEXT, B2B_ROLES, B2B_SIZES, checkB2bHiring, type B2bHiringInput,
} from "~/lib/b2b-hiring";
import type { Route } from "./+types/b2b.hiring";

// B2B HIRING LIST (15 Dec 2026, the owner): the waitlist for companies that want to hire from Studojo. Required fields
// only; checks in app/lib/b2b-hiring.ts (the API runs the same ones). Wears the site's look: html[data-sv2="hiring"],
// site-pages.css.

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Hire from Studojo | Studojo" },
    {
      name: "description",
      content: "Join the hiring list. Stu gets to know job seekers through a conversation, not a resume. We email you when someone fits your roles.",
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
  name, options, value, multi, onChange, disabled,
}: {
  name: string;
  options: readonly string[];
  value: string | string[];
  multi?: boolean;
  onChange: (next: string | string[]) => void;
  disabled?: boolean;
}) {
  return (
    <div className="svb-chips">
      {options.map((opt) => {
        const on = multi ? (value as string[]).includes(opt) : value === opt;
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
                const list = value as string[];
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
  const [trap, setTrap] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<{ field?: string; text: string } | null>(null);
  const [done, setDone] = useState(false);
  const set = <K extends keyof Form>(k: K, v: Form[K]) => {
    setForm((f) => ({ ...f, [k]: v }));
    if (error?.field === k) setError(null);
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

  return (
    <>
      <Header />
      <main className="sv-page svb">
        <div className="sv-in">
          <header className="sv-pagehead">
            <Kicker>for companies</Kicker>
            <h1 className="sv-h1">Hire people Stu already knows</h1>
            <p className="sv-lead">
              Stu, our AI career agent, gets to know job seekers through a conversation, not a resume. Join the hiring
              list and we will bring you people who fit your roles. We only reach out when someone fits.
            </p>
          </header>

          <div className="svb-grid">
            {done ? (
              <section className="sv-card svb-form svb-done" aria-live="polite">
                <TileIcon name="spark" />
                <h2 className="sv-h3">You're on the list</h2>
                <p className="sv-body">
                  Thanks, {form.name.split(" ")[0]}. We will email <strong>{form.workEmail}</strong> when Stu has
                  someone who fits your {form.roles.slice(0, 3).join(", ").toLowerCase()} roles.
                </p>
                <Link to="/" className="sv-btn svb-submit">
                  Back to Studojo
                </Link>
              </section>
            ) : (
              <section className="sv-card svb-form" aria-labelledby="svb-form-h">
                <h2 id="svb-form-h" className="sv-h3">
                  Join the hiring list
                </h2>
                <p className="svb-sub">Takes about a minute.</p>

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
                      <label htmlFor="b2b-title-in">Job title</label>
                      <input
                        id="b2b-title-in"
                        type="text"
                        autoComplete="organization-title"
                        placeholder="Founder, Head of Engineering..."
                        value={form.title}
                        onChange={(e) => set("title", e.target.value)}
                        disabled={loading}
                      />
                      {err("title")}
                    </div>
                  </div>

                  <div className="svb-two">
                    <div id="b2b-workEmail">
                      <label htmlFor="b2b-email-in">Work email</label>
                      <input
                        id="b2b-email-in"
                        type="email"
                        autoComplete="email"
                        placeholder="you@company.com"
                        value={form.workEmail}
                        onChange={(e) => set("workEmail", e.target.value)}
                        disabled={loading}
                      />
                      {err("workEmail")}
                    </div>
                    <div id="b2b-website">
                      <label htmlFor="b2b-site-in">Company website</label>
                      <input
                        id="b2b-site-in"
                        type="text"
                        inputMode="url"
                        autoComplete="url"
                        placeholder="company.com"
                        value={form.website}
                        onChange={(e) => set("website", e.target.value)}
                        disabled={loading}
                      />
                      {err("website")}
                    </div>
                  </div>

                  <fieldset id="b2b-companySize">
                    <legend>Company size</legend>
                    <Chips name="companySize" options={B2B_SIZES} value={form.companySize} onChange={(v) => set("companySize", v as string)} disabled={loading} />
                    {err("companySize")}
                  </fieldset>

                  <fieldset id="b2b-roles">
                    <legend>
                      Roles you hire for <span className="svb-hint">pick all that apply</span>
                    </legend>
                    <Chips name="roles" multi options={B2B_ROLES} value={form.roles} onChange={(v) => set("roles", v as string[])} disabled={loading} />
                    {err("roles")}
                  </fieldset>

                  <fieldset id="b2b-levels">
                    <legend>
                      Level <span className="svb-hint">pick all that apply</span>
                    </legend>
                    <Chips name="levels" multi options={B2B_LEVELS} value={form.levels} onChange={(v) => set("levels", v as string[])} disabled={loading} />
                    {err("levels")}
                  </fieldset>

                  <fieldset id="b2b-hiresPerYear">
                    <legend>Hires a year at these levels</legend>
                    <Chips name="hiresPerYear" options={B2B_HIRES} value={form.hiresPerYear} onChange={(v) => set("hiresPerYear", v as string)} disabled={loading} />
                    {err("hiresPerYear")}
                  </fieldset>

                  <fieldset id="b2b-locations">
                    <legend>
                      Where <span className="svb-hint">pick all that apply</span>
                    </legend>
                    <Chips name="locations" multi options={B2B_CITIES} value={form.locations} onChange={(v) => set("locations", v as string[])} disabled={loading} />
                    <input
                      className="svb-other"
                      type="text"
                      aria-label="Other cities"
                      placeholder="Other cities (optional)"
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
                    <legend>When do you hire next?</legend>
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
                      <span>Email me when Stu has a candidate who fits.</span>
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
                How it works
              </h2>
              <div className="sv-card svb-step">
                <TileIcon name="doc" />
                <div>
                  <p className="svb-step-t">Tell us who you hire</p>
                  <p className="svb-step-d">Roles, levels and cities. One minute, this form.</p>
                </div>
              </div>
              <div className="sv-card svb-step">
                <TileIcon name="search" />
                <div>
                  <p className="svb-step-t">Stu looks for people who fit</p>
                  <p className="svb-step-d">From the job seekers Stu has spoken to: what they want, what they have done, when they can start.</p>
                </div>
              </div>
              <div className="sv-card svb-step">
                <TileIcon name="mail" />
                <div>
                  <p className="svb-step-t">We email you when someone fits</p>
                  <p className="svb-step-d">Only real matches, never a stack of resumes. Free to join.</p>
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
