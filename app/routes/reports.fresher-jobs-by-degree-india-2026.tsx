import { StuCta } from "~/components/site-b2c/StuCta";
import { DataReport, dataReportMeta, type DataReportContent } from "~/components/reports/DataReport";

// SEO-W4 (11 and 12 Dec 2026): a data report from the Studojo Jobs Index (India listings posted 16 November to 4 December 2026).
// The numbers come from the index pull of 5 Dec; the words passed the bulk content gate (no invented numbers, no retired claims).
const R: DataReportContent = {
  "slug": "fresher-jobs-by-degree-india-2026",
  "title": "Jobs by Degree for Freshers 2026: Which Degree Has the Most Jobs",
  "short": "Jobs by Degree for Freshers 2026",
  "description": "Jobs by degree for freshers: a diploma is named in 8,161 listings and BTech in 7,434, yet most descriptions name no degree. Pay and internships by degree.",
  "keywords": "jobs by degree for freshers, which degree has most jobs, jobs for graduates by degree, best degree for jobs in india",
  "h1": "Jobs by Degree for Freshers in India:",
  "h1em": "What Listings Actually Ask",
  "sub": "Across 101,639 described listings posted between 16 November and 4 December, a diploma is the most named qualification (8,161), then BTech or BE (7,434) and 12th pass (5,653). Even the top one appears in only 8.0%, so most listings name no degree at all.",
  "published": "2026-12-11",
  "scope": "India · listings by degree mentioned",
  "findings": [
    "Jobs by degree for freshers start with a surprise: **a diploma is the most named qualification**, in 8,161 of 101,639 described listings (8.0%). BTech or BE follows with 7,434 and 12th pass with 5,653.",
    "**Most listings name no degree.** Even the top mention covers only 8.0% of descriptions, any graduate appears in 5,006 and BA in just 978 (1.0%).",
    "**Postgraduate mentions pay more.** Listings naming MTech have a median stated pay of ₹4.8 lakh a year, MSc ₹4.2 lakh and MBA ₹4 lakh, against ₹3 lakh for a diploma, BCom, BA, MCom and ITI.",
    "**Some degrees lean on internships.** 38.2% of listings that mention BBA and 37.0% of those that mention BCA are internships, against 1.3% for 12th pass and 1.2% for 10th pass.",
    "**The move that works is emailing the person who runs the team, with proof of skill.** Only 7.3% of descriptions give an email. Stu finds who is hiring, verifies their work email and writes a note you send from your own inbox."
  ],
  "stats": [
    {
      "num": "123,310",
      "label": "Listings by degree mentioned, 16 Nov to 4 Dec 2026",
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
      "title": "Which degree has the most jobs for freshers?",
      "sub": "Listings that mention each degree or level",
      "paras": [
        "Jobs by degree for freshers are led by a diploma, not a graduate degree. We read the 101,639 listings posted between 16 November and 4 December that have a description of 200 or more characters, and counted which degrees they name. A diploma comes first with 8,161 mentions (8.0%), BTech or BE second with 7,434 (7.3%) and 12th pass third with 5,653 (5.6%). Any graduate has 5,006 and MBA 3,605.",
        "Further down, 10th pass has 2,848 mentions, BCom 2,674, BSc 2,001, BBA 1,677 and ITI 1,389. BA, MSc, BCA, MCom and MTech each sit under 1,000. A mention is not a requirement. Many listings name several degrees at once, such as BCom, BBA or any graduate, so a listing that names one degree may still consider another.",
        "The bigger finding is what is missing. Even a diploma, the top mention, appears in only 8.0% of descriptions, so most listings name no degree at all. For most entry-level work the description talks about skills, shifts and targets instead. If your degree is rarely named, that does not shut you out; it means the listing is judging you on something else."
      ],
      "chart": {
        "id": "rfjbdi216Deg",
        "kind": "hbar",
        "label": "Listings that mention each degree or level (described listings, 16 Nov to 4 Dec 2026)",
        "labels": [
          "Diploma",
          "BTech or BE",
          "12th pass",
          "Any graduate",
          "MBA",
          "10th pass",
          "BCom",
          "BSc",
          "BBA",
          "ITI",
          "BA",
          "MSc",
          "BCA",
          "MCom",
          "MTech"
        ],
        "values": [
          8161,
          7434,
          5653,
          5006,
          3605,
          2848,
          2674,
          2001,
          1677,
          1389,
          978,
          888,
          835,
          747,
          666
        ],
        "unit": "listings"
      },
      "table": {
        "head": [
          "Degree or level mentioned",
          "Listings",
          "Share of described listings",
          "Internship share",
          "Median stated pay a year"
        ],
        "rows": [
          [
            "Diploma",
            "8,161",
            "8.0%",
            "8.4%",
            "3 lakh"
          ],
          [
            "BTech or BE",
            "7,434",
            "7.3%",
            "25.4%",
            "3.8 lakh"
          ],
          [
            "12th pass",
            "5,653",
            "5.6%",
            "1.3%",
            "3.5 lakh"
          ],
          [
            "Any graduate",
            "5,006",
            "4.9%",
            "5.6%",
            "3.5 lakh"
          ],
          [
            "MBA",
            "3,605",
            "3.5%",
            "26.4%",
            "4 lakh"
          ],
          [
            "10th pass",
            "2,848",
            "2.8%",
            "1.2%",
            "5 lakh"
          ],
          [
            "BCom",
            "2,674",
            "2.6%",
            "19.6%",
            "3 lakh"
          ],
          [
            "BSc",
            "2,001",
            "2.0%",
            "15.5%",
            "3.8 lakh"
          ],
          [
            "BBA",
            "1,677",
            "1.6%",
            "38.2%",
            "3.5 lakh"
          ],
          [
            "ITI",
            "1,389",
            "1.4%",
            "14.4%",
            "3 lakh"
          ],
          [
            "BA",
            "978",
            "1.0%",
            "16.0%",
            "3 lakh"
          ],
          [
            "MSc",
            "888",
            "0.9%",
            "14.2%",
            "4.2 lakh"
          ],
          [
            "BCA",
            "835",
            "0.8%",
            "37.0%",
            "3.1 lakh"
          ],
          [
            "MCom",
            "747",
            "0.7%",
            "11.5%",
            "3 lakh"
          ],
          [
            "MTech",
            "666",
            "0.7%",
            "22.1%",
            "4.8 lakh"
          ]
        ],
        "note": "Mentions in the 101,639 listings with a description of 200 or more characters; a listing can name several degrees, and a mention is not a requirement."
      },
      "callout": "**Lead:** If your degree is rarely named, that is normal: most listings never name one."
    },
    {
      "title": "Which degree pays the most, and is there a best degree for jobs in India?",
      "sub": "Median stated pay a year by degree mentioned, top of range",
      "paras": [
        "MTech has the highest median among degrees, ₹4.8 lakh a year. MSc follows at ₹4.2 lakh, MBA at ₹4 lakh, and BTech or BE and BSc at ₹3.8 lakh. These are the tops of stated ranges, for jobs only, not internships. Across the whole index only 30.5% of jobs state pay in rupees at all, with a median of ₹3.6 lakh, so read each degree's median as a guide.",
        "At the other end, a diploma, BCom, BA, MCom and ITI all sit at ₹3 lakh, and BCA at ₹3.1 lakh. 12th pass, any graduate and BBA sit at ₹3.5 lakh. The odd one is 10th pass at ₹5 lakh, the highest in the table. In that slice a handful of employers post most of the listings, so their ranges carry the median; do not read it as what a 10th pass job usually pays.",
        "Across all 32,274 jobs that state pay, ₹3 to 5 lakh holds 14,763 (45.7%), ₹5 to 8 lakh holds 6,727 (20.8%) and ₹2 to 3 lakh holds 6,177 (19.1%). 2,656 sit under ₹2 lakh. Leaving out 10th pass, the degree medians run from ₹3 lakh to ₹4.8 lakh. So there is no single best degree for jobs in India: the degree sets a range, and the role you pick decides where you land in it."
      ],
      "chart": {
        "id": "rfjbdi216Pay",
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
      "callout": "**Lead:** Degree medians sit between ₹3 lakh and ₹4.8 lakh. Pick the role first, then the proof."
    },
    {
      "title": "What jobs can graduates get, whatever the degree?",
      "sub": "Role groups and skills across the whole index",
      "paras": [
        "Jobs for graduates by degree look much alike once you check the role groups. Across all 123,310 listings, customer service is the biggest group with 10,048 (8.1%), then HR with 6,785, relationship manager with 6,555, business development with 5,848 and field sales with 4,654. Insurance, telecaller, hotel and hospitality, general marketing and recruiter roles each have between 2,956 and 4,279.",
        "None of these roles needs a specific degree name in its listing. What the descriptions ask for instead is skills. Communication skills appear in 58.1% of described listings, English in 22.8% and Excel in 14.9%. Calling or telecalling is in 10.4%, CRM tools in 9.6% and negotiation in 8.2%. Cloud skills appear in 3.4% and Python in 3.1%, mostly in technical roles.",
        "That points to a plan for each degree. A BCom or MCom fits accountant, tax and business development roles, with Excel as the proof. A BA fits HR, customer service and content roles, with clear written English. A BSc or BCA fits support and analyst work, with Excel or a little Python. A BTech, MTech or diploma fits engineering and software roles, with a small project you can show."
      ],
      "chart": {
        "id": "rfjbdi216Skills",
        "kind": "hbar",
        "label": "Share of listings that mention each skill (101,639 listings with a full description)",
        "labels": [
          "communication skills",
          "English",
          "Excel",
          "calling or telecalling",
          "CRM tools (Salesforce, HubSpot or similar)",
          "negotiation",
          "social media",
          "Hindi",
          "cloud (AWS, Azure, GCP)",
          "Python"
        ],
        "values": [
          58.1,
          22.8,
          14.9,
          10.4,
          9.6,
          8.2,
          8.1,
          7.3,
          3.4,
          3.1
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
      }
    },
    {
      "title": "Which degrees lead to internships, and what do they pay?",
      "sub": "Internship share by degree, and stated stipends",
      "paras": [
        "BBA and BCA lean most on internships. 38.2% of listings that mention BBA are internships, and 37.0% of those that mention BCA. MBA (26.4%), BTech or BE (25.4%) and MTech (22.1%) come next, then BCom (19.6%), BA (16.0%) and BSc (15.5%). At the other end, 12th pass and 10th pass listings are almost all jobs: only 1.3% and 1.2% are internships.",
        "Stipends are rarely stated. Of 17,575 internships in the index, only 402 (2.3%) give a rupee figure, with a median of ₹14,000 a month at the top of the range. ₹10,000 to 20,000 holds 171 of them (42.5%) and ₹20,000 to 40,000 holds 104 (25.9%). 39 sit under ₹5,000 and 19 at ₹40,000 or more. With so few stating one, ask for the amount before you accept.",
        "If your degree has a high internship share, use it. An internship in your final year is the cheapest way to get the proof that job listings look for, since so few of them name a degree. Check the small print too: 1,073 described listings say unpaid, and 481 mention a pre-placement offer, the internships most likely to turn into a job."
      ],
      "chart": {
        "id": "rfjbdi216Stipend",
        "kind": "bar",
        "label": "Stated stipend, top of range, per month (402 internships that state pay in rupees)",
        "labels": [
          "under ₹5,000",
          "₹5,000 to 10,000",
          "₹10,000 to 20,000",
          "₹20,000 to 40,000",
          "₹40,000 or more"
        ],
        "values": [
          39,
          69,
          171,
          104,
          19
        ],
        "unit": "listings"
      }
    },
    {
      "title": "How do you get hired with the degree you have?",
      "sub": "Who to email and what proof to send, by degree",
      "paras": [
        "Lead with what you can do, then the degree. Pick the role first, then email the person who runs that team: the accounts or finance manager for BCom and MCom roles, the HR head for HR roles, the engineering or project lead for BTech and diploma roles, and the branch or sales manager for business development and relationship manager roles. For internships at small firms, write to the founder.",
        "Send one small piece of work that matches the role. For BCom: a reconciled bank statement in Excel with three notes. For BA: a one-page job post or a reply to a customer complaint. For BSc or BCA: a small dashboard built on public data, with what you found. For BTech or a diploma: a photo or short write-up of something you built, what broke and how you fixed it. Keep the email to three lines and follow up once.",
        "Recruiters spend about 6 to 7 seconds on a first resume scan (Ladders eye-tracking study, 2018), so a short email with proof gets read in a way a degree line does not. Stu does the slow parts: it finds who is hiring, verifies their work email and writes a personal note that goes from your own inbox once you start a campaign. It does not mass apply."
      ]
    }
  ],
  "method": [
    "This report counts **123,310 listings** from the Studojo Jobs Index: active listings for India posted between 16 November and 4 December 2026, tagged entry-level or internship, as of our pull on 5 December 2026. It covers every listing with a description of 200 or more characters, grouped by the degrees the description mentions.",
    "Pay: 32,274 of 105,735 entry-level listings (30.5%) state a salary in rupees and 402 of 17,575 internships (2.3%) state a stipend. We use the top of each stated range, per year for jobs and per month for internships, and leave out listings that state no pay or pay in another currency.",
    "Skills and terms are counted on the 101,639 listings (82.4%) whose description has at least 200 characters, by keyword match, so one listing can count for several skills (cloud and AI mentions that come from one large employer's standard company description are not counted). The listings come from job boards (Naukri, LinkedIn, Shine, Internshala) and company career pages; the same opening posted in two places can appear twice, and listings that closed before 5 December are not counted.",
    "The sources the index reads change from month to month, so compare shares between editions, not counts. Studojo builds this index for Stu, its AI career agent, to match people to jobs and find who is hiring. The report describes listings, not hires, and 19 days of data is not a trend."
  ],
  "faq": [
    {
      "q": "Which degree has the most jobs for freshers?",
      "a": "A diploma is named most often, in 8,161 described listings (8.0%), then BTech or BE in 7,434 and 12th pass in 5,653. Most listings name no degree at all."
    },
    {
      "q": "What is the best degree for jobs in India?",
      "a": "No degree wins on every count. BTech or BE has the most mentions among degrees, MTech has the highest median stated pay at ₹4.8 lakh a year, and BBA and BCA have the biggest internship shares. Pick the role first, then the proof."
    },
    {
      "q": "Do employers hire freshers without a specific degree?",
      "a": "Many listings never name one. Any graduate is mentioned in 5,006 described listings, and even the most named qualification appears in only 8.0% of descriptions."
    },
    {
      "q": "Which degree pays the highest salary for freshers?",
      "a": "MTech, with a median stated pay of ₹4.8 lakh a year, then MSc at ₹4.2 lakh and MBA at ₹4 lakh. These are tops of stated ranges, and only 30.5% of jobs state pay."
    },
    {
      "q": "Is BCom or BBA better for getting a job?",
      "a": "BCom is named in more listings, 2,674 against 1,677 for BBA, and most BCom listings are jobs. 38.2% of BBA listings are internships, against 19.6% for BCom. Median stated pay is ₹3 lakh for BCom and ₹3.5 lakh for BBA."
    },
    {
      "q": "How many listings mention BTech for freshers?",
      "a": "7,434 described listings mention BTech, BE or computer science (7.3%), and 25.4% of them are internships. Their median stated pay is ₹3.8 lakh a year."
    }
  ],
  "takeaway": {
    "sub": "What to remember about jobs by degree",
    "items": [
      [
        "A diploma tops the list",
        "8,161 mentions, ahead of BTech or BE with 7,434."
      ],
      [
        "Most listings name no degree",
        "Even the top mention covers only 8.0% of descriptions."
      ],
      [
        "Postgraduate pay is higher",
        "MTech ₹4.8 lakh, MSc ₹4.2 lakh and MBA ₹4 lakh median stated pay."
      ],
      [
        "BBA and BCA start with internships",
        "38.2% and 37.0% of their listings are internships."
      ],
      [
        "Proof beats the degree name",
        "Email the team lead with one piece of work and follow up once."
      ]
    ]
  },
  "related": [
    {
      "slug": "salary-in-job-title-report-2026",
      "kicker": "Data",
      "title": "Salary in the Job Title 2026"
    },
    {
      "slug": "urgent-hiring-job-titles-2026",
      "kicker": "Data",
      "title": "Urgent Hiring Jobs for Freshers 2026"
    },
    {
      "slug": "studojo-jobs-index-december-2026",
      "kicker": "Index",
      "title": "Studojo Jobs Index, December 2026"
    }
  ],
  "dataset": {
    "name": "Studojo Jobs Index, 16 November to 4 December 2026: Jobs by Degree for Freshers 2026",
    "description": "123,310 active entry-level and internship listings for India posted 16 November to 4 December 2026 (listings by degree mentioned), with stated pay, locations, skills mentioned and posting days, from the Studojo Jobs Index.",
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
      <StuCta via="report-fresher-jobs-by-degree-india-2026" place="report-end" size="card" title={"Which roles fit your degree, and who is hiring for them?"} line={"Tell Stu your degree, the role, the city and the pay you want. Stu finds jobs that fit and who is hiring, then writes a personal note. Nothing goes out until you start a campaign."} />
    </DataReport>
  );
}
