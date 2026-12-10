import { StuCta } from "~/components/site-b2c/StuCta";
import { DataReport, dataReportMeta, type DataReportContent } from "~/components/reports/DataReport";

// SEO-W3 (10 Dec 2026): a data report from the Studojo Jobs Index (India listings posted 16 November to 4 December 2026).
// The numbers come from the index pull of 5 Dec; the words passed the bulk content gate (no invented numbers, no retired claims).
const R: DataReportContent = {
  "slug": "trainee-jobs-for-freshers-india-2026",
  "title": "Trainee Jobs for Freshers 2026: Pay by Role and City, 3,733 Listings",
  "short": "Trainee Jobs for Freshers 2026",
  "description": "Trainee jobs for freshers: 3,733 listings say trainee in the title. Management trainee jobs that state pay have a ₹4 lakh median, engineer trainees ₹3 lakh.",
  "keywords": "trainee jobs for freshers, trainee jobs in india, graduate trainee jobs, trainee vacancies 2026",
  "h1": "Trainee Jobs for Freshers in India:",
  "h1em": "Pay by Role and City",
  "sub": "3,733 listings posted between 16 November and 4 December say trainee in the title: 2,144 jobs and 1,589 internships. Management trainee is the biggest role group, with a ₹4 lakh median where pay is stated. Only 465 jobs (21.7%) state pay at all.",
  "published": "2026-12-10",
  "scope": "India · listings with trainee in the title",
  "findings": [
    "Trainee jobs for freshers appear in **3,733 listings** in the Studojo Jobs Index: 2,144 entry-level jobs and 1,589 internships (42.6%), posted by 1,382 different employers.",
    "**Management trainee pays more than engineering.** Management trainee jobs that state pay have a median of ₹4 lakh a year (95 jobs), against ₹3 lakh for graduate engineer trainee (71 jobs).",
    "**Delhi and Pune have the highest city medians.** Delhi is at ₹4 lakh (37 jobs stating pay) and Pune at ₹3.8 lakh (49), while Bengaluru, Mumbai and Chennai sit at ₹3 lakh.",
    "**The single biggest title is part-time floor work.** Part Time Trainee Crew Member has 416 listings (11.1%), more than Management Trainee (84) and Graduate Engineer Trainee (54) put together.",
    "**The move that works is writing to the person who runs the trainee batch** or the team you want to join. Only 191 listings give an email, so Stu finds who hires and writes a note you send from your own inbox."
  ],
  "stats": [
    {
      "num": "3,733",
      "label": "Listings with trainee in the title, 16 Nov to 4 Dec 2026",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "₹3 lakh",
      "label": "Median stated pay a year, from the 465 jobs that state it (21.7%)",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "16.7%",
      "label": "Of listings with a full description ask for Excel",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    }
  ],
  "sections": [
    {
      "title": "Which trainee roles pay the most?",
      "sub": "Median stated pay by role group",
      "paras": [
        "Trainee jobs for freshers in India pay a median of ₹3 lakh a year where pay is stated, but the role matters more than the word trainee. We counted 3,733 listings in the Studojo Jobs Index, posted between 16 November and 4 December, whose title contains trainee. Only 465 of the 2,144 jobs (21.7%) state pay in rupees, so every figure here rests on that smaller set.",
        "Management trainee leads. The 95 management trainee jobs that state pay have a median of ₹4 lakh a year, with a middle half of ₹3 lakh to ₹6 lakh. Graduate engineer trainee sits lower, at ₹3 lakh, and its range is tight: ₹2.5 lakh to ₹3.8 lakh across 71 jobs. Medical coding trainee jobs cluster at ₹4 lakh (47 jobs). HR trainee pay varies most, from ₹1.8 lakh to ₹6 lakh, with a median of ₹3.5 lakh.",
        "Across all trainee jobs that state pay, the middle half runs from ₹2.4 lakh to ₹4 lakh. The ₹3 to 5 lakh band holds 232 jobs (49.9%) and ₹2 to 3 lakh holds 110 (23.7%). 66 jobs (14.2%) are under ₹2 lakh and 45 (9.7%) reach ₹5 to 8 lakh. Only 12 state more than ₹8 lakh, so treat a trainee offer far above the bands with a few extra questions."
      ],
      "chart": {
        "id": "rtjffi223Pay",
        "kind": "bar",
        "label": "Stated salary, top of range, per year (465 jobs that state pay in rupees)",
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
          66,
          110,
          232,
          45,
          6,
          4,
          2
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
            "management trainee",
            "95",
            "4 lakh",
            "3 lakh to 6 lakh"
          ],
          [
            "graduate engineer trainee",
            "71",
            "3 lakh",
            "2.5 lakh to 3.8 lakh"
          ],
          [
            "medical coding",
            "47",
            "4 lakh",
            "4 lakh to 4 lakh"
          ],
          [
            "HR",
            "34",
            "3.5 lakh",
            "1.8 lakh to 6 lakh"
          ]
        ],
        "note": "Top of each stated salary range, annualised, rupees only. Middle half = 25th to 75th percentile."
      },
      "callout": "**Lead:** Ask whether trainee pay changes after confirmation, and when confirmation happens."
    },
    {
      "title": "Which city pays trainees the most?",
      "sub": "Median stated pay in the six biggest cities",
      "paras": [
        "Delhi has the highest median in the table, ₹4 lakh a year from 37 jobs that state pay. Pune follows at ₹3.8 lakh (49 jobs) and Hyderabad at ₹3.2 lakh (33). Bengaluru, Mumbai and Chennai all sit at ₹3 lakh, with Chennai on the most pay data, 65 jobs. These are small samples, so treat a gap of a few thousand rupees a month as noise, not a reason to move.",
        "Volume tells a different story. Bengaluru has the most trainee listings with 507 (13.6%), then Mumbai with 400 (10.7%) and Pune with 321 (8.6%). Chennai has 280, Hyderabad 220 and Delhi 173. Ahmedabad has 158, Gurugram 103, Noida 100 and Kolkata 75. 220 listings name no city and only 70 (1.9%) are marked remote, so trainee roles are almost always on-site.",
        "Pune stands out on both counts: third by volume and second by median pay. If you can relocate, it is worth a look next to your home city. Delhi pays well on paper but has fewer than half of Bengaluru's listings. Chennai has the most pay data of the six, which makes its ₹3 lakh median the most reliable figure in the table."
      ],
      "chart": {
        "id": "rtjffi223Cities",
        "kind": "hbar",
        "label": "Where the listings are: top cities (Studojo Jobs Index, 16 Nov to 4 Dec 2026, n=3,733)",
        "labels": [
          "Bengaluru",
          "Mumbai",
          "Pune",
          "Chennai",
          "Hyderabad",
          "Delhi",
          "Ahmedabad",
          "Gurugram",
          "Noida",
          "Kolkata"
        ],
        "values": [
          507,
          400,
          321,
          280,
          220,
          173,
          158,
          103,
          100,
          75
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
            "39",
            "3 lakh"
          ],
          [
            "Mumbai",
            "42",
            "3 lakh"
          ],
          [
            "Pune",
            "49",
            "3.8 lakh"
          ],
          [
            "Chennai",
            "65",
            "3 lakh"
          ],
          [
            "Hyderabad",
            "33",
            "3.2 lakh"
          ],
          [
            "Delhi",
            "37",
            "4 lakh"
          ]
        ]
      }
    },
    {
      "title": "What are trainee jobs in India called?",
      "sub": "The ten most common titles, as posted",
      "paras": [
        "The list is wider than management and engineering. Part Time Trainee Crew Member is the biggest single title with 416 listings, and Apprentice Trainee Crew Member adds 138: that is restaurant or store floor work. The plain title Trainee has 143. Management Trainee has 84 and Graduate Engineer Trainee 54, though the role groups count far more of each once every variant is included.",
        "Further down sit specific routes. Article Trainee has 43 listings, the training route for chartered accountancy students. Graduate Trainee, Functional Trainee and Relationship Executive Trainee have 39 each, and Internship Trainee 38. The ten biggest employers hold 35.3% of all trainee listings, so a few large hirers shape the top of this table, while 6.6% of listings do not name the employer.",
        "Read the terms closely. Among 2,644 listings with a full description, 25.7% mention freshers, 11.8% targets and 6.1% night or rotational shifts. PF, ESI or health insurance is in 5.0% and a walk-in in 4.5%. A bond or service agreement is named in 25 listings, and 4 mention a registration, training or deposit fee. Ask about any bond in writing, and never pay to join."
      ],
      "chart": {
        "id": "rtjffi223Terms",
        "kind": "hbar",
        "label": "What the listings say about the job: share that mention each term (2,644 listings with a full description)",
        "labels": [
          "freshers",
          "targets",
          "night, rotational, US or UK shifts",
          "work from office",
          "PF, ESI or health insurance",
          "incentives",
          "a walk-in",
          "a certificate",
          "a portfolio",
          "immediate joining"
        ],
        "values": [
          25.7,
          11.8,
          6.1,
          5.0,
          5.0,
          4.8,
          4.5,
          4.3,
          3.4,
          2.0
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
            "Part Time Trainee Crew Member",
            "416"
          ],
          [
            "Trainee",
            "143"
          ],
          [
            "Apprentice Trainee Crew Member",
            "138"
          ],
          [
            "Management Trainee",
            "84"
          ],
          [
            "Graduate Engineer Trainee",
            "54"
          ],
          [
            "Article Trainee",
            "43"
          ],
          [
            "Graduate Trainee",
            "39"
          ],
          [
            "Functional Trainee",
            "39"
          ],
          [
            "Relationship Executive Trainee",
            "39"
          ],
          [
            "Internship Trainee",
            "38"
          ]
        ],
        "note": "Titles exactly as employers wrote them. 1,382 different employers posted these listings, and 6.6% of listings do not name the employer."
      },
      "callout": "**Lead:** If a trainee offer has a bond, ask for the amount, the duration and what happens if you leave early."
    },
    {
      "title": "What do graduate trainee jobs ask for?",
      "sub": "Role groups and skills named in the listings",
      "paras": [
        "Management trainee is the biggest role group with 542 listings (14.5%), and graduate engineer trainee is next with 357 (9.6%). HR has 199 (5.3%). Business development and medical coding have 61 each, recruiter 51, and mechanical and electrical engineer 50 each. Production and manufacturing has 45, relationship manager 43, company secretary 40 and marketing 38.",
        "The degrees named follow those groups. BTech, BE or computer science appears in 13.6% of listings with a description and a diploma in 11.3%. MBA or PGDM is in 6.7%, BSc in 5.4% and BCom in 4.6%. ITI is in 3.4%. A graduate trainee job is open well beyond engineers, especially through management, HR, finance and company secretary routes.",
        "Skills lists are short. Communication skills appear in 44.4%, well below the 58.1% across the whole index, which fits roles built to train you. Excel is in 16.7% and English in 10.6%. Negotiation (3.7%), CRM tools (3.6%), Python (2.8%) and SQL (2.3%) are niche. Tamil is named in 124 listings (4.7%), more than Hindi at 54."
      ],
      "chart": {
        "id": "rtjffi223Skills",
        "kind": "hbar",
        "label": "Share of listings that mention each skill (2,644 listings with a full description)",
        "labels": [
          "communication skills",
          "Excel",
          "English",
          "negotiation",
          "CRM tools (Salesforce, HubSpot or similar)",
          "social media",
          "calling or telecalling",
          "Python",
          "cloud (AWS, Azure, GCP)",
          "SQL"
        ],
        "values": [
          44.4,
          16.7,
          10.6,
          3.7,
          3.6,
          2.9,
          2.9,
          2.8,
          2.7,
          2.3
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
            "management trainee",
            "542",
            "14.5%"
          ],
          [
            "graduate engineer trainee",
            "357",
            "9.6%"
          ],
          [
            "HR",
            "199",
            "5.3%"
          ],
          [
            "business development",
            "61",
            "1.6%"
          ],
          [
            "medical coding",
            "61",
            "1.6%"
          ],
          [
            "recruiter and talent acquisition",
            "51",
            "1.4%"
          ],
          [
            "mechanical engineer",
            "50",
            "1.3%"
          ],
          [
            "electrical and electronics engineer",
            "50",
            "1.3%"
          ],
          [
            "production and manufacturing",
            "45",
            "1.2%"
          ],
          [
            "relationship manager",
            "43",
            "1.2%"
          ],
          [
            "company secretary",
            "40",
            "1.1%"
          ],
          [
            "marketing (general)",
            "38",
            "1.0%"
          ]
        ],
        "note": "Role groups are matched on the job title; a title can match more than one group, and many titles (associate, executive, trainee) match none."
      }
    },
    {
      "title": "How do you get a trainee job as a fresher?",
      "sub": "Who to write to, what to send, how to follow up",
      "paras": [
        "Write to the person who runs the trainee batch or the team you will join. For management trainee roles, that is the head of the function, such as sales, operations or HR, or the campus hiring lead. For graduate engineer trainee roles, the plant head or production manager. For article trainee roles, a partner at the firm. Only 191 listings (7.2% of those with a description) give an email, so you will usually need to find the name.",
        "Send one small proof of how you think. A management trainee candidate sends a one-page note on one problem the business faces and what they would try in the first month. An engineering trainee sends a short project summary with a photo or drawing. The email is three lines: who you are, what you attached, and when you can join. Follow up once after four or five days, then stop.",
        "A targeted note beats the same form sent to dozens of employers. Recruiters spend about 6 to 7 seconds on a first resume scan (Ladders eye-tracking study, 2018), so the email has to carry the weight. If you want help, Stu finds trainee roles that fit you and the person who hires, with a verified work email, and writes a short note that goes from your own inbox once you start a campaign."
      ]
    }
  ],
  "method": [
    "This report counts **3,733 listings** from the Studojo Jobs Index: active listings for India posted between 16 November and 4 December 2026, tagged entry-level or internship, as of our pull on 5 December 2026. A listing counts when its job title contains the word trainee (graduate trainee, management trainee, engineer trainee, sales trainee and so on).",
    "Pay: 465 of 2,144 entry-level listings (21.7%) state a salary in rupees and 23 of 1,589 internships (1.4%) state a stipend. We use the top of each stated range, per year for jobs and per month for internships, and leave out listings that state no pay or pay in another currency.",
    "Skills and terms are counted on the 2,644 listings (70.8%) whose description has at least 200 characters, by keyword match, so one listing can count for several skills (cloud and AI mentions that come from one large employer's standard company description are not counted). The listings come from job boards (Naukri, LinkedIn, Shine, Internshala) and company career pages; the same opening posted in two places can appear twice, and listings that closed before 5 December are not counted.",
    "The sources the index reads change from month to month, so compare shares between editions, not counts. Studojo builds this index for Stu, its AI career agent, to match people to jobs and find who is hiring. The report describes listings, not hires, and 19 days of data is not a trend."
  ],
  "faq": [
    {
      "q": "What are trainee jobs for freshers?",
      "a": "They are entry roles where the employer trains you on the job. We counted 3,733 listings with trainee in the title: 2,144 jobs and 1,589 internships. Management trainee (542) and graduate engineer trainee (357) are the biggest role groups."
    },
    {
      "q": "What is the salary of a management trainee in India?",
      "a": "Among 95 management trainee jobs that state pay, the median is ₹4 lakh a year, with a middle half of ₹3 lakh to ₹6 lakh. That is the top of each stated range, rupees only."
    },
    {
      "q": "What are graduate trainee jobs?",
      "a": "They are trainee roles for degree holders, from management to engineering. Graduate Trainee has 39 listings by exact title, and graduate engineer trainee has 357 as a role group, with a median of ₹3 lakh a year where pay is stated."
    },
    {
      "q": "Which city has the most trainee jobs in India?",
      "a": "Bengaluru, with 507 listings (13.6%), then Mumbai (400) and Pune (321). On stated pay, Delhi has the highest median in our table at ₹4 lakh a year, then Pune at ₹3.8 lakh."
    },
    {
      "q": "Do trainee jobs have a bond?",
      "a": "Some do. 25 listings with a full description mention a bond or service agreement, which is 0.9%. Ask for the amount and the duration in writing before you accept."
    },
    {
      "q": "How many trainee vacancies are there in 2026?",
      "a": "We counted 3,733 trainee listings posted between 16 November and 4 December 2026 in the Studojo Jobs Index. That is a count of listings, not of hires or seats, and 1,382 employers posted them."
    }
  ],
  "takeaway": {
    "sub": "What to take from 3,733 trainee listings",
    "items": [
      [
        "Role beats title",
        "Management trainee has a ₹4 lakh median; graduate engineer trainee ₹3 lakh."
      ],
      [
        "Pune is worth a look",
        "Third by volume, with a ₹3.8 lakh median where pay is stated."
      ],
      [
        "Read the bond",
        "25 listings mention one. Get the amount and the duration in writing."
      ],
      [
        "Ask about pay early",
        "Only 21.7% of jobs and 23 internships state pay."
      ],
      [
        "Write to the batch owner",
        "One proof of work, three lines, one follow-up."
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
    "name": "Studojo Jobs Index, 16 November to 4 December 2026: Trainee Jobs for Freshers 2026",
    "description": "3,733 active entry-level and internship listings for India posted 16 November to 4 December 2026 (listings with trainee in the title), with stated pay, locations, skills mentioned and posting days, from the Studojo Jobs Index.",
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
      <StuCta via="report-trainee-jobs-for-freshers-india-2026" place="report-end" size="card" title={"Want a trainee role where you actually learn?"} line={"Tell Stu the role, the city and the pay you want. Stu finds trainee roles that fit, finds who hires, and writes a short email you send from your own inbox."} />
    </DataReport>
  );
}
