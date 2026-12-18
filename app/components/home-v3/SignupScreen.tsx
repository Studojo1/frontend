import { Check } from "./icons";
import { StuArt } from "./StuArt";
import { COMPANIES, Company } from "./Proof";

// SIGNUP-V2 (18 Dec 2026, the owner: "I think you can do a little bit more on this sign up page. To ensure people sign
// up. To just incentivize slightly"): with Stu's voice off (agent.ts JOIN_VOICE), the takeover opens on this, the card
// beside it (Takeover.tsx). What a visitor gets for signing up, in the homepage's own checked words and numbers:
//   the free part   HowItWorks/Faq "Talking to Stu is free, and so are your top matches every day."
//   the two numbers Proof.tsx's stats (27 Oct 2026 reads, kept in its comment): 7,700+ boards and career sites read
//                   every day, 8,300+ companies with a named hiring manager
//   the companies   Proof.tsx's own strip, under its own label, the first six
// Nothing here asks for a resume or names a price; the call and the phone step come after sign-up.

/** The six companies the sign-up strip shows, from the homepage's list (Proof.tsx COMPANIES). */
export const SIGNUP_COMPANIES = ["Google", "McKinsey", "Amazon", "Razorpay", "Microsoft", "Swiggy"] as const;

export function SignupPitch() {
  return (
    <div className="hv-su-pitch" data-su-pitch>
      <div className="hv-su-lead">
        <StuArt />
        <div className="hv-su-words">
          <p className="hv-kicker" id="call-kicker">
            Stu, your career agent
          </p>
          <h2 className="hv-su-h">Sign up, and I&apos;ll start finding the jobs that fit you.</h2>
        </div>
      </div>
      <ul className="hv-su-gets" aria-label="What you get">
        <li>
          <Check sw={3} />
          <span>
            Your top job matches are <b>free</b>, every day.
          </span>
        </li>
        <li>
          <Check sw={3} />
          <span>
            Stu checks <b>7,700+</b> job boards and company career sites every day.
          </span>
        </li>
        <li>
          <Check sw={3} />
          <span>
            Stu has found hiring managers at <b>8,300+</b> companies.
          </span>
        </li>
      </ul>
    </div>
  );
}

export function SignupLogos() {
  const shown = COMPANIES.filter(([name]) => (SIGNUP_COMPANIES as readonly string[]).includes(name));
  return (
    <div className="hv-su-logos" data-su-logos>
      <p>Stu finds the people hiring at companies like</p>
      <ul>
        {shown.map(([name, domain]) => (
          <Company key={domain} name={name} domain={domain} />
        ))}
      </ul>
    </div>
  );
}
