import { StuCta } from "~/components/site-b2c/StuCta";
import { DataReport, dataReportMeta, type DataReportContent } from "~/components/reports/DataReport";

// SEO-DEC (5 Dec 2026): a data report from the Studojo Jobs Index (India listings posted 16 November to 4 December 2026).
// The numbers come from the index pull of 5 Dec; the words passed the bulk content gate (no invented numbers, no retired claims).
const R: DataReportContent = {
  "slug": "iti-jobs-for-freshers-2026",
  "title": "ITI Jobs for Freshers 2026: 1,389 Listings, Trades and Pay",
  "short": "ITI Jobs for Freshers 2026",
  "description": "ITI jobs for freshers: 1,389 listings mention ITI, led by electrician, technician and fitter titles. 631 jobs state pay, with a median of ₹3 lakh a year.",
  "keywords": "iti jobs for freshers, jobs after iti, iti electrician jobs, iti fitter jobs",
  "h1": "ITI Jobs for Freshers in India:",
  "h1em": "What 1,389 Listings Show",
  "sub": "1,389 listings posted between 16 November and 4 December mention ITI. Electrician, technician, fitter and apprentice titles lead, and 881 also mention a diploma. 631 jobs state pay, with a median of ₹3 lakh a year, and Chennai, Bengaluru and Pune have the most.",
  "published": "2026-12-05",
  "scope": "India · ITI",
  "findings": [
    "ITI jobs for freshers appear in **1,389 listings** in the Studojo Jobs Index: 1,189 jobs and 200 internships. Freshers are mentioned in 524 of them (37.7%).",
    "**Electrician is the top title** with 43 listings, followed by Service Engineer (20), Electrical Technician and Technician (19 each) and Fitter (17).",
    "**ITI and diploma are named together.** 881 of these listings (63.4%) also mention a diploma and 222 (16.0%) mention BTech or BE, so the same post is often open to more than one route.",
    "**Pay is stated for just over half of jobs.** 631 jobs (53.1%) give a rupee figure, with a median of ₹3 lakh a year and a middle half of ₹2.4 lakh to ₹3.8 lakh.",
    "**The move that works is going to the person who runs the floor**, the maintenance, production or service manager. Only 116 listings (8.4%) give an email, so Stu finds who hires, verifies their work email and writes a note you send from your own inbox."
  ],
  "stats": [
    {
      "num": "1,389",
      "label": "Listings that mention ITI, 16 Nov to 4 Dec 2026",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "₹3 lakh",
      "label": "Median stated pay a year, from the 631 jobs that state it (53.1%)",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "14.4%",
      "label": "Of these listings are internships",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    }
  ],
  "sections": [
    {
      "title": "Which trades and roles mention ITI?",
      "sub": "Role groups matched on the job title",
      "paras": [
        "ITI jobs for freshers are mostly hands-on technical work. We counted 1,389 listings posted between 16 November and 4 December whose description mentions ITI. That is a mention, not a requirement: many listings name several routes at once. 881 of these (63.4%) also mention a diploma, 222 mention BTech or BE, 119 mention 12th pass and 89 mention 10th pass.",
        "Electrical and electronics engineer is the biggest role group with 109 listings (7.8%), then service engineer with 91 (6.6%). Production and manufacturing has 44, mechanical engineer 39 and maintenance engineer 27. Graduate engineer trainee has 22, technical support 21, customer service 20 and warehouse 17. Lab and quality control and quality engineer have 15 each, and draughtsman 14.",
        "The terms read like factory and field work. Freshers are mentioned in 37.7% of listings and PF, ESI or health insurance in 13.8%. Night or rotational shifts are in 8.6%, and a two-wheeler or driving licence in 7.1% (99 listings), which matters for field service. Targets show up in 10.0% and walk-ins in 67 listings (4.8%)."
      ],
      "chart": {
        "id": "rijff289Terms",
        "kind": "hbar",
        "label": "What the listings say about the job: share that mention each term (1,389 listings with a full description)",
        "labels": [
          "freshers",
          "PF, ESI or health insurance",
          "targets",
          "a certificate",
          "night, rotational, US or UK shifts",
          "a two-wheeler or driving licence",
          "a walk-in",
          "incentives",
          "work from office",
          "immediate joining"
        ],
        "values": [
          37.7,
          13.8,
          10.0,
          8.7,
          8.6,
          7.1,
          4.8,
          4.1,
          3.8,
          2.4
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
            "electrical and electronics engineer",
            "109",
            "7.8%"
          ],
          [
            "service engineer",
            "91",
            "6.6%"
          ],
          [
            "production and manufacturing",
            "44",
            "3.2%"
          ],
          [
            "mechanical engineer",
            "39",
            "2.8%"
          ],
          [
            "maintenance engineer",
            "27",
            "1.9%"
          ],
          [
            "graduate engineer trainee",
            "22",
            "1.6%"
          ],
          [
            "technical support",
            "21",
            "1.5%"
          ],
          [
            "customer service",
            "20",
            "1.4%"
          ],
          [
            "warehouse",
            "17",
            "1.2%"
          ],
          [
            "lab and quality control",
            "15",
            "1.1%"
          ],
          [
            "quality engineer",
            "15",
            "1.1%"
          ],
          [
            "draughtsman",
            "14",
            "1.0%"
          ]
        ],
        "note": "Role groups are matched on the job title; a title can match more than one group, and many titles (associate, executive, trainee) match none."
      },
      "callout": "**Lead:** A two-wheeler licence widens your options for field service roles. Mention it in your first line if you have one."
    },
    {
      "title": "What do ITI electrician and fitter jobs look like?",
      "sub": "Titles exactly as employers wrote them",
      "paras": [
        "Electrician is the top title with 43 listings (3.1%). Service Engineer has 20, Electrical Technician and Technician 19 each, and Fitter 17. CCTV Technician has 15. Field Service Engineer, Machine Operator, ITI Plumber Intern and a graduate, diploma and trade apprentice title have 14 each. Electrical work clearly leads: an electrician trade gives you the most titles to choose from.",
        "Beyond the 17 Fitter titles, look at the production and manufacturing (44), mechanical (39) and maintenance (27) groups, where fitter skills are useful. Some of the 200 internships (14.4%) are apprentice posts, such as the plumber intern and trade apprentice titles in the top ten. 940 different employers posted these listings and the ten biggest hold 12.3%, so no one employer dominates.",
        "The skills list is short. Communication skills appear in 26.1% of listings, far below the 58.1% across the whole index, which suggests these listings describe the trade more than soft skills. English is in 10.6%, Hindi in 5.0% and Excel in 4.6%. Tamil shows up in 61 listings (4.4%) and SAP in 1.2%."
      ],
      "chart": {
        "id": "rijff289Skills",
        "kind": "hbar",
        "label": "Share of listings that mention each skill (1,389 listings with a full description)",
        "labels": [
          "communication skills",
          "English",
          "Hindi",
          "Excel",
          "SAP",
          "CRM tools (Salesforce, HubSpot or similar)",
          "calling or telecalling",
          "negotiation",
          "Tally",
          "cloud (AWS, Azure, GCP)"
        ],
        "values": [
          26.1,
          10.6,
          5.0,
          4.6,
          1.2,
          0.8,
          0.7,
          0.6,
          0.4,
          0.4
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
            "Electrician",
            "43"
          ],
          [
            "Service Engineer",
            "20"
          ],
          [
            "Electrical Technician",
            "19"
          ],
          [
            "Technician",
            "19"
          ],
          [
            "Fitter",
            "17"
          ],
          [
            "Cctv Technician",
            "15"
          ],
          [
            "Field Service Engineer",
            "14"
          ],
          [
            "Graduate, Diploma & Trade Apprentice",
            "14"
          ],
          [
            "Machine Operator",
            "14"
          ],
          [
            "Iti Plumber Intern",
            "14"
          ]
        ],
        "note": "Titles exactly as employers wrote them. 940 different employers posted these listings, and 0.0% of listings do not name the employer."
      }
    },
    {
      "title": "Where are the ITI jobs?",
      "sub": "Top cities in the slice",
      "paras": [
        "Chennai has the most with 159 listings (11.4%), then Bengaluru with 132 (9.5%) and Pune with 118 (8.5%). Ahmedabad has 86 (6.2%), Mumbai 77, Hyderabad 63 and Delhi 57. Coimbatore has 31, Kolkata 25 and Kochi 24. A listing can name more than one city, and 83 name none. Chennai alone has more than twice as many as Mumbai in this slice.",
        "This map is different from the whole index. Mumbai is second overall but fifth here, while Pune and Ahmedabad rank higher than they do overall. Coimbatore and Kochi make the top ten, which they do not across the index. If you hold an ITI and can move, Chennai, Pune and Ahmedabad deserve a look alongside your home city.",
        "This is on-site work. Only 7 listings (0.5%) are marked remote and 3 mention work from home. Where we found them: company career sites and ATS pages carried 43.4%, Naukri 36.8%, Shine 9.3% and LinkedIn 9.1%. That is only where these listings live, not a ranking, but it means the careers pages of plants and service firms near you are worth checking."
      ],
      "chart": {
        "id": "rijff289Cities",
        "kind": "hbar",
        "label": "Where the listings are: top cities (Studojo Jobs Index, 16 Nov to 4 Dec 2026, n=1,389)",
        "labels": [
          "Chennai",
          "Bengaluru",
          "Pune",
          "Ahmedabad",
          "Mumbai",
          "Hyderabad",
          "Delhi",
          "Coimbatore",
          "Kolkata",
          "Kochi"
        ],
        "values": [
          159,
          132,
          118,
          86,
          77,
          63,
          57,
          31,
          25,
          24
        ],
        "unit": "listings"
      }
    },
    {
      "title": "What is the salary for ITI freshers?",
      "sub": "631 jobs state pay in rupees",
      "paras": [
        "The median stated salary is ₹3 lakh a year, and the middle half runs from ₹2.4 lakh to ₹3.8 lakh. That is the top of each stated range for the 631 jobs (53.1%) that give a rupee figure, a higher share than the 30.5% across the whole index. The index median is ₹3.6 lakh, so expect a little less at the start.",
        "₹3 to 5 lakh holds 302 jobs (47.9%) and ₹2 to 3 lakh holds 231 (36.6%). ₹5 to 8 lakh has 51 (8.1%) and under ₹2 lakh has 40 (6.3%). Only 7 jobs state more than ₹8 lakh, so the range for a fresher is narrow and fairly predictable. Treat any offer far above it with care and ask for the fixed part.",
        "Only 9 of the 200 internships (4.5%) state a stipend, too few to call any figure typical, so ask directly. For a job, ask for the fixed monthly pay, how overtime is paid, the shift pattern and whether PF and ESI are paid: 191 listings (13.8%) mention PF, ESI or health insurance. Get the answers in writing before you join."
      ],
      "chart": {
        "id": "rijff289Pay",
        "kind": "bar",
        "label": "Stated salary, top of range, per year (631 jobs that state pay in rupees)",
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
          40,
          231,
          302,
          51,
          5,
          2,
          0
        ],
        "unit": "listings"
      },
      "callout": "**Lead:** Ask how overtime is paid. On shift and maintenance work it can change what you take home."
    },
    {
      "title": "What jobs can you get after ITI?",
      "sub": "Who to approach and what to show",
      "paras": [
        "Approach the person who runs the work. For electrician and maintenance roles, that is the maintenance manager or the plant's electrical in-charge. For service engineer and field roles, the service manager or branch service head. For production and fitter roles, the production supervisor or shop floor manager. Only 116 listings (8.4%) put an email in the description, so you will often need to find the name, or walk in.",
        "Show proof of hands-on work. Two or three clear photos of wiring, a panel, a fitting job or a machine you worked on during your ITI or apprenticeship say more than a long resume. Add your trade, your NCVT or SCVT certificate and any licence you hold. Keep the message to three lines: your trade and city, what you attached, and when you can start.",
        "Follow up once, then stop. Never pay a fee to be hired: 3 listings mention a registration, training or deposit fee, and that is a red flag. If you use email, Stu does the slow parts: it finds who is hiring, verifies their work email and writes a short note you send from your own inbox. It does not mass apply."
      ]
    }
  ],
  "method": [
    "This report counts **1,389 listings** from the Studojo Jobs Index: active listings for India posted between 16 November and 4 December 2026, tagged entry-level or internship, as of our pull on 5 December 2026. A listing counts when its description (200 or more characters) mentions ITI, by keyword match.",
    "Pay: 631 of 1,189 entry-level listings (53.1%) state a salary in rupees and 9 of 200 internships (4.5%) state a stipend. We use the top of each stated range, per year for jobs and per month for internships, and leave out listings that state no pay or pay in another currency.",
    "Skills and terms are counted on the 1,389 listings (100.0%) whose description has at least 200 characters, by keyword match, so one listing can count for several skills (cloud and AI mentions that come from one large employer's standard company description are not counted). The listings come from job boards (Naukri, Shine, LinkedIn, Internshala) and company career pages; the same opening posted in two places can appear twice, and listings that closed before 5 December are not counted.",
    "The sources the index reads change from month to month, so compare shares between editions, not counts. Studojo builds this index for Stu, its AI career agent, to match people to jobs and find who is hiring. The report describes listings, not hires, and 19 days of data is not a trend."
  ],
  "faq": [
    {
      "q": "What are the jobs after ITI for freshers?",
      "a": "Electrical and electronics roles lead with 109 listings, then service engineer (91), production and manufacturing (44), mechanical (39) and maintenance (27). Electrician is the most common single title, with 43 listings."
    },
    {
      "q": "Are there ITI electrician jobs for freshers?",
      "a": "Yes. Electrician is the top title with 43 listings, and Electrical Technician has 19. The electrical and electronics group has 109 listings in all, and freshers are mentioned in 37.7% of ITI listings."
    },
    {
      "q": "Are there ITI fitter jobs?",
      "a": "Yes, but fewer. Fitter has 17 listings by exact title. Look also at production and manufacturing (44), mechanical (39) and maintenance (27) roles, and at Machine Operator (14)."
    },
    {
      "q": "What is the salary for ITI freshers?",
      "a": "Among 631 jobs that state pay, the median is ₹3 lakh a year and the middle half runs from ₹2.4 lakh to ₹3.8 lakh. That is the top of each stated range, so ask for the fixed monthly amount."
    },
    {
      "q": "Do ITI jobs also accept a diploma?",
      "a": "Often, yes. 881 of the 1,389 ITI listings (63.4%) also mention a diploma, so the same post is frequently open to both. Show your hands-on trade skill to stand out."
    },
    {
      "q": "Which city has the most ITI jobs?",
      "a": "Chennai, with 159 listings. Bengaluru has 132, Pune 118 and Ahmedabad 86. Only 7 listings are marked remote."
    }
  ],
  "takeaway": {
    "sub": "What to remember about ITI jobs for freshers",
    "items": [
      [
        "Electrical trades lead",
        "Electrician is the top title with 43 listings, and the electrical group has 109."
      ],
      [
        "Diploma holders apply too",
        "63.4% of ITI listings also mention a diploma."
      ],
      [
        "Pay is often stated",
        "631 jobs (53.1%) give a figure, with a median of ₹3 lakh a year."
      ],
      [
        "Chennai, Bengaluru, Pune",
        "They have the most listings, and almost none are remote."
      ],
      [
        "Show your hands-on work",
        "Send photos of real jobs to the maintenance or service manager."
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
    "name": "Studojo Jobs Index, 16 November to 4 December 2026: ITI Jobs for Freshers 2026",
    "description": "1,389 active entry-level and internship listings for India posted 16 November to 4 December 2026 (ITI), with stated pay, locations, skills mentioned and posting days, from the Studojo Jobs Index.",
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
      <StuCta via="report-iti-jobs-for-freshers-2026" place="report-end" size="card" title={"Want to reach the manager hiring ITI freshers?"} line={"Tell Stu your trade, the city and the pay you want. Stu finds who is hiring, verifies their work email and writes a short note. Nothing goes out until you start a campaign."} />
    </DataReport>
  );
}
