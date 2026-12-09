import { StuCta } from "~/components/site-b2c/StuCta";
import { DataReport, dataReportMeta, type DataReportContent } from "~/components/reports/DataReport";

// SEO-W2 (9 Dec 2026): a data report from the Studojo Jobs Index (India listings posted 16 November to 4 December 2026).
// The numbers come from the index pull of 5 Dec; the words passed the bulk content gate (no invented numbers, no retired claims).
const R: DataReportContent = {
  "slug": "most-common-entry-level-jobs-india-2026",
  "title": "Most Common Jobs for Freshers in India: Ranked From 123,310 Listings",
  "short": "Most Common Jobs for Freshers 2026",
  "description": "The most common jobs for freshers in India, ranked from 123,310 entry-level listings: customer service leads with 10,048, then HR and relationship manager.",
  "keywords": "most common jobs for freshers, most in demand jobs for freshers 2026, top entry level jobs in india, jobs with most vacancies for freshers",
  "h1": "Most Common Jobs for Freshers in India:",
  "h1em": "The Ranking, With Pay",
  "sub": "Customer service is the most common job for freshers in the listings we track, with 10,048 of 123,310 listings. HR is second with 6,785 and relationship manager third with 6,555. Only 30.5% of entry-level jobs state pay, with a median top of range of ₹3.6 lakh a year.",
  "published": "2026-12-09",
  "scope": "India · all entry-level jobs and internships",
  "findings": [
    "**The most common jobs for freshers are customer service roles**: 10,048 listings, or 8.1% of the 123,310 entry-level and internship listings in the Studojo Jobs Index posted between 16 November and 4 December 2026.",
    "**HR, relationship manager and business development come next**, with 6,785, 6,555 and 5,848 listings. Field sales (4,654), insurance (4,279) and telecaller (3,592) follow. Most of the top groups involve talking to customers or selling.",
    "**No single group dominates.** The top group holds only 8.1% of listings, and 43,772 different employers posted in this window. The ten biggest account for just 10.5% of listings.",
    "**Pay is stated in under a third of jobs.** 32,274 of 105,735 entry-level jobs (30.5%) state pay in rupees. Among them, academic counsellor titles show the highest median top of range at ₹5 lakh a year, and warehouse titles the lowest at ₹2.4 lakh.",
    "**The move that works is to pick one group and email the person who runs that team**, not to apply to all of them. Stu finds jobs that fit you and who is hiring, and writes a short, personal email to them from your real work."
  ],
  "stats": [
    {
      "num": "123,310",
      "label": "All entry-level jobs and internships, 16 Nov to 4 Dec 2026",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "₹3.6 lakh",
      "label": "Median stated pay a year, from the 32,274 jobs that state it (30.5%)",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "14.9%",
      "label": "Of listings with a full description ask for Excel",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    }
  ],
  "sections": [
    {
      "title": "What are the most common jobs for freshers in India?",
      "sub": "Role groups ranked by number of listings.",
      "paras": [
        "The most common jobs for freshers in the listings we track are customer service roles, with 10,048 listings. That is 8.1% of all 123,310 listings in the Studojo Jobs Index posted between 16 November and 4 December 2026. HR is second with 6,785 (5.5%), relationship manager third with 6,555 (5.3%) and business development fourth with 5,848 (4.7%).",
        "Here is what the top groups are in plain words. Customer service means answering customers by phone, chat or email. HR at entry level is mostly hiring support and paperwork. A relationship manager sells and services bank, insurance or loan products. Business development means finding and calling leads. Field sales (4,654 listings) is the same job done on the road, and telecaller (3,592) is the same job done on the phone.",
        "Two cautions. Role groups are matched on the job title, so a title can count in more than one group, and many plain titles such as associate or trainee match none. Also, listings are not hires: a group with many listings has many openings posted, which also means many applicants. Of all listings, 105,735 are entry-level jobs and 17,575 (14.3%) are internships."
      ],
      "chart": {
        "id": "rmcelji1Mix",
        "kind": "doughnut",
        "label": "Full-time entry-level jobs vs internships (Studojo Jobs Index, 16 Nov to 4 Dec 2026, n=123,310)",
        "labels": [
          "Entry-level jobs",
          "Internships"
        ],
        "values": [
          105735,
          17575
        ],
        "unit": "listings"
      },
      "table": {
        "head": [
          "Role group",
          "Listings",
          "Share"
        ],
        "rows": [
          [
            "customer service",
            "10,048",
            "8.1%"
          ],
          [
            "HR",
            "6,785",
            "5.5%"
          ],
          [
            "relationship manager",
            "6,555",
            "5.3%"
          ],
          [
            "business development",
            "5,848",
            "4.7%"
          ],
          [
            "field sales",
            "4,654",
            "3.8%"
          ],
          [
            "insurance",
            "4,279",
            "3.5%"
          ],
          [
            "telecaller",
            "3,592",
            "2.9%"
          ],
          [
            "hotel and hospitality",
            "3,431",
            "2.8%"
          ],
          [
            "marketing (general)",
            "3,174",
            "2.6%"
          ],
          [
            "recruiter and talent acquisition",
            "2,956",
            "2.4%"
          ],
          [
            "international voice process",
            "2,097",
            "1.7%"
          ],
          [
            "accountant",
            "2,044",
            "1.7%"
          ]
        ],
        "note": "Role groups are matched on the job title; a title can match more than one group, and many titles (associate, executive, trainee) match none."
      },
      "callout": "**Lead:** The top of the ranking is about talking to people: customer service, HR, relationship manager, business development, field sales."
    },
    {
      "title": "What do the top entry level jobs in India pay?",
      "sub": "Stated pay by role group, for the 30.5% of jobs that state it.",
      "paras": [
        "Only 32,274 of 105,735 entry-level jobs state pay in rupees, which is 30.5%. So every pay figure here describes under a third of jobs. Across those, the median top of the stated range is ₹3.6 lakh a year, and the middle half runs from ₹2.8 lakh to ₹5 lakh. The biggest band is ₹3 to 5 lakh, with 14,763 listings (45.7%).",
        "By group, customer service has the most jobs stating pay (4,222), with a median of ₹3.8 lakh a year. Field sales shows ₹3.6 lakh across 2,275 jobs and telecaller ₹3 lakh across 1,987. Relationship manager shows ₹4 lakh, and international voice process and business development both show ₹4.2 lakh. Academic counsellor is the highest in the table at ₹5 lakh, from 677 jobs.",
        "The lower end is office and floor work. Admin executive shows ₹2.5 lakh, accountant ₹2.6 lakh and warehouse ₹2.4 lakh. Keep one thing in mind for all of these: the figure is the top of the range a listing states, not what most hires get. Sales roles often fold incentives into that top number."
      ],
      "chart": {
        "id": "rmcelji1Pay",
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
      },
      "table": {
        "head": [
          "Role group",
          "Jobs stating pay",
          "Median, per year",
          "Middle half"
        ],
        "rows": [
          [
            "customer service",
            "4,222",
            "3.8 lakh",
            "3 lakh to 4.8 lakh"
          ],
          [
            "field sales",
            "2,275",
            "3.6 lakh",
            "3 lakh to 4.9 lakh"
          ],
          [
            "telecaller",
            "1,987",
            "3 lakh",
            "2.4 lakh to 3.8 lakh"
          ],
          [
            "HR",
            "1,318",
            "3.5 lakh",
            "2.5 lakh to 4 lakh"
          ],
          [
            "relationship manager",
            "1,213",
            "4 lakh",
            "3.5 lakh to 5 lakh"
          ],
          [
            "international voice process",
            "1,064",
            "4.2 lakh",
            "3.6 lakh to 5 lakh"
          ],
          [
            "business development",
            "853",
            "4.2 lakh",
            "3.2 lakh to 5 lakh"
          ],
          [
            "recruiter and talent acquisition",
            "830",
            "3.5 lakh",
            "2.5 lakh to 4 lakh"
          ],
          [
            "chat process",
            "769",
            "4 lakh",
            "3 lakh to 4.5 lakh"
          ],
          [
            "academic counsellor",
            "677",
            "5 lakh",
            "4.2 lakh to 5.5 lakh"
          ],
          [
            "admin executive",
            "643",
            "2.5 lakh",
            "1.9 lakh to 3 lakh"
          ],
          [
            "hotel and hospitality",
            "574",
            "3 lakh",
            "2.2 lakh to 3.6 lakh"
          ],
          [
            "warehouse",
            "564",
            "2.4 lakh",
            "2.2 lakh to 2.8 lakh"
          ],
          [
            "accountant",
            "551",
            "2.6 lakh",
            "2.2 lakh to 3.2 lakh"
          ],
          [
            "marketing (general)",
            "482",
            "3.1 lakh",
            "2.5 lakh to 4.3 lakh"
          ],
          [
            "data entry",
            "478",
            "5.5 lakh",
            "3.5 lakh to 8 lakh"
          ]
        ],
        "note": "Top of each stated salary range, annualised, rupees only. Middle half = 25th to 75th percentile."
      }
    },
    {
      "title": "Where are the jobs with most vacancies for freshers?",
      "sub": "Bengaluru and Mumbai lead, but no city holds even an eighth.",
      "paras": [
        "Bengaluru has the most listings, 14,387, or 11.7% of the total. Mumbai is close behind with 13,842 (11.2%). Then come Delhi with 8,702, Chennai with 8,193, Hyderabad with 7,551 and Pune with 7,483. Noida and Gurugram have 6,185 and 6,149. A listing can name more than one city, 6,297 are marked remote and 9,191 name no city.",
        "The second table shows stated pay by city. Bengaluru, Hyderabad and Gurugram show a median top of range of ₹4 lakh a year. Chennai, Pune and Noida show ₹3.8 lakh. Delhi, Kolkata and Ahmedabad show ₹3.6 lakh, and Mumbai ₹3.5 lakh. The gap between cities is small next to the gap between role groups.",
        "What this means for you: the city matters less than the role. If you can only work in one city, the common groups are posted in all of the big ones. Remote work is rare at entry level in these listings, at 5.1%. So choose the role first, then look for it in the city you can live in."
      ],
      "chart": {
        "id": "rmcelji1Cities",
        "kind": "hbar",
        "label": "Where the listings are: top cities (Studojo Jobs Index, 16 Nov to 4 Dec 2026, n=123,310)",
        "labels": [
          "Bengaluru",
          "Mumbai",
          "Delhi",
          "Chennai",
          "Hyderabad",
          "Pune",
          "Noida",
          "Gurugram",
          "Kolkata",
          "Ahmedabad"
        ],
        "values": [
          14387,
          13842,
          8702,
          8193,
          7551,
          7483,
          6185,
          6149,
          4996,
          4817
        ],
        "unit": "listings"
      },
      "table": {
        "head": [
          "City",
          "Jobs stating pay",
          "Median, per year"
        ],
        "rows": [
          [
            "Bengaluru",
            "3,555",
            "4 lakh"
          ],
          [
            "Mumbai",
            "3,775",
            "3.5 lakh"
          ],
          [
            "Delhi",
            "2,644",
            "3.6 lakh"
          ],
          [
            "Chennai",
            "2,705",
            "3.8 lakh"
          ],
          [
            "Hyderabad",
            "2,171",
            "4 lakh"
          ],
          [
            "Pune",
            "2,149",
            "3.8 lakh"
          ],
          [
            "Noida",
            "1,796",
            "3.8 lakh"
          ],
          [
            "Gurugram",
            "1,622",
            "4 lakh"
          ],
          [
            "Kolkata",
            "1,314",
            "3.6 lakh"
          ],
          [
            "Ahmedabad",
            "1,445",
            "3.6 lakh"
          ]
        ]
      }
    },
    {
      "title": "What do entry-level listings ask for?",
      "sub": "Communication first, then English and Excel.",
      "paras": [
        "Of the 101,639 listings with a full description, 58.1% mention communication skills. English is mentioned in 22.8%, Excel in 14.9% and calling or telecalling in 10.4%. CRM tools appear in 9.6% and negotiation in 8.2%. These are keyword mentions, not strict requirements, but the order tells you what employers write about most.",
        "The chart shows the terms the listings use about the job itself. Freshers are mentioned in 27.0% of descriptions. Targets come up in 20.5% and incentives in 11.2%, which fits a ranking led by sales and service work. Work from office is mentioned in 8.9% and night, rotational, US or UK shifts in 8.7%.",
        "Technical skills are a small slice of the whole. Cloud is mentioned in 3.4% of descriptions and Python in 3.1%. That does not make them less valuable. It means tech roles are fewer among the listings we track, so the common jobs for freshers reward how you speak and write more than what you can code."
      ],
      "chart": {
        "id": "rmcelji1Terms",
        "kind": "hbar",
        "label": "What the listings say about the job: share that mention each term (101,639 listings with a full description)",
        "labels": [
          "freshers",
          "targets",
          "incentives",
          "work from office",
          "night, rotational, US or UK shifts",
          "a certificate",
          "a portfolio",
          "PF, ESI or health insurance",
          "immediate joining",
          "work from home"
        ],
        "values": [
          27.0,
          20.5,
          11.2,
          8.9,
          8.7,
          7.5,
          7.2,
          7.1,
          5.6,
          4.1
        ],
        "unit": "%"
      }
    },
    {
      "title": "How do you get one of the most in demand jobs for freshers in 2026?",
      "sub": "Pick one group, then write to the person who runs the team.",
      "paras": [
        "Common jobs draw crowds. An average opening draws about 242 applications, according to Business Insider data cited by The Interview Guys in April 2026, and the same article puts the success rate of one online application at roughly 0.1% to 2%. Applying to every group in this ranking spreads you thin. Pick one group that fits how you like to work.",
        "Then find who runs that team. For customer service, it is the team leader or operations manager. For HR and recruiter roles, the HR head or talent acquisition lead. For relationship manager jobs, the branch manager or area sales manager. For business development and field sales, the sales head. That person feels the open seat every day.",
        "Send proof that fits the role. For customer service, a short voice note script or a written reply to a sample complaint. For business development, a list of leads you researched for their product. For HR, a one-page screening sheet for one of their open roles. For an accountant role, a clean reconciliation in Excel.",
        "The email is three lines: who you are and the role you saw, the proof, and a request for a short call. Follow up once, then move on. Stu does the slow parts: it finds jobs that fit you, finds who is hiring with a verified work email, and writes that email from your real work. Nothing goes out until you start a campaign."
      ]
    }
  ],
  "method": [
    "This report counts **123,310 listings** from the Studojo Jobs Index: active listings for India posted between 16 November and 4 December 2026, tagged entry-level or internship, as of our pull on 5 December 2026. It covers every listing in the index for those 19 days, grouped by role on the job title.",
    "Pay: 32,274 of 105,735 entry-level listings (30.5%) state a salary in rupees and 402 of 17,575 internships (2.3%) state a stipend. We use the top of each stated range, per year for jobs and per month for internships, and leave out listings that state no pay or pay in another currency.",
    "Skills and terms are counted on the 101,639 listings (82.4%) whose description has at least 200 characters, by keyword match, so one listing can count for several skills (cloud and AI mentions that come from one large employer's standard company description are not counted). The listings come from job boards (Naukri, LinkedIn, Shine, Internshala) and company career pages; the same opening posted in two places can appear twice, and listings that closed before 5 December are not counted.",
    "The sources the index reads change from month to month, so compare shares between editions, not counts. Studojo builds this index for Stu, its AI career agent, to match people to jobs and find who is hiring. The report describes listings, not hires, and 19 days of data is not a trend."
  ],
  "faq": [
    {
      "q": "Which job is most common for freshers in India?",
      "a": "Customer service is the most common in the listings we track, with 10,048 of 123,310 entry-level and internship listings (8.1%). HR is second with 6,785 and relationship manager third with 6,555. These counts are listings posted between 16 November and 4 December 2026, not hires."
    },
    {
      "q": "What are the most in demand jobs for freshers in 2026?",
      "a": "By listings, the top groups are customer service (10,048), HR (6,785), relationship manager (6,555), business development (5,848) and field sales (4,654). We count listings, so this shows where openings are posted, not where hiring is certain."
    },
    {
      "q": "Which fresher jobs have the most vacancies?",
      "a": "Customer service, HR, relationship manager, business development, field sales, insurance and telecaller have the most listings, from 10,048 down to 3,592. One listing can cover several openings, and listings do not say how many, so treat the count as a floor for vacancies."
    },
    {
      "q": "What salary do the most common fresher jobs offer?",
      "a": "Among the 30.5% of entry-level jobs that state pay, the median top of range is ₹3.6 lakh a year. Customer service shows ₹3.8 lakh, telecaller ₹3 lakh and relationship manager ₹4 lakh. These are the top of stated ranges, so most offers sit lower."
    },
    {
      "q": "Which city has the most entry-level jobs?",
      "a": "Bengaluru has the most listings with 14,387 (11.7%), followed by Mumbai with 13,842 (11.2%) and Delhi with 8,702. Chennai, Hyderabad and Pune each have between 7,400 and 8,200."
    },
    {
      "q": "Are most fresher jobs in India sales jobs?",
      "a": "Many of the top groups involve selling or customer contact: relationship manager, business development, field sales, insurance and telecaller are all in the top seven. Targets are mentioned in 20.5% of descriptions and incentives in 11.2%. But no single group holds more than 8.1% of listings."
    }
  ],
  "takeaway": {
    "sub": "The ranking shows where the listings are. Your plan decides the rest.",
    "items": [
      [
        "Customer service leads",
        "10,048 listings, 8.1% of the total, with HR and relationship manager close behind."
      ],
      [
        "Talking beats coding in volume",
        "58.1% of descriptions mention communication skills. Python appears in 3.1%."
      ],
      [
        "Pay is mostly unstated",
        "Only 30.5% of entry-level jobs state pay. The median top of range is ₹3.6 lakh a year."
      ],
      [
        "City matters less than role",
        "City medians sit between ₹3.5 lakh and ₹4 lakh. Role medians run from ₹2.4 lakh to ₹5 lakh."
      ],
      [
        "Pick one group and email",
        "Choose one role group, find the person who runs the team, send three lines with proof and follow up once."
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
      "slug": "hr-email-and-phone-in-job-listings-2026",
      "kicker": "Data",
      "title": "Jobs With HR Contact Number 2026"
    },
    {
      "slug": "studojo-jobs-index-december-2026",
      "kicker": "Index",
      "title": "Studojo Jobs Index, December 2026"
    }
  ],
  "dataset": {
    "name": "Studojo Jobs Index, 16 November to 4 December 2026: Most Common Jobs for Freshers 2026",
    "description": "123,310 active entry-level and internship listings for India posted 16 November to 4 December 2026 (all entry-level jobs and internships), with stated pay, locations, skills mentioned and posting days, from the Studojo Jobs Index.",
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
      <StuCta via="report-most-common-entry-level-jobs-india-2026" place="report-end" size="card" title={"Which of these jobs fits you, and who is hiring for it?"} line={"Tell Stu the role, the city and the pay you want on one short call. Stu finds jobs that fit you and who is hiring, and writes a short, personal email to them. Talking to Stu is free."} />
    </DataReport>
  );
}
