import { StuCta } from "~/components/site-b2c/StuCta";
import { DataReport, dataReportMeta, type DataReportContent } from "~/components/reports/DataReport";

// SEO-DEC (5 Dec 2026): a data report from the Studojo Jobs Index (India listings posted 16 November to 4 December 2026).
// The numbers come from the index pull of 5 Dec; the words passed the bulk content gate (no invented numbers, no retired claims).
const R: DataReportContent = {
  "slug": "jobs-for-diploma-holders-2026",
  "title": "Jobs for Diploma Holders 2026: 8,161 Listings, Roles and Pay",
  "short": "Jobs for Diploma Holders 2026",
  "description": "Jobs for diploma holders: 8,161 listings mention a diploma. 2,208 jobs state pay, with a median of ₹3 lakh a year. See roles, cities and next steps.",
  "keywords": "jobs for diploma holders, diploma jobs for freshers, jobs after diploma, diploma engineering jobs for freshers",
  "h1": "Jobs for Diploma Holders in India:",
  "h1em": "What 8,161 Listings Show",
  "sub": "8,161 listings posted between 16 November and 4 December mention a diploma, more than any other qualification we track. Hotel and hospitality, warehouse and engineering roles lead. 2,208 jobs state pay, with a median of ₹3 lakh a year.",
  "published": "2026-12-05",
  "scope": "India · a diploma",
  "findings": [
    "Jobs for diploma holders appear in **8,161 listings** in the Studojo Jobs Index, and 7,473 of them are full-time jobs. More listings mention a diploma than BTech (7,434) or 12th pass (5,653).",
    "**Hospitality leads the role groups.** Hotel and hospitality has 626 listings (7.7%), warehouse 385 and customer service 312, while five engineering groups each have between 184 and 245.",
    "**Pay is stated for fewer than a third of jobs.** 2,208 jobs (29.5%) give a rupee figure, with a median of ₹3 lakh a year and a middle half of ₹2.5 lakh to ₹4 lakh.",
    "**Chennai punches above its weight.** Mumbai has 903 listings and Bengaluru 872, but Chennai's 757 are 9.3% of the slice, against 6.6% across the whole index. Only 130 are marked remote.",
    "**The move that works is emailing the person who runs the work.** Only 612 listings (7.5%) give an email address, so Stu finds who is hiring, verifies their work email and writes a note you send from your own inbox."
  ],
  "stats": [
    {
      "num": "8,161",
      "label": "Listings that mention a diploma, 16 Nov to 4 Dec 2026",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "₹3 lakh",
      "label": "Median stated pay a year, from the 2,208 jobs that state it (29.5%)",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "11.9%",
      "label": "Of listings with a full description ask for Excel",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    }
  ],
  "sections": [
    {
      "title": "Which roles mention a diploma?",
      "sub": "Role groups matched on the job title",
      "paras": [
        "Jobs for diploma holders are spread wider than most people expect. We counted 8,161 listings posted between 16 November and 4 December whose description mentions a diploma. That is a mention, not a requirement: many listings name several qualifications at once. 1,403 of these also mention BTech, BE or computer science, 881 mention ITI and 409 say any graduate. So read each listing for what it actually asks before you rule yourself in or out.",
        "Hotel and hospitality is the biggest role group with 626 listings (7.7%), then warehouse with 385 (4.7%) and customer service with 312 (3.8%). Engineering comes next as five separate groups: electrical and electronics with 245, mechanical with 243, design engineer and CAD with 191, service engineer with 186 and civil with 184. Front office and reception has 234, chef and kitchen 182, and interior designer and admin executive have 151 each.",
        "The word diploma covers very different courses, and the table shows it. A polytechnic engineering diploma, a hotel management diploma and a design diploma lead to different jobs, different employers and different first emails. The slice is mostly full-time work: 7,473 jobs and 688 internships, so only 8.4% are internships, against 14.3% across the whole index."
      ],
      "chart": {
        "id": "rjfdh286Mix",
        "kind": "doughnut",
        "label": "Full-time entry-level jobs vs internships (Studojo Jobs Index, 16 Nov to 4 Dec 2026, n=8,161)",
        "labels": [
          "Entry-level jobs",
          "Internships"
        ],
        "values": [
          7473,
          688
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
            "hotel and hospitality",
            "626",
            "7.7%"
          ],
          [
            "warehouse",
            "385",
            "4.7%"
          ],
          [
            "customer service",
            "312",
            "3.8%"
          ],
          [
            "electrical and electronics engineer",
            "245",
            "3.0%"
          ],
          [
            "mechanical engineer",
            "243",
            "3.0%"
          ],
          [
            "front office and reception",
            "234",
            "2.9%"
          ],
          [
            "design engineer and CAD",
            "191",
            "2.3%"
          ],
          [
            "service engineer",
            "186",
            "2.3%"
          ],
          [
            "civil engineer",
            "184",
            "2.3%"
          ],
          [
            "chef and kitchen",
            "182",
            "2.2%"
          ],
          [
            "interior designer",
            "151",
            "1.9%"
          ],
          [
            "admin executive",
            "151",
            "1.9%"
          ]
        ],
        "note": "Role groups are matched on the job title; a title can match more than one group, and many titles (associate, executive, trainee) match none."
      },
      "callout": "**Lead:** Search by your stream, such as mechanical, hotel management or interior design, not by the word diploma alone."
    },
    {
      "title": "What job titles do diploma holders see?",
      "sub": "Titles exactly as employers wrote them",
      "paras": [
        "Picker / Packer is the single biggest title with 361 listings (4.4%), far ahead of the rest. After it come Interior Designer with 78, Front Office Executive with 60, and Front Office Associate and Graphic Designer with 57 each. Service Engineer and Sales Associate have 41 each, Public Health Pharmacist 40, Sales Engineer 38 and Sales Executive 32. Warehouse, front desk, design, pharmacy and engineering all sit inside one top ten.",
        "No single employer sets this market. 4,850 different employers posted these listings and the ten biggest hold 17.5% of them. If you hold a design diploma, note two numbers: 789 listings (9.7%) mention a portfolio and 338 (4.1%) mention Adobe tools. For design roles, the work you can show matters more than the certificate.",
        "The skills list is short and practical. Communication skills appear in 59.0% of listings, English in 15.8% and Excel in 11.9%. CRM tools are in 6.9%, negotiation in 6.0% and Hindi in 5.1%. Tamil shows up in 313 listings (3.8%), above its 2.7% across the whole index, which matches Chennai's strong place in the city chart below."
      ],
      "chart": {
        "id": "rjfdh286Skills",
        "kind": "hbar",
        "label": "Share of listings that mention each skill (8,161 listings with a full description)",
        "labels": [
          "communication skills",
          "English",
          "Excel",
          "CRM tools (Salesforce, HubSpot or similar)",
          "negotiation",
          "Hindi",
          "social media",
          "Adobe tools (Photoshop, Illustrator)",
          "calling or telecalling",
          "cloud (AWS, Azure, GCP)"
        ],
        "values": [
          59.0,
          15.8,
          11.9,
          6.9,
          6.0,
          5.1,
          4.3,
          4.1,
          3.9,
          1.5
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
            "Picker / Packer",
            "361"
          ],
          [
            "Interior Designer",
            "78"
          ],
          [
            "Front Office Executive",
            "60"
          ],
          [
            "Front Office Associate",
            "57"
          ],
          [
            "Graphic Designer",
            "57"
          ],
          [
            "Service Engineer",
            "41"
          ],
          [
            "Sales Associate",
            "41"
          ],
          [
            "Public Health Pharmacist",
            "40"
          ],
          [
            "Sales Engineer",
            "38"
          ],
          [
            "Sales Executive",
            "32"
          ]
        ],
        "note": "Titles exactly as employers wrote them. 4,850 different employers posted these listings, and 0.0% of listings do not name the employer."
      }
    },
    {
      "title": "Where are the diploma jobs for freshers?",
      "sub": "Top cities in the slice",
      "paras": [
        "Mumbai has the most listings with 903 (11.1%), then Bengaluru with 872 (10.7%) and Chennai with 757 (9.3%). Pune has 532, Delhi 427, Ahmedabad 397 and Hyderabad 370. Gurugram, Noida and Kolkata close the top ten with 227, 215 and 192. A listing can name more than one city, and 550 name none.",
        "Two cities do better here than across the index. Chennai holds 9.3% of diploma listings against 6.6% of all listings, and Ahmedabad 4.9% against 3.9%. Hyderabad goes the other way, with 4.5% here against 6.1% overall. If you hold an engineering diploma and can move, those two cities deserve a closer look before you settle on the biggest metros.",
        "Most of this work happens in person. Only 130 listings (1.6%) are marked remote, against 5.1% across the whole index. Where we found them: company career sites and ATS pages carried 31.4%, LinkedIn 29.2%, Naukri 26.0% and Shine 11.3%. That is only where these listings live, not a ranking, but it means an employer's own careers page is worth checking."
      ],
      "chart": {
        "id": "rjfdh286Cities",
        "kind": "hbar",
        "label": "Where the listings are: top cities (Studojo Jobs Index, 16 Nov to 4 Dec 2026, n=8,161)",
        "labels": [
          "Mumbai",
          "Bengaluru",
          "Chennai",
          "Pune",
          "Delhi",
          "Ahmedabad",
          "Hyderabad",
          "Gurugram",
          "Noida",
          "Kolkata"
        ],
        "values": [
          903,
          872,
          757,
          532,
          427,
          397,
          370,
          227,
          215,
          192
        ],
        "unit": "listings"
      }
    },
    {
      "title": "What is the salary for diploma holders?",
      "sub": "2,208 jobs state pay in rupees",
      "paras": [
        "The median stated salary is ₹3 lakh a year, and the middle half runs from ₹2.5 lakh to ₹4 lakh. That is the top of each stated range, for the 2,208 jobs (29.5%) that give a rupee figure. The other 70.5% do not state pay at all, so treat these numbers as a guide, not a promise. Across the whole index the median is ₹3.6 lakh.",
        "Most stated pay sits in two bands. ₹3 to 5 lakh has 979 jobs (44.3%) and ₹2 to 3 lakh has 781 (35.4%). ₹5 to 8 lakh has 276 (12.5%), and under ₹2 lakh has 119 (5.4%). Higher pay is rare: 28 jobs state ₹8 to 12 lakh, 17 state ₹12 to 20 lakh and 8 state more.",
        "Internships rarely state a stipend. Only 24 of the 688 internships (3.5%) give a rupee figure, with a median of ₹16,667 a month, too few to call typical. Before you accept anything, ask for the fixed monthly amount and whether PF or ESI is paid: 1,001 listings (12.3%) mention PF, ESI or health insurance, and 29 mention a bond or service agreement."
      ],
      "chart": {
        "id": "rjfdh286Pay",
        "kind": "bar",
        "label": "Stated salary, top of range, per year (2,208 jobs that state pay in rupees)",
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
          119,
          781,
          979,
          276,
          28,
          17,
          8
        ],
        "unit": "listings"
      },
      "callout": "**Lead:** ₹3 lakh a year is the top of stated ranges. Ask what lands in your account each month."
    },
    {
      "title": "What jobs can you get after a diploma?",
      "sub": "Who to email and what to send",
      "paras": [
        "Pick the role group that matches your course, then email the person who runs that work. For an engineering diploma, that is the maintenance, production or service manager. For hotel management, the front office manager or the executive chef. For a design diploma, the studio lead or design head. Only 612 listings (7.5%) put an email address in the description, so you will usually need to find the name yourself.",
        "Send one piece of proof. A mechanical or civil diploma holder can attach one clean drawing from a college project with a line on what it shows. A hotel management graduate can write a short note on how they would run a busy check-in. A design graduate sends two portfolio pieces, not twenty. The email is three lines: your course and city, what you attached, and one question about the role.",
        "Follow up once after a few days, then stop. Freshers are mentioned in 2,376 listings (29.1%) and walk-ins in 411, so a direct approach is normal here. Never pay to be hired: 6 listings mention a registration, training or deposit fee. We built Stu for the slow parts: it finds who is hiring, verifies their work email and writes a personal note you send from your own inbox."
      ]
    }
  ],
  "method": [
    "This report counts **8,161 listings** from the Studojo Jobs Index: active listings for India posted between 16 November and 4 December 2026, tagged entry-level or internship, as of our pull on 5 December 2026. A listing counts when its description (200 or more characters) mentions a diploma, by keyword match.",
    "Pay: 2,208 of 7,473 entry-level listings (29.5%) state a salary in rupees and 24 of 688 internships (3.5%) state a stipend. We use the top of each stated range, per year for jobs and per month for internships, and leave out listings that state no pay or pay in another currency.",
    "Skills and terms are counted on the 8,161 listings (100.0%) whose description has at least 200 characters, by keyword match, so one listing can count for several skills (cloud and AI mentions that come from one large employer's standard company description are not counted). The listings come from job boards (LinkedIn, Naukri, Shine, Internshala) and company career pages; the same opening posted in two places can appear twice, and listings that closed before 5 December are not counted.",
    "The sources the index reads change from month to month, so compare shares between editions, not counts. Studojo builds this index for Stu, its AI career agent, to match people to jobs and find who is hiring. The report describes listings, not hires, and 19 days of data is not a trend."
  ],
  "faq": [
    {
      "q": "What jobs can diploma holders apply for?",
      "a": "Hotel and hospitality has the most listings (626), then warehouse (385), customer service (312) and five engineering groups with 184 to 245 each. Front office, chef and kitchen, interior design and admin roles also appear. Picker / Packer is the most common single title, with 361 listings."
    },
    {
      "q": "Are there diploma engineering jobs for freshers?",
      "a": "Yes. Electrical and electronics has 245 listings, mechanical 243, design engineer and CAD 191, service engineer 186 and civil 184. Service Engineer (41) and Sales Engineer (38) are among the ten most common titles."
    },
    {
      "q": "What is the salary of a diploma holder fresher?",
      "a": "Among 2,208 jobs that state pay, the median is ₹3 lakh a year and the middle half is ₹2.5 lakh to ₹4 lakh. That is the top of each stated range, and 70.5% of jobs do not state pay at all."
    },
    {
      "q": "Which city has the most jobs for diploma holders?",
      "a": "Mumbai has 903 listings, Bengaluru 872 and Chennai 757. Pune has 532 and Ahmedabad 397. Only 130 listings are marked remote."
    },
    {
      "q": "Is a diploma enough to get a job, or do I need a degree?",
      "a": "A diploma is named in 8,161 listings, more than any other qualification we track. Many of those listings also accept other routes: 1,403 mention BTech or BE and 409 say any graduate. Read each listing for what it actually requires."
    },
    {
      "q": "How many jobs for diploma holders are there in 2026?",
      "a": "We counted 8,161 listings posted between 16 November and 4 December 2026 that mention a diploma: 7,473 jobs and 688 internships. These are listings, not hires."
    }
  ],
  "takeaway": {
    "sub": "What to remember about jobs for diploma holders",
    "items": [
      [
        "A diploma is the top mention",
        "8,161 listings name it, more than BTech or 12th pass."
      ],
      [
        "Search by stream",
        "Hospitality (626), warehouse (385) and five engineering groups lead."
      ],
      [
        "Pay is often hidden",
        "Only 29.5% of jobs state it, with a median of ₹3 lakh a year."
      ],
      [
        "Chennai does well",
        "9.3% of these listings, against 6.6% across the whole index."
      ],
      [
        "Email the person who runs the work",
        "Send one drawing, note or portfolio piece and follow up once."
      ]
    ]
  },
  "related": [
    {
      "slug": "jobs-for-10th-pass-2026",
      "kicker": "Degree",
      "title": "Jobs for 10th Pass 2026"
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
    "name": "Studojo Jobs Index, 16 November to 4 December 2026: Jobs for Diploma Holders 2026",
    "description": "8,161 active entry-level and internship listings for India posted 16 November to 4 December 2026 (a diploma), with stated pay, locations, skills mentioned and posting days, from the Studojo Jobs Index.",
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
      <StuCta via="report-jobs-for-diploma-holders-2026" place="report-end" size="card" title={"Want to email the people hiring diploma holders?"} line={"Tell Stu your course, the city and the pay you want. Stu finds who is hiring, verifies their work email and writes a personal note. Nothing goes out until you start a campaign."} />
    </DataReport>
  );
}
