import { StuCta } from "~/components/site-b2c/StuCta";
import { DataReport, dataReportMeta, type DataReportContent } from "~/components/reports/DataReport";

// SEO-DEC (5 Dec 2026): a data report from the Studojo Jobs Index (India listings posted 16 November to 4 December 2026).
// The numbers come from the index pull of 5 Dec; the words passed the bulk content gate (no invented numbers, no retired claims).
const R: DataReportContent = {
  "slug": "jobs-for-bsc-freshers-2026",
  "title": "Jobs for BSc Freshers 2026: 2,001 Listings, From Labs to Code",
  "short": "Jobs for BSc Freshers 2026",
  "description": "Jobs for BSc freshers: 2,001 listings mention BSc. 616 jobs state pay, with a median of ₹3.8 lakh a year. Medical coding, lab and tech roles lead.",
  "keywords": "jobs for bsc freshers, jobs after bsc, bsc fresher jobs, bsc graduate jobs",
  "h1": "Jobs for BSc Freshers in India:",
  "h1em": "What 2,001 Listings Show",
  "sub": "2,001 listings posted between 16 November and 4 December mention BSc. Nursing leads with 276, but BSc Nursing is a different degree from a BSc in science. Medical coding, lab and tech roles follow, and 616 jobs state pay, with a median of ₹3.8 lakh a year.",
  "published": "2026-12-05",
  "scope": "India · BSc",
  "findings": [
    "Jobs for BSc freshers appear in **2,001 listings** in the Studojo Jobs Index: 1,691 jobs and 310 internships. Freshers are mentioned in 943 of them (47.1%).",
    "**Nursing is the biggest group, and it is a different degree.** 276 listings (13.8%) are nursing roles such as Staff Nurse (75 listings), which need a nursing qualification, not a BSc in physics, chemistry or biology.",
    "**For a science BSc, healthcare support and labs lead.** Medical coding has 131 listings (6.5%), lab and quality control 112 (5.6%), and web development, testing and front-end roles add 55, 45 and 41.",
    "**Pay is stated for about a third of jobs.** 616 jobs (36.4%) give a rupee figure, with a median of ₹3.8 lakh a year, and 378 of them (61.4%) sit in the ₹3 to 5 lakh band.",
    "**The move that works is emailing the person who runs the lab, team or project.** 224 listings (11.2%) include an email; for the rest, Stu finds who is hiring, verifies their work email and writes a note you send from your own inbox."
  ],
  "stats": [
    {
      "num": "2,001",
      "label": "Listings that mention BSc, 16 Nov to 4 Dec 2026",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "₹3.8 lakh",
      "label": "Median stated pay a year, from the 616 jobs that state it (36.4%)",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "15.0%",
      "label": "Of listings with a full description ask for Excel",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    }
  ],
  "sections": [
    {
      "title": "What BSc fresher jobs are in the listings?",
      "sub": "Role groups matched on the job title",
      "paras": [
        "Jobs for BSc freshers cover healthcare, labs, tech and sales. We counted 2,001 listings posted between 16 November and 4 December whose description mentions BSc. That is a mention, not a requirement: most of these listings name several degrees at once. 803 also mention BTech, BE or computer science, 532 mention MSc, 444 BCA and 421 BCom, and 164 simply say any graduate.",
        "Nursing is the biggest role group with 276 listings (13.8%). Medical coding has 131 (6.5%) and lab and quality control 112 (5.6%). Customer service and HR have 79 and 78. Web development has 55, QA and software testing 45, and front-end developer and field sales 41 each. Business development has 39, and technical support and clinical research and pharmacovigilance have 35 each.",
        "The split is 1,691 jobs and 310 internships, so 15.5% are internships, close to the 14.3% across the whole index. The internships that reach the top titles are tech, data and HR roles: Full Stack Web Developer Intern, Data Analyst Intern and Hr Intern. If you want a first step into tech with a BSc, internships are where these titles sit."
      ],
      "chart": {
        "id": "rjfbf288Mix",
        "kind": "doughnut",
        "label": "Full-time entry-level jobs vs internships (Studojo Jobs Index, 16 Nov to 4 Dec 2026, n=2,001)",
        "labels": [
          "Entry-level jobs",
          "Internships"
        ],
        "values": [
          1691,
          310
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
            "nursing",
            "276",
            "13.8%"
          ],
          [
            "medical coding",
            "131",
            "6.5%"
          ],
          [
            "lab and quality control",
            "112",
            "5.6%"
          ],
          [
            "customer service",
            "79",
            "3.9%"
          ],
          [
            "HR",
            "78",
            "3.9%"
          ],
          [
            "web-dev",
            "55",
            "2.7%"
          ],
          [
            "QA and software testing",
            "45",
            "2.2%"
          ],
          [
            "front-end developer",
            "41",
            "2.0%"
          ],
          [
            "field sales",
            "41",
            "2.0%"
          ],
          [
            "business development",
            "39",
            "1.9%"
          ],
          [
            "technical support",
            "35",
            "1.7%"
          ],
          [
            "clinical research and pharmacovigilance",
            "35",
            "1.7%"
          ]
        ],
        "note": "Role groups are matched on the job title; a title can match more than one group, and many titles (associate, executive, trainee) match none."
      },
      "callout": "**Lead:** BSc Nursing and a BSc in science lead to different jobs. Skip the nursing titles if you studied science."
    },
    {
      "title": "Why do nursing titles show up in BSc jobs?",
      "sub": "Titles exactly as employers wrote them",
      "paras": [
        "Staff Nurse is the top title with 75 listings (3.7%). Staff Nurse-Anm has 20, Nurse 15 and a second staff nurse title 7. They count here because the description mentions BSc, which in a nursing listing points to BSc Nursing. BSc Nursing is a separate professional degree from a BSc in science, and nursing jobs need a nursing qualification. If you studied physics, chemistry, maths or biology, these are not your jobs.",
        "The rest of the top ten is the real list for a science or computer science BSc. Full Stack Web Developer Intern has 15 listings and Data Analyst Intern 13. Business Development Executive has 10, a pharmacovigilance associate title for freshers 9, and Chemist and Hr Intern 8 each. 1,130 different employers posted these listings, and the ten biggest hold 18.3%, so no single employer sets the market.",
        "Communication skills appear in 56.8% of listings, English in 19.8% and Excel in 15.0%. Then come the technical asks: Python in 7.1%, SQL and JavaScript, React or Node in 5.7% each, cloud in 5.1% and statistics in 4.7%. Python is mentioned more than twice as often here as across the whole index (3.1%), so a maths, statistics or computer science BSc with Python has a real edge."
      ],
      "chart": {
        "id": "rjfbf288Skills",
        "kind": "hbar",
        "label": "Share of listings that mention each skill (2,001 listings with a full description)",
        "labels": [
          "communication skills",
          "English",
          "Excel",
          "Python",
          "Hindi",
          "JavaScript, React or Node",
          "SQL",
          "negotiation",
          "CRM tools (Salesforce, HubSpot or similar)",
          "cloud (AWS, Azure, GCP)"
        ],
        "values": [
          56.8,
          19.8,
          15.0,
          7.1,
          5.7,
          5.7,
          5.7,
          5.5,
          5.3,
          5.1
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
            "Staff Nurse",
            "75"
          ],
          [
            "Staff Nurse-Anm",
            "20"
          ],
          [
            "Nurse",
            "15"
          ],
          [
            "Full Stack Web Developer Intern",
            "15"
          ],
          [
            "Data Analyst Intern",
            "13"
          ],
          [
            "Business Development Executive",
            "10"
          ],
          [
            "Associate Pharmacovigilance - Freshers",
            "9"
          ],
          [
            "Chemist",
            "8"
          ],
          [
            "Hr Intern",
            "8"
          ],
          [
            "Staff Nurse - Nursing",
            "7"
          ]
        ],
        "note": "Titles exactly as employers wrote them. 1,130 different employers posted these listings, and 0.0% of listings do not name the employer."
      }
    },
    {
      "title": "Where are the BSc graduate jobs?",
      "sub": "Top cities in the slice",
      "paras": [
        "Chennai leads with 325 listings (16.2%), well ahead of its 6.6% share of the whole index. Bengaluru has 231 (11.5%) and Mumbai 225 (11.2%). Hyderabad has 141, Pune 114 and Delhi 93. Ahmedabad has 71, Gurugram 57, Coimbatore 56 and Noida 54. A listing can name more than one city, and 244 name none.",
        "Tamil Nadu stands out. Chennai is first, Coimbatore makes the top ten, and Tamil is mentioned in 100 listings (5.0%), against 2.7% across the index. Hyderabad's 7.0% share also sits above its 6.1% overall. If you are in the south and open to a lab, coding or pharma support role, start your search in these cities.",
        "127 listings (6.3%) are marked remote. Where we found them: Naukri carried 33.8%, company career sites and ATS pages 26.9%, LinkedIn 18.3% and Shine 17.4%. That is only where these listings live, not a ranking. Walk-ins are mentioned in 207 listings (10.3%), so watch for walk-in dates in your city and carry printed copies of your marks."
      ],
      "chart": {
        "id": "rjfbf288Cities",
        "kind": "hbar",
        "label": "Where the listings are: top cities (Studojo Jobs Index, 16 Nov to 4 Dec 2026, n=2,001)",
        "labels": [
          "Chennai",
          "Bengaluru",
          "Mumbai",
          "Hyderabad",
          "Pune",
          "Delhi",
          "Ahmedabad",
          "Gurugram",
          "Coimbatore",
          "Noida"
        ],
        "values": [
          325,
          231,
          225,
          141,
          114,
          93,
          71,
          57,
          56,
          54
        ],
        "unit": "listings"
      }
    },
    {
      "title": "What do BSc freshers get paid?",
      "sub": "616 jobs state pay in rupees",
      "paras": [
        "The median stated salary is ₹3.8 lakh a year (₹3,75,000), and the middle half runs from ₹3 lakh to ₹4.8 lakh. That is the top of each stated range for the 616 jobs (36.4%) that give a rupee figure. The other 63.6% do not state pay, so use this as a guide. Across the whole index the median is ₹3.6 lakh.",
        "Pay here is tightly bunched. ₹3 to 5 lakh holds 378 jobs (61.4%). ₹2 to 3 lakh has 115 (18.7%) and ₹5 to 8 lakh has 71 (11.5%). Under ₹2 lakh has 38 (6.2%), and ₹8 to 12 lakh has 9. Only 5 jobs state more than that. If an offer sits far above this band, ask what part of it is fixed.",
        "Internships almost never state a stipend: only 9 of 310 (2.9%) do, so the ₹12,000 a month median from those 9 says little. Ask for the fixed monthly pay, the shift and any bond before you accept. 11 listings mention a bond or service agreement and 17 say unpaid, so read the terms on every internship offer."
      ],
      "chart": {
        "id": "rjfbf288Pay",
        "kind": "bar",
        "label": "Stated salary, top of range, per year (616 jobs that state pay in rupees)",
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
          38,
          115,
          378,
          71,
          9,
          3,
          2
        ],
        "unit": "listings"
      },
      "callout": "**Lead:** ₹3.8 lakh a year is the top of stated ranges. Ask what the fixed monthly pay is."
    },
    {
      "title": "What jobs can you get after BSc?",
      "sub": "Who to email and what to send",
      "paras": [
        "Choose a lane before you write to anyone. With a biology, chemistry or microbiology BSc, the lab and quality control, medical coding and pharmacovigilance groups fit, and you email the QC manager, the lab head or the coding team lead. With maths, statistics or computer science, aim at data, testing and web roles and email the analytics lead or the engineering manager.",
        "Send one small piece of real work. For a lab role, a one-page summary of a practical you ran, with the method and result. For medical coding, a short note on the anatomy and terminology you know well. For data or web, one small project with its code, and nothing else. The email is three lines: your BSc subject and city, what you attached, and one question about the team.",
        "Follow up once after a few days, then stop. 224 listings (11.2%) put an email in the description, more than the 7.3% across the index, so check before you hunt for one. For the rest, Stu does the slow parts: it finds who is hiring, verifies their work email and writes a personal note you send from your own inbox. It does not mass apply."
      ]
    }
  ],
  "method": [
    "This report counts **2,001 listings** from the Studojo Jobs Index: active listings for India posted between 16 November and 4 December 2026, tagged entry-level or internship, as of our pull on 5 December 2026. A listing counts when its description (200 or more characters) mentions BSc, by keyword match.",
    "Pay: 616 of 1,691 entry-level listings (36.4%) state a salary in rupees and 9 of 310 internships (2.9%) state a stipend. We use the top of each stated range, per year for jobs and per month for internships, and leave out listings that state no pay or pay in another currency.",
    "Skills and terms are counted on the 2,001 listings (100.0%) whose description has at least 200 characters, by keyword match, so one listing can count for several skills (cloud and AI mentions that come from one large employer's standard company description are not counted). The listings come from job boards (Naukri, LinkedIn, Shine, Internshala) and company career pages; the same opening posted in two places can appear twice, and listings that closed before 5 December are not counted.",
    "The sources the index reads change from month to month, so compare shares between editions, not counts. Studojo builds this index for Stu, its AI career agent, to match people to jobs and find who is hiring. The report describes listings, not hires, and 19 days of data is not a trend."
  ],
  "faq": [
    {
      "q": "Which jobs after BSc have the most listings?",
      "a": "Nursing has 276 listings, but those are for nursing graduates. For a BSc in science, medical coding (131), lab and quality control (112), HR (78) and web development (55) lead, with testing and front-end roles close behind."
    },
    {
      "q": "Is BSc Nursing the same as a BSc?",
      "a": "No. BSc Nursing is a separate professional degree, and nursing jobs need a nursing qualification. Titles such as Staff Nurse (75 listings) appear in this report because their descriptions mention BSc, so a science graduate should skip them."
    },
    {
      "q": "What is the salary for BSc freshers?",
      "a": "Among 616 jobs that state pay, the median is ₹3.8 lakh a year and the middle half is ₹3 lakh to ₹4.8 lakh. That is the top of each stated range, and 63.6% of jobs do not state pay."
    },
    {
      "q": "Are there BSc graduate jobs in IT and data?",
      "a": "Yes, some. Web development has 55 listings, QA and software testing 45, front-end developer 41 and technical support 35. Python is mentioned in 7.1% of these listings and SQL in 5.7%."
    },
    {
      "q": "Which city has the most BSc fresher jobs?",
      "a": "Chennai, with 325 listings (16.2%). Bengaluru has 231, Mumbai 225 and Hyderabad 141, and Coimbatore makes the top ten with 56."
    },
    {
      "q": "Can a BSc fresher get a job without experience?",
      "a": "Yes. 943 listings (47.1%) mention freshers, against 27.0% across the whole index. Walk-ins appear in 207 listings, so watch for dates near you."
    }
  ],
  "takeaway": {
    "sub": "What to remember about jobs for BSc freshers",
    "items": [
      [
        "Nursing is a different degree",
        "276 nursing listings mention BSc, and they are for nursing graduates."
      ],
      [
        "Labs and coding lead for science",
        "Medical coding has 131 listings and lab and quality control 112."
      ],
      [
        "Python is an edge",
        "Mentioned in 7.1% of these listings, against 3.1% across the index."
      ],
      [
        "Chennai is first",
        "325 listings, with Coimbatore also in the top ten."
      ],
      [
        "Email the team lead",
        "Send one real piece of work and follow up once."
      ]
    ]
  },
  "related": [
    {
      "slug": "jobs-for-diploma-holders-2026",
      "kicker": "Degree",
      "title": "Jobs for Diploma Holders 2026"
    },
    {
      "slug": "fresher-salary-india-2026",
      "kicker": "Data",
      "title": "Fresher Salary in India 2026"
    },
    {
      "slug": "studojo-jobs-index-december-2026",
      "kicker": "Index",
      "title": "Studojo Jobs Index, December 2026"
    }
  ],
  "dataset": {
    "name": "Studojo Jobs Index, 16 November to 4 December 2026: Jobs for BSc Freshers 2026",
    "description": "2,001 active entry-level and internship listings for India posted 16 November to 4 December 2026 (BSc), with stated pay, locations, skills mentioned and posting days, from the Studojo Jobs Index.",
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
      <StuCta via="report-jobs-for-bsc-freshers-2026" place="report-end" size="card" title={"Want to email the lab or team lead hiring BSc freshers?"} line={"Tell Stu your BSc subject, the city and the pay you want. Stu finds who is hiring, verifies their work email and writes a personal note. Nothing goes out until you start a campaign."} />
    </DataReport>
  );
}
