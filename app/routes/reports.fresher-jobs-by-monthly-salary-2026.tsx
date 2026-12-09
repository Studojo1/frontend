import { StuCta } from "~/components/site-b2c/StuCta";
import { DataReport, dataReportMeta, type DataReportContent } from "~/components/reports/DataReport";

// SEO-W2 (9 Dec 2026): a data report from the Studojo Jobs Index (India listings posted 16 November to 4 December 2026).
// The numbers come from the index pull of 5 Dec; the words passed the bulk content gate (no invented numbers, no retired claims).
const R: DataReportContent = {
  "slug": "fresher-jobs-by-monthly-salary-2026",
  "title": "Jobs With 25000 Salary for Freshers: What Listings Really State, 2026",
  "short": "Fresher Jobs by Monthly Salary 2026",
  "description": "Jobs with 25000 salary for freshers: of 32,274 entry-level jobs that state pay, 20.8% top out at ₹25,000 to ₹30,000 a month and 51.9% at ₹30,000 or more.",
  "keywords": "jobs with 25000 salary for freshers, 20000 salary jobs for freshers, 15000 salary jobs, 30000 salary jobs for freshers",
  "h1": "Jobs With 25000 Salary for Freshers:",
  "h1em": "The Monthly Pay Bands",
  "sub": "Of 32,274 entry-level jobs that state pay, 6,701 (20.8%) state a top of range of ₹25,000 to ₹30,000 a month, and 16,740 (51.9%) state ₹30,000 or more. That is the top of the range before deductions, not what most hires take home.",
  "published": "2026-12-09",
  "scope": "India · entry-level jobs that state pay",
  "findings": [
    "**Jobs with 25000 salary for freshers are common on paper**: 6,701 listings (20.8%) in the Studojo Jobs Index, posted between 16 November and 4 December 2026, state a top of range of ₹25,000 to ₹30,000 a month, out of 32,274 entry-level jobs that state pay.",
    "**Half of the listings state ₹30,000 a month or more at the top**: 16,740 jobs, or 51.9%. The median top of range is ₹3.6 lakh a year, which is ₹30,000 a month before deductions.",
    "**The lower bands are smaller.** 4,039 jobs (12.5%) top out at ₹20,000 to ₹25,000, 3,044 (9.4%) at ₹15,000 to ₹20,000 and 1,750 (5.4%) under ₹15,000.",
    "**The role decides the band.** 96.2% of academic counsellor jobs and 94.6% of international voice process jobs state a top of ₹25,000 a month or more. For warehouse jobs it is 9.6%, and 49.1% of them top out under ₹20,000.",
    "**The move that works is to pick a role whose band fits your number, then email the person who runs that team.** Stu asks the pay you want on your first call, finds jobs that fit and who is hiring, and writes the email."
  ],
  "stats": [
    {
      "num": "32,274",
      "label": "Entry-level jobs that state pay, 16 Nov to 4 Dec 2026",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "₹3.6 lakh",
      "label": "Median stated pay a year, from the 32,274 jobs that state it (100.0%)",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "18.8%",
      "label": "Of listings with a full description ask for calling or telecalling",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    }
  ],
  "sections": [
    {
      "title": "How many fresher jobs offer a 25000 salary a month?",
      "sub": "Entry-level jobs by the top of their stated monthly pay.",
      "paras": [
        "Jobs with 25000 salary for freshers make up about a fifth of the listings that state pay. In the Studojo Jobs Index, 32,274 entry-level jobs posted between 16 November and 4 December 2026 state a yearly salary in rupees. Of those, 6,701 (20.8%) state a top of range between ₹25,000 and ₹30,000 a month.",
        "The biggest band is above that: 16,740 jobs (51.9%) state ₹30,000 a month or more at the top. Below it, 4,039 jobs (12.5%) sit at ₹20,000 to ₹25,000, 3,044 (9.4%) at ₹15,000 to ₹20,000 and 1,750 (5.4%) under ₹15,000. So about seven in ten of these listings state a top of ₹25,000 or more.",
        "Now the caveat, and it is a big one. These are tops of ranges. A listing that says ₹2 lakh to ₹3.6 lakh a year lands in the ₹30,000 band, though many hires will start near the bottom. The monthly figure is the yearly top divided by 12, before PF, tax and other deductions. Also, internships are left out, and most jobs state no pay at all."
      ],
      "table": {
        "head": [
          "Top of the stated pay, per month",
          "Jobs",
          "Share"
        ],
        "rows": [
          [
            "Under ₹15,000",
            "1,750",
            "5.4%"
          ],
          [
            "₹15,000 to ₹20,000",
            "3,044",
            "9.4%"
          ],
          [
            "₹20,000 to ₹25,000",
            "4,039",
            "12.5%"
          ],
          [
            "₹25,000 to ₹30,000",
            "6,701",
            "20.8%"
          ],
          [
            "₹30,000 or more",
            "16,740",
            "51.9%"
          ]
        ],
        "note": "32,274 entry-level jobs that state a yearly salary in rupees; monthly = yearly top of range divided by 12, before deductions. The top of a range is what a listing says it can pay, not what most hires get."
      },
      "callout": "**Lead:** A listing's top figure is what it says it can pay, not what most hires get. Read every band as a ceiling."
    },
    {
      "title": "Which roles have 30000 salary jobs for freshers, and which pay under 20000?",
      "sub": "Share of each role group above ₹25,000 and below ₹20,000.",
      "paras": [
        "The role group is the best guide to the band. Academic counsellor leads: 96.2% of its 677 jobs state a top of ₹25,000 a month or more. International voice process is next at 94.6%, then relationship manager at 92.2%, business development at 86.0% and chat process at 84.7%. Customer service, the biggest group with 4,222 jobs, is at 81.2%, and field sales at 79.9%.",
        "The middle is HR and calling. 70.4% of recruiter jobs and 69.6% of HR jobs reach ₹25,000 at the top, and about 18% of each top out under ₹20,000. For telecaller, 59.3% reach ₹25,000 and 22.1% stay under ₹20,000. Hotel and hospitality is split: 50.9% reach ₹25,000 and 29.4% stay under ₹20,000.",
        "The lower bands are office support and floor work. Only 45.0% of accountant jobs and 39.8% of admin executive jobs state a top of ₹25,000 or more, and 38.4% of admin jobs top out under ₹20,000. Warehouse is the lowest in the table: 9.6% reach ₹25,000, and 49.1% state a top under ₹20,000."
      ],
      "table": {
        "head": [
          "Role group",
          "Jobs that state pay",
          "Top of range ₹25,000 a month or more",
          "Top of range under ₹20,000 a month"
        ],
        "rows": [
          [
            "customer service",
            "4,222",
            "81.2%",
            "9.3%"
          ],
          [
            "field sales",
            "2,275",
            "79.9%",
            "9.0%"
          ],
          [
            "telecaller",
            "1,987",
            "59.3%",
            "22.1%"
          ],
          [
            "HR",
            "1,318",
            "69.6%",
            "18.0%"
          ],
          [
            "relationship manager",
            "1,213",
            "92.2%",
            "2.8%"
          ],
          [
            "international voice process",
            "1,064",
            "94.6%",
            "2.9%"
          ],
          [
            "business development",
            "853",
            "86.0%",
            "3.6%"
          ],
          [
            "recruiter and talent acquisition",
            "830",
            "70.4%",
            "18.2%"
          ],
          [
            "chat process",
            "769",
            "84.7%",
            "5.7%"
          ],
          [
            "academic counsellor",
            "677",
            "96.2%",
            "1.3%"
          ],
          [
            "admin executive",
            "643",
            "39.8%",
            "38.4%"
          ],
          [
            "hotel and hospitality",
            "574",
            "50.9%",
            "29.4%"
          ],
          [
            "warehouse",
            "564",
            "9.6%",
            "49.1%"
          ],
          [
            "accountant",
            "551",
            "45.0%",
            "27.6%"
          ]
        ],
        "note": "Role groups with 30 or more jobs that state pay. Monthly = yearly top of range divided by 12."
      }
    },
    {
      "title": "What does the yearly salary in a listing mean per month?",
      "sub": "Divide the top of the range by 12, then expect less.",
      "paras": [
        "Most listings state pay per year, so this chart shows yearly bands. The largest is ₹3 to 5 lakh with 14,763 jobs (45.7%). Next come ₹5 to 8 lakh with 6,727 (20.8%) and ₹2 to 3 lakh with 6,177 (19.1%). Under ₹2 lakh has 2,656 (8.2%). The median is ₹3.6 lakh, and the middle half runs from ₹2.8 lakh to ₹5 lakh.",
        "To turn a listing into a monthly number, divide by 12. ₹3.6 lakh a year is ₹30,000 a month. But that is the stated figure before deductions. What reaches your bank account is lower once PF and other deductions come out, and how much lower depends on how the employer structures the pay.",
        "Three questions clear this up in any interview. What is the fixed monthly pay? What part is incentive or variable? What is the in-hand amount after deductions? A job that states ₹30,000 with half of it tied to targets is a different job from one that pays ₹25,000 fixed. Ask before you accept."
      ],
      "chart": {
        "id": "rfjbms219Pay",
        "kind": "bar",
        "label": "Stated salary, top of range, per year (32,274 jobs that state pay in rupees)",
        "labels": [
          "under ₹2 lakh",
          "₹2 to 3 lakh",
          "₹3 to 5 lakh",
          "₹5 to 8 lakh",
          "₹8 to 12 lakh",
          "₹12 to 20 lakh",
          "₹20 lakh or more"
        ],
        "values": [
          2656,
          6177,
          14763,
          6727,
          1285,
          337,
          329
        ],
        "unit": "listings"
      }
    },
    {
      "title": "What comes with these salaries: incentives, PF and shifts?",
      "sub": "What the descriptions of pay-stating jobs mention.",
      "paras": [
        "Listings that state pay also say more about the terms. Of the 31,535 with a full description, 41.1% mention freshers. Targets are mentioned in 22.4% and incentives in 21.5%. When a listing mentions incentives, the top of its range often counts them, which is one reason the ₹30,000 band looks so large.",
        "Night, rotational, US or UK shifts are mentioned in 13.7% of these descriptions. That lines up with the role table: international voice process and chat process sit near the top of the pay bands, and they are shift work. Higher stated pay at entry level often comes with odd hours or targets.",
        "PF, ESI or health insurance is mentioned in 12.6% of descriptions. That is a mention, not proof the others lack it, but ask. 12th pass is mentioned in 10.9% and 10th pass in 6.6%, so many of these jobs do not need a degree. Work from office is mentioned in 13.1% and work from home in only 2.8%."
      ],
      "chart": {
        "id": "rfjbms219Terms",
        "kind": "hbar",
        "label": "What the listings say about the job: share that mention each term (31,535 listings with a full description)",
        "labels": [
          "freshers",
          "targets",
          "incentives",
          "night, rotational, US or UK shifts",
          "work from office",
          "PF, ESI or health insurance",
          "immediate joining",
          "a walk-in",
          "a two-wheeler or driving licence",
          "a certificate"
        ],
        "values": [
          41.1,
          22.4,
          21.5,
          13.7,
          13.1,
          12.6,
          11.0,
          4.8,
          4.6,
          3.2
        ],
        "unit": "%"
      }
    },
    {
      "title": "How do you get a 25000 salary job as a fresher?",
      "sub": "Pick the role by band, then write to the team's manager.",
      "paras": [
        "Start from the number you need and pick the role, not the other way round. If you need ₹25,000 or more, the role groups where most listings reach it are academic counsellor, international voice process, relationship manager, business development, chat process, customer service and field sales. If you are aiming at admin, accounts or warehouse work, plan for less: most listings in those groups state a top under ₹25,000.",
        "The chart shows what these listings ask for. Communication skills are mentioned in 57.7%, English in 25.7%, calling or telecalling in 18.8%, Hindi in 11.2% and Excel in 10.3%. The better-paid entry roles are speaking roles. A clear, short spoken introduction in English is worth more here than another certificate.",
        "Then email the person who decides. For voice and chat process, the team leader or operations manager. For academic counsellor, the admissions or sales head. For relationship manager and field sales, the branch or area sales manager. Send three lines: who you are and the role you saw, one proof (a recorded mock call, a sales result from a college event, an Excel sheet), and a request for a short call. Follow up once.",
        "Say your number once you are in the conversation, and ask for the fixed part. Stu does the slow parts for you: on one short call you tell Stu the role, the city and the pay you want, and Stu finds jobs that fit and who is hiring, with a verified work email, and writes a short, personal email from your real work."
      ],
      "chart": {
        "id": "rfjbms219Skills",
        "kind": "hbar",
        "label": "Share of listings that mention each skill (31,535 listings with a full description)",
        "labels": [
          "communication skills",
          "English",
          "calling or telecalling",
          "Hindi",
          "Excel",
          "negotiation",
          "CRM tools (Salesforce, HubSpot or similar)",
          "social media",
          "Tally",
          "GST"
        ],
        "values": [
          57.7,
          25.7,
          18.8,
          11.2,
          10.3,
          7.8,
          7.1,
          3.0,
          1.8,
          1.8
        ],
        "unit": "%"
      }
    }
  ],
  "method": [
    "This report counts **32,274 listings** from the Studojo Jobs Index: active listings for India posted between 16 November and 4 December 2026, tagged entry-level or internship, as of our pull on 5 December 2026. Only entry-level jobs that state a yearly salary in rupees are counted (internships are left out); monthly figures are the top of the range divided by 12.",
    "Pay: 32,274 of 32,274 entry-level listings (100.0%) state a salary in rupees. We use the top of each stated range, per year for jobs and per month for internships, and leave out listings that state no pay or pay in another currency.",
    "Skills and terms are counted on the 31,535 listings (97.7%) whose description has at least 200 characters, by keyword match, so one listing can count for several skills (cloud and AI mentions that come from one large employer's standard company description are not counted). The listings come from job boards (Naukri, Shine) and company career pages; the same opening posted in two places can appear twice, and listings that closed before 5 December are not counted.",
    "The sources the index reads change from month to month, so compare shares between editions, not counts. Studojo builds this index for Stu, its AI career agent, to match people to jobs and find who is hiring. The report describes listings, not hires, and 19 days of data is not a trend."
  ],
  "faq": [
    {
      "q": "Which jobs give 25000 salary for freshers?",
      "a": "Customer service, field sales, relationship manager, international voice process, business development, chat process and academic counsellor roles most often state it. In each of these groups, about 80% or more of jobs that state pay show a top of range of ₹25,000 a month or more. That is the top of the range, so ask for the fixed pay."
    },
    {
      "q": "Are there 20000 salary jobs for freshers?",
      "a": "Yes. 4,039 entry-level jobs (12.5% of those that state pay) state a top of range of ₹20,000 to ₹25,000 a month, and 3,044 (9.4%) state ₹15,000 to ₹20,000. Telecaller, HR, recruiter, accountant and admin executive roles often fall in these bands."
    },
    {
      "q": "Which are the 15000 salary jobs?",
      "a": "Warehouse, admin executive, hotel and hospitality and accountant roles most often state pay in this range. 49.1% of warehouse jobs and 38.4% of admin executive jobs state a top of range under ₹20,000 a month. Across all roles, 1,750 jobs (5.4%) top out under ₹15,000."
    },
    {
      "q": "How common are 30000 salary jobs for freshers?",
      "a": "On paper, common: 16,740 of 32,274 entry-level jobs that state pay (51.9%) show a top of range of ₹30,000 a month or more. But this is the highest figure in each listing, often with incentives, and it is before deductions. Fewer hires actually start there."
    },
    {
      "q": "Is the salary in a job listing in-hand or CTC?",
      "a": "Treat it as the yearly figure before deductions unless the listing says in-hand. We take the top of the stated yearly range and divide by 12, so ₹3.6 lakh a year becomes ₹30,000 a month. Your in-hand pay will be lower after PF and other deductions."
    },
    {
      "q": "Which city has the most fresher jobs that state salary?",
      "a": "Mumbai has the most with 3,775, followed by Bengaluru with 3,555, Chennai with 2,705 and Delhi with 2,644. These are listings that state pay in rupees, found on Naukri, Shine and company career sites."
    }
  ],
  "takeaway": {
    "sub": "The stated number is a ceiling. Plan from the role, and ask for the fixed pay.",
    "items": [
      [
        "₹25,000 is common at the top",
        "20.8% of pay-stating jobs top out at ₹25,000 to ₹30,000 a month, and 51.9% at ₹30,000 or more."
      ],
      [
        "Top of range is not the offer",
        "Monthly figures are the yearly top divided by 12, before deductions. Most hires get less."
      ],
      [
        "Role sets the band",
        "96.2% of academic counsellor jobs reach ₹25,000 at the top. Only 9.6% of warehouse jobs do."
      ],
      [
        "Higher pay has strings",
        "Incentives are mentioned in 21.5% of these listings and shifts in 13.7%."
      ],
      [
        "Ask three questions",
        "Fixed monthly pay, variable part, in-hand amount. Then email the team's manager and follow up once."
      ]
    ]
  },
  "related": [
    {
      "slug": "job-title-abbreviations-india-2026",
      "kicker": "Data",
      "title": "Job Title Abbreviations and Full Forms 2026"
    },
    {
      "slug": "most-common-entry-level-jobs-india-2026",
      "kicker": "Data",
      "title": "Most Common Jobs for Freshers 2026"
    },
    {
      "slug": "studojo-jobs-index-december-2026",
      "kicker": "Index",
      "title": "Studojo Jobs Index, December 2026"
    }
  ],
  "dataset": {
    "name": "Studojo Jobs Index, 16 November to 4 December 2026: Fresher Jobs by Monthly Salary 2026",
    "description": "32,274 active entry-level and internship listings for India posted 16 November to 4 December 2026 (entry-level jobs that state pay), with stated pay, locations, skills mentioned and posting days, from the Studojo Jobs Index.",
    "variables": [
      "listings",
      "city",
      "stated salary (INR, top of range)",
      "stated stipend (INR per month)",
      "skills and terms mentioned",
      "posting weekday"
    ]
  }
};

export function meta() {
  return dataReportMeta(R);
}

export default function Report() {
  return (
    <DataReport r={R}>
      <StuCta via="report-fresher-jobs-by-monthly-salary-2026" place="report-end" size="card" title={"Know the monthly pay you want, but not where to find it?"} line={"Tell Stu the role, the city and the pay you want on one short call. Stu finds jobs that fit you and who is hiring, and writes a short, personal email to them from your real work."} />
    </DataReport>
  );
}
