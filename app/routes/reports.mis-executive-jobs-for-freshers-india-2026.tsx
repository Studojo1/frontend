import { StuCta } from "~/components/site-b2c/StuCta";
import { DataReport, dataReportMeta, type DataReportContent } from "~/components/reports/DataReport";

// SEO-W2 (9 Dec 2026): a data report from the Studojo Jobs Index (India listings posted 16 November to 4 December 2026).
// The numbers come from the index pull of 5 Dec; the words passed the bulk content gate (no invented numbers, no retired claims).
const R: DataReportContent = {
  "slug": "mis-executive-jobs-for-freshers-india-2026",
  "title": "MIS Executive Jobs for Freshers in India 2026: Excel Is in 89% of Them",
  "short": "MIS Executive Jobs for Freshers 2026",
  "description": "MIS executive jobs for freshers in India: 250 listings, Excel in 89.1% of descriptions, Mumbai first with 35. Only 90 of 220 jobs state pay.",
  "keywords": "mis executive jobs for freshers, mis jobs for freshers, mis executive jobs, mis analyst jobs for freshers",
  "h1": "MIS Executive Jobs for Freshers in India:",
  "h1em": "An Excel Job First",
  "sub": "MIS executive jobs for freshers are reporting jobs built on Excel: 89.1% of descriptions mention it. We track 250 listings posted between 16 November and 4 December 2026, 82 of them titled MIS Executive. Only 90 of 220 jobs state pay, so read the salary numbers with care.",
  "published": "2026-12-09",
  "scope": "India · MIS executive · freshers and interns",
  "findings": [
    "**MIS executive jobs for freshers mostly use one title**: MIS Executive has 82 of 250 listings (32.8%), while MIS Analyst and MIS Specialist have 3 each.",
    "**Mumbai leads a small field**: Mumbai has 35 listings (14.0%), Bengaluru 20 and Hyderabad 19, and 28 listings (11.2%) are marked remote, against 5.1% across the index.",
    "**Only 90 jobs state pay**: 90 of 220 jobs (40.9%) give a figure, and 51 of those 90 have a top of range in the ₹3 to 5 lakh band.",
    "**Excel is close to universal**: 89.1% of descriptions mention Excel, against 14.9% across the index, with Power BI in 15.9% and SQL in 7.5%.",
    "**Email the MIS lead or operations manager** with one small Excel report you built. Stu finds that person with a verified work email and sends your note from your own inbox once you start a campaign."
  ],
  "stats": [
    {
      "num": "250",
      "label": "MIS executive listings in India, 16 Nov to 4 Dec 2026",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "₹3.3 lakh",
      "label": "Median stated pay a year, from the 90 jobs that state it (40.9%)",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "89.1%",
      "label": "Of listings with a full description ask for Excel",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    }
  ],
  "sections": [
    {
      "title": "What is an MIS executive job?",
      "sub": "You turn raw data into the reports a manager reads every morning.",
      "paras": [
        "MIS executive jobs for freshers in India are reporting jobs. MIS stands for management information system, and in practice it means you collect a team's numbers, clean them in a spreadsheet and send out daily, weekly and monthly reports. The Studojo Jobs Index has 250 MIS listings posted between 16 November and 4 December 2026: 220 jobs and 30 internships. MIS Executive is the title on 82 of them (32.8%).",
        "The other titles show where the role sits. Two titles that say freshers and experienced both have 9 listings each. Data Entry / MIS has 7, which tells you some roles lean towards typing and upkeep. Two intern titles pair accounts with MIS, with 8 and 4 listings, so the reports there are financial. MIS Intern has 6, MIS Coordinator 4, and MIS Specialist and MIS Analyst 3 each.",
        "For a small set, the employers are varied. 171 employers appear across the 250 listings, the ten busiest hold 25.2% and 8.0% of listings do not name the employer. 59.2% were found on Naukri, 15.6% on Shine, 11.2% on LinkedIn and 10.8% on company career sites and ATS pages. 30 listings (12.0%) are internships, a little under the 14.3% across the whole index.",
        "The terms chart is quieter than in sales roles. Of the 201 listings with a full description, 25.9% say freshers and 9.5% mention typing speed, against 1.0% across the index. 8.0% say work from office and 6.5% work from home. Only 4.5% mention targets and 6.0% incentives. 4.0% mention your own laptop, against 0.6% across the index, so ask whether the company gives you a machine."
      ],
      "chart": {
        "id": "rmejffi9Terms",
        "kind": "hbar",
        "label": "What the listings say about the job: share that mention each term (201 listings with a full description)",
        "labels": [
          "freshers",
          "typing speed",
          "work from office",
          "work from home",
          "incentives",
          "targets",
          "a certificate",
          "your own laptop",
          "PF, ESI or health insurance",
          "immediate joining"
        ],
        "values": [
          25.9,
          9.5,
          8.0,
          6.5,
          6.0,
          4.5,
          4.5,
          4.0,
          3.5,
          3.0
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
            "Mis Executive",
            "82"
          ],
          [
            "Mis Executive / Freshers & Experienced Both",
            "9"
          ],
          [
            "Mis Executive Freshers Experienced Both Skill Hire Network",
            "9"
          ],
          [
            "Account / Mis Executive Intern",
            "8"
          ],
          [
            "Data Entry / Mis",
            "7"
          ],
          [
            "Mis Intern",
            "6"
          ],
          [
            "Mis Coordinator",
            "4"
          ],
          [
            "Account & Mis Executive Intern",
            "4"
          ],
          [
            "Mis Specialist",
            "3"
          ],
          [
            "Mis Analyst",
            "3"
          ]
        ],
        "note": "Titles exactly as employers wrote them. 171 different employers posted these listings, and 8.0% of listings do not name the employer."
      }
    },
    {
      "title": "Where are MIS jobs for freshers?",
      "sub": "Mumbai first, then an even spread, and more remote work than usual.",
      "paras": [
        "MIS jobs for freshers are most common in Mumbai, with 35 listings (14.0%). After that the spread is even: Bengaluru has 20 (8.0%), Hyderabad 19, Ahmedabad and Delhi 18 each, Noida 17, Chennai 16 and Gurugram 15. Kolkata and Indore have 7 each. These are small numbers, so one employer posting a handful of roles can move a city up or down.",
        "Mumbai's 14.0% is above its 11.2% share of the whole index, and Ahmedabad's 7.2% is well above its 3.9%. Bengaluru is lower here, 8.0% against 11.7%. MIS work sits wherever there is an operations or finance back office, so it is less tied to the tech hubs than most desk jobs.",
        "Remote is a real option. 28 listings (11.2%) are marked remote, more than double the 5.1% across the index, and 6.5% of descriptions mention work from home. 26 listings name no city. A reporting job travels well because the output is a file. If you are outside the metros, filter for remote first."
      ],
      "chart": {
        "id": "rmejffi9Cities",
        "kind": "hbar",
        "label": "Where the listings are: top cities (Studojo Jobs Index, 16 Nov to 4 Dec 2026, n=250)",
        "labels": [
          "Mumbai",
          "Bengaluru",
          "Hyderabad",
          "Ahmedabad",
          "Delhi",
          "Noida",
          "Chennai",
          "Gurugram",
          "Kolkata",
          "Indore"
        ],
        "values": [
          35,
          20,
          19,
          18,
          18,
          17,
          16,
          15,
          7,
          7
        ],
        "unit": "listings"
      },
      "table": {
        "head": [
          "City",
          "Listings",
          "Share of listings"
        ],
        "rows": [
          [
            "Mumbai",
            "35",
            "14.0%"
          ],
          [
            "Bengaluru",
            "20",
            "8.0%"
          ],
          [
            "Hyderabad",
            "19",
            "7.6%"
          ],
          [
            "Ahmedabad",
            "18",
            "7.2%"
          ],
          [
            "Delhi",
            "18",
            "7.2%"
          ],
          [
            "Noida",
            "17",
            "6.8%"
          ],
          [
            "Chennai",
            "16",
            "6.4%"
          ],
          [
            "Gurugram",
            "15",
            "6.0%"
          ],
          [
            "Kolkata",
            "7",
            "2.8%"
          ],
          [
            "Indore",
            "7",
            "2.8%"
          ]
        ],
        "note": "A listing can name more than one city. 28 listings are marked remote and 26 name no city."
      }
    },
    {
      "title": "What is the MIS executive salary for a fresher?",
      "sub": "Only 90 jobs state pay. That is thin ground for an average.",
      "paras": [
        "Only 90 of the 220 jobs (40.9%) state pay in rupees, so 59.1% of jobs give no figure. Among the 90, 51 (56.7%) have a top of range in the ₹3 to 5 lakh band, 19 (21.1%) sit in ₹2 to 3 lakh and 14 (15.6%) reach ₹5 to 8 lakh. 4 are under ₹2 lakh and 2 go above ₹8 lakh.",
        "The middle of those 90 stated tops is ₹3.3 lakh a year, with half of them between ₹2.8 lakh and ₹4 lakh. The whole index has a middle of ₹3.6 lakh. With 90 listings, a few postings can shift that midpoint, so do not treat ₹3.3 lakh as the going rate. It is also the top of each range, and an offer usually comes in lower.",
        "Internships tell you even less. None of the 30 internships states a stipend, and 2.5% of descriptions mention the word unpaid. Ask about the stipend in writing before you start. Because few MIS descriptions mention incentives (6.0%), the fixed salary is most of what you will earn. That makes the monthly figure the one to negotiate."
      ],
      "chart": {
        "id": "rmejffi9Pay",
        "kind": "bar",
        "label": "Stated salary, top of range, per year (90 jobs that state pay in rupees)",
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
          4,
          19,
          51,
          14,
          1,
          0,
          1
        ],
        "unit": "listings"
      },
      "callout": "**Small sample:** 90 jobs state pay and no internship states a stipend. Ask before you assume."
    },
    {
      "title": "What skills do MIS executive jobs ask for?",
      "sub": "Excel in nine of ten, then Power BI and a little SQL.",
      "paras": [
        "MIS executive jobs ask for Excel before anything else. Of the 201 listings with a full description, 89.1% mention Excel, against 14.9% across the whole index. Nothing else comes close. Communication skills appear in 40.3%, well below the 58.1% across the index. This is one of the few fresher roles where a tool outranks talking. These are keyword mentions, not confirmed requirements.",
        "The second tier is where you can stand out. Power BI appears in 15.9% of descriptions, statistics in 9.0%, SQL in 7.5%, Tally in 7.0% and Tableau in 5.5%. CRM tools appear in 5.0%, and Python, SAP and ChatGPT or AI tools in 2.0% each. If you already know Excel well, Power BI is the next thing these listings name most often.",
        "The degree mix is broad. 15.9% of descriptions say 12th pass, 9.0% BCom, 9.0% any graduate, 8.0% BBA and 8.0% BTech, BE or computer science. BCA appears in 6.5% and MBA or PGDM in 6.0%. No single degree owns this role, which is why a sample of your work will say more than your marksheet."
      ],
      "chart": {
        "id": "rmejffi9Skills",
        "kind": "hbar",
        "label": "Share of listings that mention each skill (201 listings with a full description)",
        "labels": [
          "Excel",
          "communication skills",
          "Power BI",
          "English",
          "statistics",
          "SQL",
          "Tally",
          "Tableau",
          "CRM tools (Salesforce, HubSpot or similar)",
          "Hindi"
        ],
        "values": [
          89.1,
          40.3,
          15.9,
          9.0,
          9.0,
          7.5,
          7.0,
          5.5,
          5.0,
          2.5
        ],
        "unit": "%"
      }
    },
    {
      "title": "How do you get an MIS executive job as a fresher?",
      "sub": "Send a report, not a claim that you know Excel.",
      "paras": [
        "Write to the person who reads the reports. In a large company that is the MIS lead or the operations manager. Where the title pairs accounts with MIS, it is the finance or accounts manager. In a small firm it may be the owner. 7.5% of descriptions include an email address, so check the listing first, then look for the team's manager.",
        "Your proof is a file. Take a free public dataset, such as monthly sales by city, and build one Excel workbook: a clean data sheet, a pivot table, a lookup that pulls in a second table and a one-page summary with two charts. If you know Power BI, add a single dashboard page. Write three lines at the top on what the numbers show. Everyone says they know Excel. Few freshers send evidence.",
        "The email is three lines: who you are, what the attached report shows and which tools you used, and a request for a short call. Follow up once. Recruiters spend about 6 to 7 seconds on a first resume scan (Ladders eye-tracking study, 2018), so put the report link in the first line. Stu does the slow parts: it finds who is hiring, writes the note from your real work and sends it from your own inbox after you start a campaign."
      ]
    }
  ],
  "method": [
    "This report counts **250 listings** from the Studojo Jobs Index: active listings for India posted between 16 November and 4 December 2026, tagged entry-level or internship, as of our pull on 5 December 2026. A listing counts as MIS executive when its job title matches that role (the most common titles here: \"Mis Executive\", \"Mis Executive / Freshers & Experienced Both\", \"Mis Executive Freshers Experienced Both Skill Hire Network\").",
    "Pay: 90 of 220 entry-level listings (40.9%) state a salary in rupees and 0 of 30 internships (0.0%) state a stipend. We use the top of each stated range, per year for jobs and per month for internships, and leave out listings that state no pay or pay in another currency.",
    "Skills and terms are counted on the 201 listings (80.4%) whose description has at least 200 characters, by keyword match, so one listing can count for several skills (cloud and AI mentions that come from one large employer's standard company description are not counted). The listings come from job boards (Naukri, Shine, LinkedIn, Internshala) and company career pages; the same opening posted in two places can appear twice, and listings that closed before 5 December are not counted.",
    "The sources the index reads change from month to month, so compare shares between editions, not counts. Studojo builds this index for Stu, its AI career agent, to match people to jobs and find who is hiring. The report describes listings, not hires, and 19 days of data is not a trend."
  ],
  "faq": [
    {
      "q": "What does an MIS executive do?",
      "a": "An MIS executive collects a team's data, cleans it and turns it into regular reports for managers, mostly in Excel. In these listings 89.1% of descriptions mention Excel and 15.9% Power BI."
    },
    {
      "q": "Are there MIS jobs for freshers in India?",
      "a": "Yes, though the set is small. The Studojo Jobs Index has 250 MIS listings posted between 16 November and 4 December 2026: 220 jobs and 30 internships. 25.9% of descriptions say freshers, and these are listings we track, not hires."
    },
    {
      "q": "What is the salary for MIS executive jobs?",
      "a": "Only 90 of 220 jobs state pay. 51 of those have a top of range between ₹3 lakh and ₹5 lakh a year and 19 sit in ₹2 to 3 lakh. With so few listings stating pay, treat this as a rough guide to ceilings."
    },
    {
      "q": "Are there MIS analyst jobs for freshers?",
      "a": "Very few under that exact title. MIS Analyst has 3 listings and MIS Specialist 3, against 82 for MIS Executive. If you want analyst work, look at the description for Power BI (15.9%), SQL (7.5%) or Tableau (5.5%) instead of the title."
    },
    {
      "q": "Which skills do I need for an MIS job besides Excel?",
      "a": "Power BI is mentioned most after Excel, in 15.9% of descriptions. Statistics appears in 9.0%, SQL in 7.5%, Tally in 7.0% and Tableau in 5.5%. Typing speed comes up in 9.5%."
    },
    {
      "q": "Can I do an MIS job from home?",
      "a": "Some listings allow it. 28 of 250 listings (11.2%) are marked remote, against 5.1% across the whole index, and 6.5% of descriptions mention work from home."
    }
  ],
  "takeaway": {
    "sub": "What the 250 listings add up to.",
    "items": [
      [
        "Get good at Excel",
        "89.1% of descriptions mention it. Pivot tables and lookups are the daily work."
      ],
      [
        "Add Power BI next",
        "It appears in 15.9% of descriptions, ahead of SQL at 7.5%."
      ],
      [
        "Filter for remote",
        "11.2% of listings are marked remote, more than double the index."
      ],
      [
        "Do not trust an average",
        "Only 90 jobs state pay and no internship states a stipend."
      ],
      [
        "Send a workbook",
        "One real report says more than a line on your resume."
      ]
    ]
  },
  "related": [
    {
      "slug": "warehouse-jobs-for-freshers-india-2026",
      "kicker": "Role",
      "title": "Warehouse Jobs for Freshers 2026"
    },
    {
      "slug": "project-coordinator-jobs-for-freshers-india-2026",
      "kicker": "Role",
      "title": "Project Coordinator Jobs for Freshers 2026"
    },
    {
      "slug": "studojo-jobs-index-december-2026",
      "kicker": "Index",
      "title": "Studojo Jobs Index, December 2026"
    }
  ],
  "dataset": {
    "name": "Studojo Jobs Index, 16 November to 4 December 2026: MIS Executive Jobs for Freshers 2026",
    "description": "250 active entry-level and internship listings for India posted 16 November to 4 December 2026 (MIS executive), with stated pay, locations, skills mentioned and posting days, from the Studojo Jobs Index.",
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
      <StuCta via="report-mis-executive-jobs-for-freshers-india-2026" place="report-end" size="card" title={"Want your Excel work seen by the MIS lead?"} line={"Tell Stu the role, city and pay you want. Stu finds MIS jobs that fit and who is hiring, with a verified work email, and writes a short note from your real work. Nothing goes out until you start a campaign."} />
    </DataReport>
  );
}
