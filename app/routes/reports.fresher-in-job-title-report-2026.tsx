import { StuCta } from "~/components/site-b2c/StuCta";
import { DataReport, dataReportMeta, type DataReportContent } from "~/components/reports/DataReport";

// SEO-W3 (10 Dec 2026): a data report from the Studojo Jobs Index (India listings posted 16 November to 4 December 2026).
// The numbers come from the index pull of 5 Dec; the words passed the bulk content gate (no invented numbers, no retired claims).
const R: DataReportContent = {
  "slug": "fresher-in-job-title-report-2026",
  "title": "Fresher Jobs 2026: What 7,319 Listings With Fresher in the Title Pay",
  "short": "Fresher Jobs 2026: Fresher in the Title",
  "description": "Fresher jobs: 7,319 listings put fresher in the title, and 58.9% of the jobs state pay, with a median of ₹4.2 lakh a year. Customer service roles lead.",
  "keywords": "fresher jobs, jobs for freshers in india, fresher job vacancy, fresher jobs 2026",
  "h1": "Fresher Jobs in India:",
  "h1em": "When the Title Says Fresher",
  "sub": "7,319 listings posted between 16 November and 4 December put fresher in the job title. Customer service, HR and data entry lead, 58.9% of the jobs state pay, and the median is ₹4.2 lakh a year. Some of the highest figures deserve a second look.",
  "published": "2026-12-10",
  "scope": "India · listings with fresher in the title",
  "findings": [
    "Fresher jobs with the word in the title make up **7,319 listings** in the Studojo Jobs Index, and 7,147 of them are full-time jobs. Only 172 are internships.",
    "**These listings state pay far more often.** 4,209 jobs (58.9%) give a rupee figure, against 30.5% across the whole index, and the median is ₹4.2 lakh a year.",
    "**Customer service leads** with 1,071 listings (14.6%), then HR with 574 and data entry with 462. Customer service jobs that state pay have a median of ₹3.8 lakh a year.",
    "**Some high figures need checking.** Data entry jobs state a median of ₹6 lakh and travel and visa jobs ₹6.5 lakh, above most office roles, and 22 listings mention a registration, training or deposit fee.",
    "**The move that works is skipping the form and writing to the team lead or branch manager.** Only 291 listings give an email, so Stu finds who hires, verifies their work email and writes a note you send from your own inbox."
  ],
  "stats": [
    {
      "num": "7,319",
      "label": "Listings with fresher in the title, 16 Nov to 4 Dec 2026",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "₹4.2 lakh",
      "label": "Median stated pay a year, from the 4,209 jobs that state it (58.9%)",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "15.1%",
      "label": "Of listings with a full description ask for calling or telecalling",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    }
  ],
  "sections": [
    {
      "title": "Which fresher jobs pay the most?",
      "sub": "Median stated pay by role group",
      "paras": [
        "Fresher jobs that put the word in the title pay a median of ₹4.2 lakh a year where pay is stated, above the ₹3.6 lakh median across the whole index. We counted 7,319 such listings in the Studojo Jobs Index, posted between 16 November and 4 December. 4,209 of the 7,147 jobs (58.9%) state pay in rupees, nearly double the index rate, so the figures below rest on a large base.",
        "By role, travel and visa (₹6.5 lakh, 115 jobs) and relationship manager (₹6.5 lakh, 55) top the table, then data entry (₹6 lakh, 383) and academic counsellor (₹6 lakh, 40). Hotel and hospitality sits at ₹5 lakh. International voice, chat process, medical coding and business development are at ₹4 lakh, and customer service, the biggest group, at ₹3.8 lakh. Field sales, HR and admin executive are lowest at ₹3 lakh.",
        "Read the top of that table with care. These are the tops of stated ranges, and a data entry job that states ₹6 lakh a year is well above the ₹3 lakh for admin executive or the ₹3.8 lakh for customer service. When simple work states high pay, ask for the fixed monthly salary in writing and check the employer before you share documents. Across all bands, ₹3 to 5 lakh holds 1,588 jobs (37.7%) and ₹5 to 8 lakh holds 1,416 (33.6%)."
      ],
      "chart": {
        "id": "rfijtr224Pay",
        "kind": "bar",
        "label": "Stated salary, top of range, per year (4,209 jobs that state pay in rupees)",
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
          300,
          542,
          1588,
          1416,
          271,
          42,
          50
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
            "634",
            "3.8 lakh",
            "3.5 lakh to 5 lakh"
          ],
          [
            "data entry",
            "383",
            "6 lakh",
            "4.2 lakh to 8 lakh"
          ],
          [
            "telecaller",
            "213",
            "3.5 lakh",
            "2.5 lakh to 4.2 lakh"
          ],
          [
            "international voice process",
            "143",
            "4 lakh",
            "3 lakh to 5 lakh"
          ],
          [
            "chat process",
            "125",
            "4 lakh",
            "3 lakh to 4.8 lakh"
          ],
          [
            "field sales",
            "124",
            "3 lakh",
            "2.8 lakh to 3.2 lakh"
          ],
          [
            "travel and visa",
            "115",
            "6.5 lakh",
            "5.5 lakh to 7 lakh"
          ],
          [
            "HR",
            "97",
            "3 lakh",
            "2 lakh to 4 lakh"
          ],
          [
            "hotel and hospitality",
            "83",
            "5 lakh",
            "3 lakh to 7 lakh"
          ],
          [
            "medical coding",
            "66",
            "4 lakh",
            "3.8 lakh to 4 lakh"
          ],
          [
            "relationship manager",
            "55",
            "6.5 lakh",
            "4.2 lakh to 7 lakh"
          ],
          [
            "recruiter and talent acquisition",
            "49",
            "3.5 lakh",
            "2.2 lakh to 4 lakh"
          ],
          [
            "business development",
            "47",
            "4 lakh",
            "2.8 lakh to 5 lakh"
          ],
          [
            "academic counsellor",
            "40",
            "6 lakh",
            "4.8 lakh to 6 lakh"
          ],
          [
            "admin executive",
            "40",
            "3 lakh",
            "1.8 lakh to 4.5 lakh"
          ],
          [
            "marketing (general)",
            "36",
            "3.2 lakh",
            "2 lakh to 4 lakh"
          ]
        ],
        "note": "Top of each stated salary range, annualised, rupees only. Middle half = 25th to 75th percentile."
      },
      "callout": "**Lead:** High stated pay on simple work is a reason to ask more questions, not to apply faster."
    },
    {
      "title": "Which city has the best-paid fresher jobs?",
      "sub": "Median stated pay in the ten biggest cities",
      "paras": [
        "Kolkata has the highest city median, ₹4.2 lakh a year from 228 jobs that state pay. Bengaluru and Hyderabad are at ₹4 lakh, Mumbai and Pune at ₹3.8 lakh, and Ahmedabad at ₹3.6 lakh. Chennai, Gurugram and Noida sit at ₹3.5 lakh, and Delhi is lowest at ₹3.4 lakh. The spread between cities is small next to the spread between roles.",
        "By volume, Mumbai leads with 826 listings (11.3%), then Chennai with 625 (8.5%) and Bengaluru with 527 (7.2%). Hyderabad has 470, Pune 445, Delhi 434 and Kolkata 376. Gurugram has 315, Noida 258 and Ahmedabad 230. Chennai ranks second here but fourth across the whole index, so fresher-titled roles lean toward Chennai more than the index as a whole does.",
        "Remote work is more common than usual. 638 listings (8.7%) are marked remote, against 5.1% across the index, and 10.8% of descriptions mention work from home. Still, 41.2% mention work from office, so most of these jobs expect you on-site. 282 listings name no city, and a listing can name more than one."
      ],
      "chart": {
        "id": "rfijtr224Cities",
        "kind": "hbar",
        "label": "Where the listings are: top cities (Studojo Jobs Index, 16 Nov to 4 Dec 2026, n=7,319)",
        "labels": [
          "Mumbai",
          "Chennai",
          "Bengaluru",
          "Hyderabad",
          "Pune",
          "Delhi",
          "Kolkata",
          "Gurugram",
          "Noida",
          "Ahmedabad"
        ],
        "values": [
          826,
          625,
          527,
          470,
          445,
          434,
          376,
          315,
          258,
          230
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
            "Mumbai",
            "429",
            "3.8 lakh"
          ],
          [
            "Chennai",
            "276",
            "3.5 lakh"
          ],
          [
            "Bengaluru",
            "246",
            "4 lakh"
          ],
          [
            "Hyderabad",
            "236",
            "4 lakh"
          ],
          [
            "Pune",
            "261",
            "3.8 lakh"
          ],
          [
            "Delhi",
            "248",
            "3.4 lakh"
          ],
          [
            "Kolkata",
            "228",
            "4.2 lakh"
          ],
          [
            "Gurugram",
            "171",
            "3.5 lakh"
          ],
          [
            "Noida",
            "123",
            "3.5 lakh"
          ],
          [
            "Ahmedabad",
            "110",
            "3.6 lakh"
          ]
        ]
      }
    },
    {
      "title": "What are the most common jobs for freshers in India?",
      "sub": "Role groups matched on the job title",
      "paras": [
        "Customer service is the biggest group with 1,071 listings (14.6%). HR has 574 (7.8%), data entry 462 (6.3%) and telecaller 316 (4.3%). International voice process has 258, field sales 197, chat process 186 and recruiter 184. Travel and visa has 162, business development 143, hotel and hospitality 102 and accountant 95. Calling and support work dominates the top of this list.",
        "Communication skills are named in 73.7% of listings with a description, well above the 58.1% across the index. English is in 19.5%, calling or telecalling in 15.1%, Excel in 9.3% and Hindi in 6.7%. Technical skills are rare: Python is in 1.4% and SQL in 1.1%. If you speak clearly and can show it, most of this list is open to you.",
        "The bar is low on paper. 10th pass is mentioned in 24.0% of listings and 12th pass in 22.0%, while any graduate is in 7.7% and BTech or BE in 7.3%. Typing speed shows up in 1.9%. A low bar means a wide field of applicants too, which is one more reason to reach the person who hires directly."
      ],
      "chart": {
        "id": "rfijtr224Skills",
        "kind": "hbar",
        "label": "Share of listings that mention each skill (6,308 listings with a full description)",
        "labels": [
          "communication skills",
          "English",
          "calling or telecalling",
          "Excel",
          "Hindi",
          "CRM tools (Salesforce, HubSpot or similar)",
          "negotiation",
          "social media",
          "cloud (AWS, Azure, GCP)",
          "Python"
        ],
        "values": [
          73.7,
          19.5,
          15.1,
          9.3,
          6.7,
          4.2,
          3.8,
          3.0,
          1.5,
          1.4
        ],
        "unit": "%"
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
            "1,071",
            "14.6%"
          ],
          [
            "HR",
            "574",
            "7.8%"
          ],
          [
            "data entry",
            "462",
            "6.3%"
          ],
          [
            "telecaller",
            "316",
            "4.3%"
          ],
          [
            "international voice process",
            "258",
            "3.5%"
          ],
          [
            "field sales",
            "197",
            "2.7%"
          ],
          [
            "chat process",
            "186",
            "2.5%"
          ],
          [
            "recruiter and talent acquisition",
            "184",
            "2.5%"
          ],
          [
            "travel and visa",
            "162",
            "2.2%"
          ],
          [
            "business development",
            "143",
            "2.0%"
          ],
          [
            "hotel and hospitality",
            "102",
            "1.4%"
          ],
          [
            "accountant",
            "95",
            "1.3%"
          ]
        ],
        "note": "Role groups are matched on the job title; a title can match more than one group, and many titles (associate, executive, trainee) match none."
      }
    },
    {
      "title": "Is a fresher job vacancy genuine?",
      "sub": "Titles as posted, and the terms that tell you more",
      "paras": [
        "Many of the busiest titles are posted by staffing firms. Six of the ten most common titles carry the name of the firm that posted them, mostly one recruitment consultancy, so we do not read them as a guide to employers. Titles without a firm name include a field sales fresher title (35 listings), Data Entry Operator Fresher (30), Hr Fresher (26) and Fresher Hiring For Data Entry Operator (24). 2,299 employers posted the full set, and the ten biggest hold 28.9%.",
        "The terms are a useful check. Among 6,308 listings with a full description, 64.5% say freshers, 41.2% work from office and 25.6% PF, ESI or health insurance. Incentives are in 14.0%, night or rotational shifts in 12.7% and immediate joining in 9.5%. A walk-in is in 6.7%. PF and ESI named in a listing are usually a good sign that the employer runs a real payroll.",
        "The red flags are rarer but real. 22 listings mention a registration, training or deposit fee, 33 say unpaid and 20 mention a bond or service agreement. 8.8% of listings do not name the employer. Never pay to get a job, never share bank or identity documents before an offer letter, and look up any firm whose name you cannot find outside the listing."
      ],
      "chart": {
        "id": "rfijtr224Terms",
        "kind": "hbar",
        "label": "What the listings say about the job: share that mention each term (6,308 listings with a full description)",
        "labels": [
          "freshers",
          "work from office",
          "PF, ESI or health insurance",
          "incentives",
          "night, rotational, US or UK shifts",
          "targets",
          "work from home",
          "immediate joining",
          "a walk-in",
          "cab or transport"
        ],
        "values": [
          64.5,
          41.2,
          25.6,
          14.0,
          12.7,
          11.8,
          10.8,
          9.5,
          6.7,
          3.6
        ],
        "unit": "%"
      },
      "table": {
        "head": [
          "Job title (as posted)",
          "Listings"
        ],
        "rows": [
          [
            "Fresher- Field Sales",
            "35"
          ],
          [
            "Data Entry Operator Fresher",
            "30"
          ],
          [
            "Hr Fresher",
            "26"
          ],
          [
            "Fresher Hiring For Data Entry Operator",
            "24"
          ],
          [
            "Fresher",
            "22"
          ],
          [
            "Telephonic For Data Entry Operator Jobs (Freshers)",
            "21"
          ],
          [
            "Freshers-Travel Sales/Us Travel Sales",
            "20"
          ],
          [
            "Hiring Dra Certified Freshers Sbic Process",
            "20"
          ],
          [
            "Management Trainee - Mba Fresher / Hr / Bfsi",
            "20"
          ],
          [
            "Hr Recruiter Intern / Freshers",
            "20"
          ]
        ],
        "note": "Titles exactly as employers wrote them. 2,299 different employers posted these listings, and 8.8% of listings do not name the employer. Titles that name an employer are left out."
      },
      "callout": "**Lead:** A real employer never asks a fresher for a fee. If one does, stop there."
    },
    {
      "title": "How do you get a fresher job without just applying?",
      "sub": "Who to write to and what to send",
      "paras": [
        "Write to the person who runs the team you would join. For customer service, chat and voice roles, that is the process manager or team lead. For field sales and relationship manager roles, the branch or area sales manager. For HR and recruiting, the HR head or talent lead. For data entry and admin, the operations manager. Only 291 listings (4.6% of those with a description) include an email, so you will usually need to find the name.",
        "Send proof that fits the job. For a voice or chat role, a 60-second recording of you handling a sample customer query in English or your local language. For data entry, a clean sheet you built with accuracy checks. For sales, three lines on how you would sell the product in your area. The email is three lines: the role and city, what you attached, and when you can join. Follow up once, then stop.",
        "An average opening draws about 242 applications (The Interview Guys, April 2026, citing Business Insider data), so a fresher-titled job on a big board gets crowded fast. A short note to the right person stands out. If you want the slow parts done, Stu finds fresher jobs that fit you and who is hiring, verifies their work email, and writes a personal note that goes from your own inbox once you start a campaign."
      ]
    }
  ],
  "method": [
    "This report counts **7,319 listings** from the Studojo Jobs Index: active listings for India posted between 16 November and 4 December 2026, tagged entry-level or internship, as of our pull on 5 December 2026. A listing counts when its job title itself says fresher or freshers.",
    "Pay: 4,209 of 7,147 entry-level listings (58.9%) state a salary in rupees and 20 of 172 internships (11.6%) state a stipend. We use the top of each stated range, per year for jobs and per month for internships, and leave out listings that state no pay or pay in another currency.",
    "Skills and terms are counted on the 6,308 listings (86.2%) whose description has at least 200 characters, by keyword match, so one listing can count for several skills (cloud and AI mentions that come from one large employer's standard company description are not counted). The listings come from job boards (Naukri, Shine, LinkedIn, Internshala) and company career pages; the same opening posted in two places can appear twice, and listings that closed before 5 December are not counted.",
    "The sources the index reads change from month to month, so compare shares between editions, not counts. Studojo builds this index for Stu, its AI career agent, to match people to jobs and find who is hiring. The report describes listings, not hires, and 19 days of data is not a trend."
  ],
  "faq": [
    {
      "q": "How many jobs for freshers in India have fresher in the title?",
      "a": "We counted 7,319 listings with fresher in the title, posted between 16 November and 4 December 2026, out of 123,310 entry-level and internship listings in the Studojo Jobs Index. Most are full-time jobs: only 172 are internships."
    },
    {
      "q": "What is the salary for a fresher job in India?",
      "a": "Among 4,209 fresher-titled jobs that state pay, the median is ₹4.2 lakh a year and the middle half runs from ₹3 lakh to ₹6 lakh. That is the top of each stated range, in rupees, so ask for the fixed monthly figure."
    },
    {
      "q": "Which fresher jobs pay the most?",
      "a": "Travel and visa and relationship manager roles state the highest medians, ₹6.5 lakh a year each, followed by data entry and academic counsellor at ₹6 lakh. Check high figures on simple work carefully before you share any documents."
    },
    {
      "q": "Is a fresher job vacancy with a registration fee genuine?",
      "a": "Treat it as a red flag. 22 listings in this set mention a registration, training or deposit fee. A real employer pays you; never pay to be hired."
    },
    {
      "q": "Which city has the most fresher jobs in 2026?",
      "a": "Mumbai, with 826 fresher-titled listings, then Chennai (625) and Bengaluru (527). On stated pay, Kolkata has the highest city median at ₹4.2 lakh a year."
    },
    {
      "q": "Do I need a degree for fresher jobs?",
      "a": "Often not. 10th pass is mentioned in 24.0% of listings with a description and 12th pass in 22.0%, against 7.7% for any graduate. Communication skills, named in 73.7%, matter more than the degree in most of these roles."
    }
  ],
  "takeaway": {
    "sub": "How to read a fresher listing",
    "items": [
      [
        "Pay is often stated",
        "58.9% of these jobs state pay, with a median of ₹4.2 lakh a year."
      ],
      [
        "Check the high figures",
        "Data entry at ₹6 lakh deserves questions before you share documents."
      ],
      [
        "Speak well, and show it",
        "Communication skills are named in 73.7% of listings."
      ],
      [
        "Never pay a fee",
        "22 listings mention one. Walk away."
      ],
      [
        "Reach the team lead",
        "A three-line note with proof, then one follow-up."
      ]
    ]
  },
  "related": [
    {
      "slug": "freelance-jobs-for-freshers-india-2026",
      "kicker": "Data",
      "title": "Freelance Jobs for Freshers 2026"
    },
    {
      "slug": "apprenticeship-jobs-india-2026",
      "kicker": "Data",
      "title": "Apprenticeship for Freshers 2026"
    },
    {
      "slug": "studojo-jobs-index-december-2026",
      "kicker": "Index",
      "title": "Studojo Jobs Index, December 2026"
    }
  ],
  "dataset": {
    "name": "Studojo Jobs Index, 16 November to 4 December 2026: Fresher Jobs 2026: Fresher in the Title",
    "description": "7,319 active entry-level and internship listings for India posted 16 November to 4 December 2026 (listings with fresher in the title), with stated pay, locations, skills mentioned and posting days, from the Studojo Jobs Index.",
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
      <StuCta via="report-fresher-in-job-title-report-2026" place="report-end" size="card" title={"Tired of applying to fresher jobs and hearing nothing?"} line={"Tell Stu the role, the city and the pay you want. Stu finds who is hiring and writes a short, personal email you send from your own inbox. Talking to Stu is free."} />
    </DataReport>
  );
}
