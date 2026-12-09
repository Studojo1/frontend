import { StuCta } from "~/components/site-b2c/StuCta";
import { DataReport, dataReportMeta, type DataReportContent } from "~/components/reports/DataReport";

// SEO-W2 (9 Dec 2026): a data report from the Studojo Jobs Index (India listings posted 16 November to 4 December 2026).
// The numbers come from the index pull of 5 Dec; the words passed the bulk content gate (no invented numbers, no retired claims).
const R: DataReportContent = {
  "slug": "jobs-for-bca-freshers-2026",
  "title": "Jobs for BCA Freshers 2026: What 835 Listings That Name BCA Offer",
  "short": "Jobs for BCA Freshers 2026",
  "description": "Jobs for BCA freshers in India: 835 listings name BCA, 77.6% of them also name BTech or computer science, and 37.0% are internships.",
  "keywords": "jobs for bca freshers, bca fresher jobs, jobs after bca for freshers, bca jobs 2026",
  "h1": "Jobs for BCA Freshers in India:",
  "h1em": "What 835 Listings Offer",
  "sub": "835 entry-level and internship listings in the Studojo Jobs Index name BCA in the description. Web development roles lead at 10.3%, 55.3% mention freshers and 37.0% are internships. But 77.6% also name BTech, BE or computer science, so you are usually competing with engineers.",
  "published": "2026-12-09",
  "scope": "India · BCA",
  "findings": [
    "**Jobs for BCA freshers are named in 835 listings**, 0.8% of the listings with a full description in the index: 526 jobs and 309 internships.",
    "**You share the listing with engineers:** 77.6% of listings that mention BCA also mention BTech, BE or computer science, and 53.2% mention BSc.",
    "**Web development leads the roles:** web-dev has 86 listings (10.3%), front-end developer 58 (6.9%) and full stack developer 49 (5.9%). Customer service is fourth with 47.",
    "**Freshers are named in more than half:** 55.3% mention freshers, double the 27.0% across the index. Only 132 of 526 jobs (25.1%) state pay, with a median top of about ₹3.1 lakh a year.",
    "**The move that works** is to email the tech lead or founder a link to one project that runs. Stu can find that person and write the email."
  ],
  "stats": [
    {
      "num": "835",
      "label": "Listings that mention BCA, 16 Nov to 4 Dec 2026",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "₹3.1 lakh",
      "label": "Median stated pay a year, from the 132 jobs that state it (25.1%)",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "23.1%",
      "label": "Of listings with a full description ask for Excel",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    }
  ],
  "sections": [
    {
      "title": "What jobs can you get after BCA as a fresher?",
      "sub": "Role groups, and which other degrees the same listings name.",
      "paras": [
        "Jobs for BCA freshers, going by listings that name the degree, are mainly web and software development, with support, data and testing roles behind them. We counted every entry-level or internship listing in the Studojo Jobs Index, posted between 16 November and 4 December 2026, whose description mentions BCA. That gave 835 listings. It is a floor: a mention is not a requirement, and many jobs a BCA graduate can do never name the degree at all.",
        "Web-dev is the largest role group with 86 listings (10.3%), then front-end developer with 58 (6.9%), full stack developer with 49 (5.9%) and software developer with 46 (5.5%). Non-coding paths are right alongside: customer service has 47 listings (5.6%), business development 38, technical support 37 (4.4%), data analyst 33 (4.0%), QA and software testing 31 (3.7%) and business analyst 25.",
        "The terms chart carries the main lesson. 77.6% of these listings also mention BTech, BE or computer science and 53.2% mention BSc. BBA (33.7%) and BCom (30.4%) appear often too. BCA is almost always one name in a list of accepted degrees. The good news is in the same chart: 55.3% mention freshers, double the 27.0% across the index."
      ],
      "chart": {
        "id": "rjfbf217Terms",
        "kind": "hbar",
        "label": "What the listings say about the job: share that mention each term (835 listings with a full description)",
        "labels": [
          "freshers",
          "a certificate",
          "GitHub",
          "night, rotational, US or UK shifts",
          "work from home",
          "work from office",
          "targets",
          "incentives",
          "a portfolio",
          "a walk-in"
        ],
        "values": [
          55.3,
          20.6,
          15.4,
          12.0,
          10.4,
          9.8,
          9.6,
          8.7,
          8.7,
          8.1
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
            "web-dev",
            "86",
            "10.3%"
          ],
          [
            "front-end developer",
            "58",
            "6.9%"
          ],
          [
            "full stack developer",
            "49",
            "5.9%"
          ],
          [
            "customer service",
            "47",
            "5.6%"
          ],
          [
            "software developer",
            "46",
            "5.5%"
          ],
          [
            "business development",
            "38",
            "4.6%"
          ],
          [
            "technical support",
            "37",
            "4.4%"
          ],
          [
            "data analyst",
            "33",
            "4.0%"
          ],
          [
            "QA and software testing",
            "31",
            "3.7%"
          ],
          [
            "business analyst",
            "25",
            "3.0%"
          ],
          [
            "HR",
            "23",
            "2.8%"
          ],
          [
            "marketing (general)",
            "18",
            "2.2%"
          ]
        ],
        "note": "Role groups are matched on the job title; a title can match more than one group, and many titles (associate, executive, trainee) match none."
      }
    },
    {
      "title": "BCA fresher jobs: what are the titles and where are they?",
      "sub": "The ten most common titles and the top cities.",
      "paras": [
        "No single title dominates, and the top ones are internships. Business Analyst Intern and Full Stack Web Developer Intern have 15 listings each and Data Analyst Intern has 13. MIS Executive has 8, Associate Consultant and Business Analyst 6 each, and Desktop Support Engineer, Frontend Developer and Full Stack Engineer 5 each. With counts this small, search by skill and role, not by one exact title.",
        "Internships are a big part of the picture: 309 of the 835 listings (37.0%), against 14.3% across the index. 590 different employers posted these listings and the ten largest account for 16.8%. LinkedIn carried 28.3%, Shine 25.0% and Naukri 22.6%. Those are only the places the listings were found. With 590 employers behind 835 listings, most posted only one or two, which suits a direct email.",
        "Bengaluru has 91 listings (10.9%) and Chennai 82 (9.8%). Pune and Noida have 63 each, Mumbai 58, Hyderabad 43 and Ahmedabad 42. Jaipur makes the top ten with 27. Remote work is more common than usual: 123 listings (14.7%) are marked remote, against 5.1% across the index, and 178 name no city."
      ],
      "chart": {
        "id": "rjfbf217Cities",
        "kind": "hbar",
        "label": "Where the listings are: top cities (Studojo Jobs Index, 16 Nov to 4 Dec 2026, n=835)",
        "labels": [
          "Bengaluru",
          "Chennai",
          "Pune",
          "Noida",
          "Mumbai",
          "Hyderabad",
          "Ahmedabad",
          "Delhi",
          "Gurugram",
          "Jaipur"
        ],
        "values": [
          91,
          82,
          63,
          63,
          58,
          43,
          42,
          28,
          27,
          27
        ],
        "unit": "listings"
      },
      "table": {
        "head": [
          "Job title (as posted)",
          "Listings"
        ],
        "rows": [
          [
            "Business Analyst Intern",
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
            "Mis Executive",
            "8"
          ],
          [
            "Business Development (Sales) Internship",
            "7"
          ],
          [
            "Associate Consultant",
            "6"
          ],
          [
            "Business Analyst",
            "6"
          ],
          [
            "Desktop Support Engineer",
            "5"
          ],
          [
            "Frontend Developer",
            "5"
          ],
          [
            "Full Stack Engineer",
            "5"
          ]
        ],
        "note": "Titles exactly as employers wrote them. 590 different employers posted these listings, and 0.0% of listings do not name the employer."
      }
    },
    {
      "title": "What salary do BCA jobs in 2026 state?",
      "sub": "Top of the stated range, on the 132 jobs that state pay.",
      "paras": [
        "Three in four do not state one. Only 132 of the 526 jobs (25.1%) state pay in rupees, so treat these figures as a rough guide. The median top of range is ₹3,06,000 a year, about ₹3.1 lakh, below the ₹3.6 lakh across the index. Half sit between ₹2.5 lakh and ₹4.1 lakh.",
        "In the chart, 63 jobs (47.7%) top out at ₹3 to 5 lakh, 32 (24.2%) at ₹2 to 3 lakh and 22 (16.7%) at ₹5 to 8 lakh. 10 are under ₹2 lakh, and only 5 go above ₹8 lakh. Remember that this is the top of each stated range.",
        "For internships we cannot say anything useful: 8 of 309 (2.6%) state a stipend. 3.8% of the descriptions use the word unpaid. Ask about the stipend, the duration and whether there is a path to a full-time offer before you start. A short internship with real work and a mentor can be worth more than a longer one with neither."
      ],
      "chart": {
        "id": "rjfbf217Pay",
        "kind": "bar",
        "label": "Stated salary, top of range, per year (132 jobs that state pay in rupees)",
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
          10,
          32,
          63,
          22,
          3,
          2,
          0
        ],
        "unit": "listings"
      },
      "callout": "**Lead:** only 132 of the 526 jobs that name BCA state pay, with a median top of about ₹3.1 lakh a year."
    },
    {
      "title": "Which skills do listings that name BCA ask for?",
      "sub": "Skills mentioned in the same descriptions.",
      "paras": [
        "Three technical skills sit close together: JavaScript, React or Node is mentioned in 22.2% of these listings, Python in 21.1% and SQL in 20.1%. Cloud platforms appear in 11.1%, machine learning or generative AI in 10.5%, Java in 9.8% and Power BI in 7.5%. GitHub is mentioned in 15.4%, a hint that employers want to see code, not just a marksheet.",
        "The general skills are just as visible. Communication skills are mentioned in 63.6%, English in 27.1% and Excel in 23.1%. CRM tools show up in 11.4%, from the sales and support listings in the mix. Night, rotational, US or UK shifts are mentioned in 12.0%, mostly a feature of support work. Pick a lane: one of JavaScript, Python or SQL done properly is worth more than all three listed and none shown."
      ],
      "chart": {
        "id": "rjfbf217Skills",
        "kind": "hbar",
        "label": "Share of listings that mention each skill (835 listings with a full description)",
        "labels": [
          "communication skills",
          "English",
          "Excel",
          "JavaScript, React or Node",
          "Python",
          "SQL",
          "CRM tools (Salesforce, HubSpot or similar)",
          "cloud (AWS, Azure, GCP)",
          "machine learning or generative AI",
          "Java"
        ],
        "values": [
          63.6,
          27.1,
          23.1,
          22.2,
          21.1,
          20.1,
          11.4,
          11.1,
          10.5,
          9.8
        ],
        "unit": "%"
      }
    },
    {
      "title": "Which jobs should a BCA fresher target next, and how?",
      "sub": "Four lanes, one project, one email.",
      "paras": [
        "Choose one of four lanes the data supports. Web development if you can build with JavaScript and React. Data and MIS roles if you are strong in SQL and Excel. QA and testing if you are careful and like finding what breaks. Technical or desktop support if you want a faster start and can work shifts. Then build one project for that lane that actually runs: a deployed site, a small dashboard, a test suite for a public app. Put the code on GitHub with a clear readme.",
        "Because most of these listings also accept BTech graduates, the degree line will not win it for you. The project will. Send the link to the person who would be your boss: the tech lead or engineering manager, the analytics lead, the QA lead or the IT support manager. At a small company, write to the founder. Three lines: the role, the project link and what it does, and a request for a short call. Follow up once.",
        "This beats sending the same resume everywhere. The Interview Guys (April 2026), citing Business Insider data, report that an average opening draws about 242 applications. Stu does the slow parts for you: it finds jobs that fit, finds who is hiring with a verified work email and drafts a short personal email from your real work. You decide when a campaign starts."
      ]
    }
  ],
  "method": [
    "This report counts **835 listings** from the Studojo Jobs Index: active listings for India posted between 16 November and 4 December 2026, tagged entry-level or internship, as of our pull on 5 December 2026. A listing counts when its description (200 or more characters) mentions BCA, by keyword match.",
    "Pay: 132 of 526 entry-level listings (25.1%) state a salary in rupees and 8 of 309 internships (2.6%) state a stipend. We use the top of each stated range, per year for jobs and per month for internships, and leave out listings that state no pay or pay in another currency.",
    "Skills and terms are counted on the 835 listings (100.0%) whose description has at least 200 characters, by keyword match, so one listing can count for several skills (cloud and AI mentions that come from one large employer's standard company description are not counted). The listings come from job boards (LinkedIn, Shine, Naukri, Internshala) and company career pages; the same opening posted in two places can appear twice, and listings that closed before 5 December are not counted.",
    "The sources the index reads change from month to month, so compare shares between editions, not counts. Studojo builds this index for Stu, its AI career agent, to match people to jobs and find who is hiring. The report describes listings, not hires, and 19 days of data is not a trend."
  ],
  "faq": [
    {
      "q": "What are the best jobs for BCA freshers?",
      "a": "Going by listings that name BCA, web development leads: web-dev (10.3%), front-end developer (6.9%), full stack developer (5.9%) and software developer (5.5%). Customer service, technical support, data analyst and QA roles follow."
    },
    {
      "q": "How many BCA fresher jobs are there right now?",
      "a": "We found 835 entry-level and internship listings that name BCA, posted between 16 November and 4 December 2026: 526 jobs and 309 internships. That is a floor, because many suitable jobs do not name the degree."
    },
    {
      "q": "Do jobs after BCA for freshers also accept BTech graduates?",
      "a": "Usually, yes. 77.6% of listings that mention BCA also mention BTech, BE or computer science, and 53.2% mention BSc. Expect to compete on projects and skills, not on the degree name."
    },
    {
      "q": "What is the salary for BCA jobs in 2026?",
      "a": "Only 132 of 526 jobs (25.1%) state pay. On those, the median top of range is about ₹3.1 lakh a year and 47.7% top out at ₹3 to 5 lakh. That is the top of the stated range, not a typical offer."
    },
    {
      "q": "Which skills should a BCA fresher learn first?",
      "a": "The skills these listings mention most are JavaScript, React or Node (22.2%), Python (21.1%) and SQL (20.1%), alongside communication skills (63.6%) and Excel (23.1%). Pick one technical skill and build a project with it."
    },
    {
      "q": "Are there remote jobs for BCA freshers?",
      "a": "Some. 123 of the 835 listings (14.7%) are marked remote, against 5.1% across the index. Bengaluru (91 listings) and Chennai (82) lead the cities."
    }
  ],
  "takeaway": {
    "sub": "What 835 listings that name BCA tell a fresher.",
    "items": [
      [
        "BCA is one name in a list",
        "77.6% of these listings also name BTech, BE or computer science. Your project has to speak for you."
      ],
      [
        "Freshers are wanted",
        "55.3% mention freshers, double the share across the index."
      ],
      [
        "Internships are the door",
        "37.0% of the listings are internships. Ask about the stipend and the full-time path."
      ],
      [
        "Pick one lane",
        "Web development, data and MIS, QA or support. JavaScript, Python and SQL each appear in about a fifth of the listings."
      ],
      [
        "Email the lead",
        "Send one working project to the tech lead or founder in three lines. Follow up once."
      ]
    ]
  },
  "related": [
    {
      "slug": "gst-jobs-for-freshers-india-2026",
      "kicker": "Degree",
      "title": "GST Jobs for Freshers in India 2026"
    },
    {
      "slug": "photoshop-jobs-for-freshers-india-2026",
      "kicker": "Degree",
      "title": "Photoshop Jobs for Freshers in India 2026"
    },
    {
      "slug": "studojo-jobs-index-december-2026",
      "kicker": "Index",
      "title": "Studojo Jobs Index, December 2026"
    }
  ],
  "dataset": {
    "name": "Studojo Jobs Index, 16 November to 4 December 2026: Jobs for BCA Freshers 2026",
    "description": "835 active entry-level and internship listings for India posted 16 November to 4 December 2026 (BCA), with stated pay, locations, skills mentioned and posting days, from the Studojo Jobs Index.",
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
      <StuCta via="report-jobs-for-bca-freshers-2026" place="report-end" size="card" title={"Finished BCA and not sure who to send your project to?"} line={"Tell Stu the role, the city and the pay you want on one short call. Stu finds jobs that fit and who's hiring, and writes a short personal email from your real work. Talking to Stu is free."} />
    </DataReport>
  );
}
