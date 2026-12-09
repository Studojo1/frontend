import { StuCta } from "~/components/site-b2c/StuCta";
import { DataReport, dataReportMeta, type DataReportContent } from "~/components/reports/DataReport";

// SEO-W2 (9 Dec 2026): a data report from the Studojo Jobs Index (India listings posted 16 November to 4 December 2026).
// The numbers come from the index pull of 5 Dec; the words passed the bulk content gate (no invented numbers, no retired claims).
const R: DataReportContent = {
  "slug": "sales-targets-in-fresher-jobs-2026",
  "title": "Sales Targets in Jobs for Freshers 2026: What 20,870 Listings Say",
  "short": "Sales Targets in Fresher Jobs 2026",
  "description": "Sales targets in jobs for freshers: 20,870 listings mention targets, about one in five we track, yet only 21.5% of them mention incentives.",
  "keywords": "sales targets in jobs, what are sales targets, sales target for freshers, jobs with targets",
  "h1": "Sales Targets in Jobs for Freshers:",
  "h1em": "What 20,870 Listings Say",
  "sub": "20,870 entry-level and internship listings in the Studojo Jobs Index mention targets, 20.5% of all listings with a full description. Business development (17.0%) and field sales (13.0%) lead, but only 21.5% of these listings mention incentives. Ask what the target is before you say yes.",
  "published": "2026-12-09",
  "scope": "India · sales targets",
  "findings": [
    "**Sales targets in jobs are common, not hidden:** 20,870 listings mention targets, 20.5% of the 101,639 listings with a full description in the index.",
    "**Three sales groups lead:** business development has 3,551 of these listings (17.0%), field sales 2,716 (13.0%) and relationship manager 1,891 (9.1%).",
    "**Targets without the reward spelled out:** only 21.5% of listings that mention targets also mention incentives, and 7.8% mention PF, ESI or health insurance.",
    "**Pay is stated on 36.4% of these jobs**, with a median top of ₹3.6 lakh a year. Business development jobs state pay just 15.9% of the time.",
    "**The move that works** is to email the sales manager and ask about the target directly, with a short plan for your first month. Stu can find that manager and write the email."
  ],
  "stats": [
    {
      "num": "20,870",
      "label": "Listings that mention sales targets, 16 Nov to 4 Dec 2026",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "₹3.6 lakh",
      "label": "Median stated pay a year, from the 7,050 jobs that state it (36.4%)",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "28.8%",
      "label": "Of listings with a full description ask for CRM tools (Salesforce, HubSpot or similar)",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    }
  ],
  "sections": [
    {
      "title": "What are sales targets in a job listing?",
      "sub": "Role groups among the 20,870 listings that mention targets.",
      "paras": [
        "Sales targets in jobs are the numbers you are measured against: calls made, meetings booked, policies or loans sold, revenue closed in a month. We counted every entry-level or internship listing in the Studojo Jobs Index, posted between 16 November and 4 December 2026, whose description mentions targets. That gave 20,870 listings. This is a keyword mention in the description, not proof of a fixed quota, and our count does not capture what the number is.",
        "The role groups show who gets measured. Business development has 3,551 listings (17.0%), field sales 2,716 (13.0%), relationship manager 1,891 (9.1%), telecaller 1,575 (7.5%) and customer service 1,226 (5.9%). Loans add 539 and retail sales 555. These groups are matched on the job title, and many titles such as associate, executive or trainee match no group, so the real spread of jobs with targets is wider than this table.",
        "Not every target is a sales target. HR (697 listings) and recruiter and talent acquisition roles (509) carry hiring targets: a number of positions to close each month. Warehouse roles (378) carry output targets, such as items picked per shift. The word is the same. What it costs you when you miss is very different, so read which kind you are signing up for."
      ],
      "table": {
        "head": [
          "Role group",
          "Listings",
          "Share"
        ],
        "rows": [
          [
            "business development",
            "3,551",
            "17.0%"
          ],
          [
            "field sales",
            "2,716",
            "13.0%"
          ],
          [
            "relationship manager",
            "1,891",
            "9.1%"
          ],
          [
            "telecaller",
            "1,575",
            "7.5%"
          ],
          [
            "customer service",
            "1,226",
            "5.9%"
          ],
          [
            "HR",
            "697",
            "3.3%"
          ],
          [
            "marketing (general)",
            "615",
            "2.9%"
          ],
          [
            "retail sales",
            "555",
            "2.7%"
          ],
          [
            "loans",
            "539",
            "2.6%"
          ],
          [
            "recruiter and talent acquisition",
            "509",
            "2.4%"
          ],
          [
            "sales officer",
            "417",
            "2.0%"
          ],
          [
            "warehouse",
            "378",
            "1.8%"
          ]
        ],
        "note": "Role groups are matched on the job title; a title can match more than one group, and many titles (associate, executive, trainee) match none."
      }
    },
    {
      "title": "Which jobs with targets are freshers most likely to see?",
      "sub": "The ten most common titles and the top cities.",
      "paras": [
        "Business Development Associate is the most common title, with 1,081 listings (5.2%). Then come Sales Executive (627), Relationship Manager (471), Business Development Executive (457), Picker / Packer (365), Field Sales Executive (324), Telesales Executive (306) and Telecaller (236). If the title has business development, sales or relationship in it, assume a target and ask for it.",
        "These listings are spread across many employers: 9,555 posted them, and the ten largest account for 18.1%. Naukri carried 32.0%, company career sites and ATS pages 31.8% and LinkedIn 20.4%. Nearly all are full-time jobs: internships are just 7.1% of the slice, half the 14.3% across the index. A target is rarely something you try out for two months as an intern. It comes with a full-time seat.",
        "Bengaluru has the most with 2,387 listings (11.4%), followed by Mumbai with 1,994 (9.6%), Delhi with 1,542, Noida with 1,329 and Chennai with 1,187. Only 4.7% are marked remote. Target jobs are mostly jobs you travel to. Expect to work from an office floor, a branch or a territory, close to the team lead who tracks the number every week."
      ],
      "chart": {
        "id": "rstifj28Cities",
        "kind": "hbar",
        "label": "Where the listings are: top cities (Studojo Jobs Index, 16 Nov to 4 Dec 2026, n=20,870)",
        "labels": [
          "Bengaluru",
          "Mumbai",
          "Delhi",
          "Noida",
          "Chennai",
          "Hyderabad",
          "Pune",
          "Gurugram",
          "Ahmedabad",
          "Kolkata"
        ],
        "values": [
          2387,
          1994,
          1542,
          1329,
          1187,
          1103,
          1075,
          1012,
          742,
          704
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
            "Business Development Associate",
            "1,081"
          ],
          [
            "Sales Executive",
            "627"
          ],
          [
            "Relationship Manager",
            "471"
          ],
          [
            "Business Development Executive",
            "457"
          ],
          [
            "Picker / Packer",
            "365"
          ],
          [
            "Field Sales Executive",
            "324"
          ],
          [
            "Telesales Executive",
            "306"
          ],
          [
            "Telecaller",
            "236"
          ],
          [
            "Business Development Officer",
            "209"
          ],
          [
            "Executive - Debt Management Services - Rural",
            "178"
          ]
        ],
        "note": "Titles exactly as employers wrote them. 9,555 different employers posted these listings, and 0.0% of listings do not name the employer."
      }
    },
    {
      "title": "What does a job with a sales target for freshers pay?",
      "sub": "Top of the stated range, on the 7,050 jobs that state pay.",
      "paras": [
        "Of the 19,382 jobs that mention targets, 7,050 (36.4%) state pay in rupees, a little above the 30.5% across the index. The median top of range is ₹3.6 lakh a year, the same as the index median, and half sit between ₹3 lakh and ₹4.8 lakh. So a target in the listing does not, on stated pay, come with a premium.",
        "The chart shows 3,627 jobs (51.4%) topping out at ₹3 to 5 lakh, 1,421 (20.2%) at ₹5 to 8 lakh and 1,395 (19.8%) at ₹2 to 3 lakh. The top figure in a sales listing often includes incentives you only earn by hitting the number, so treat it as a ceiling.",
        "Who states pay varies widely. Warehouse jobs state it 97.4% of the time, telecaller 62.8% and field sales 53.9%. Relationship manager jobs state it 35.9% and business development only 15.9%. The two groups where pay depends most on the target are the least likely to print a figure. That is your cue to ask."
      ],
      "chart": {
        "id": "rstifj28Pay",
        "kind": "bar",
        "label": "Stated salary, top of range, per year (7,050 jobs that state pay in rupees)",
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
          307,
          1395,
          3627,
          1421,
          227,
          63,
          10
        ],
        "unit": "listings"
      },
      "table": {
        "head": [
          "Role group",
          "Entry-level jobs",
          "Share that state pay"
        ],
        "rows": [
          [
            "warehouse",
            "378",
            "97.4%"
          ],
          [
            "academic counsellor",
            "337",
            "69.4%"
          ],
          [
            "sales officer",
            "417",
            "64.7%"
          ],
          [
            "collections",
            "228",
            "63.2%"
          ],
          [
            "telecaller",
            "1,541",
            "62.8%"
          ],
          [
            "international voice process",
            "220",
            "54.5%"
          ],
          [
            "field sales",
            "2,656",
            "53.9%"
          ],
          [
            "real estate sales",
            "229",
            "52.4%"
          ],
          [
            "marketing (general)",
            "377",
            "52.0%"
          ],
          [
            "insurance",
            "285",
            "51.2%"
          ],
          [
            "recruiter and talent acquisition",
            "456",
            "45.4%"
          ],
          [
            "HR",
            "583",
            "44.1%"
          ],
          [
            "customer service",
            "1,204",
            "38.6%"
          ],
          [
            "relationship manager",
            "1,887",
            "35.9%"
          ],
          [
            "loans",
            "535",
            "32.9%"
          ],
          [
            "retail sales",
            "545",
            "24.4%"
          ],
          [
            "business development",
            "3,130",
            "15.9%"
          ]
        ],
        "note": "Rupee salaries only. Roles with fewer than 200 entry-level jobs left out."
      },
      "callout": "**Lead:** the median top of stated pay on jobs that mention targets is ₹3.6 lakh a year, the same as the whole index."
    },
    {
      "title": "What do listings say alongside the word targets?",
      "sub": "Terms that appear in the same descriptions.",
      "paras": [
        "Less than you would hope. Freshers are named in 30.1% of these listings, so entry-level candidates are clearly welcome. But incentives are mentioned in only 21.5%. That leaves almost four in five listings naming a target without naming what you earn for hitting it. PF, ESI or health insurance appears in 7.8% and night, rotational, US or UK shifts in 7.9%.",
        "The skills fit the work. Communication skills are mentioned in 75.6%, English in 32.9% and Hindi in 11.5%, CRM tools in 28.8%, negotiation in 26.0% and calling or telecalling in 20.7%. Read together: you will be speaking to customers, logging each conversation, and being counted on the result. None of that is bad. It is just better to know the number on day one than in month two."
      ],
      "chart": {
        "id": "rstifj28Terms",
        "kind": "hbar",
        "label": "What the listings say about the job: share that mention each term (20,870 listings with a full description)",
        "labels": [
          "targets",
          "freshers",
          "incentives",
          "a portfolio",
          "night, rotational, US or UK shifts",
          "PF, ESI or health insurance",
          "work from office",
          "a certificate",
          "immediate joining",
          "a two-wheeler or driving licence"
        ],
        "values": [
          100.0,
          30.1,
          21.5,
          9.1,
          7.9,
          7.8,
          7.4,
          5.4,
          5.4,
          4.4
        ],
        "unit": "%"
      }
    },
    {
      "title": "What should you ask before taking a job with targets?",
      "sub": "Five questions, and who to put them to.",
      "paras": [
        "Ask five things, and get the answers in writing. What exactly is counted: calls, meetings, sales or revenue? What is the monthly number for a new joiner, and is there a ramp in the first months? How much of the pay is fixed and how much depends on the target? What share of the current team hit the number last quarter? What happens if you miss it two months running? A manager who answers plainly is a good sign.",
        "Put those questions to the person who sets the target: the sales manager, area sales manager or team lead, not a general HR address. Your email needs three lines. Name the role. Attach a one-page plan for your first month: who you would call, how many conversations a day, what you would say. Ask for a short call about the target. Follow up once.",
        "Mass applying will not get you those answers. The Interview Guys (April 2026) put the typical success rate of an online application at roughly 0.1% to 2%. One direct email to the right manager does more. Stu does the slow parts: it finds who is hiring with a verified work email and drafts the email, and nothing is sent until you start a campaign."
      ]
    }
  ],
  "method": [
    "This report counts **20,870 listings** from the Studojo Jobs Index: active listings for India posted between 16 November and 4 December 2026, tagged entry-level or internship, as of our pull on 5 December 2026. A listing counts when its description (200 or more characters) mentions targets, by keyword match.",
    "Pay: 7,050 of 19,382 entry-level listings (36.4%) state a salary in rupees and 38 of 1,488 internships (2.6%) state a stipend. We use the top of each stated range, per year for jobs and per month for internships, and leave out listings that state no pay or pay in another currency.",
    "Skills and terms are counted on the 20,870 listings (100.0%) whose description has at least 200 characters, by keyword match, so one listing can count for several skills (cloud and AI mentions that come from one large employer's standard company description are not counted). The listings come from job boards (Naukri, LinkedIn, Shine, Internshala) and company career pages; the same opening posted in two places can appear twice, and listings that closed before 5 December are not counted.",
    "The sources the index reads change from month to month, so compare shares between editions, not counts. Studojo builds this index for Stu, its AI career agent, to match people to jobs and find who is hiring. The report describes listings, not hires, and 19 days of data is not a trend."
  ],
  "faq": [
    {
      "q": "What are sales targets in a job?",
      "a": "Sales targets are the numbers you are measured on, such as calls, meetings, units sold or revenue in a month. In the Studojo Jobs Index, 20,870 entry-level and internship listings mention targets, 20.5% of all listings with a full description."
    },
    {
      "q": "Do all jobs with targets involve selling?",
      "a": "No. Business development (17.0%), field sales (13.0%) and relationship manager (9.1%) lead, but HR and recruiter roles carry hiring targets and warehouse roles carry output targets. Check which kind the listing means."
    },
    {
      "q": "What is a normal sales target for freshers?",
      "a": "Our data cannot tell you, and we will not invent one. We count the word targets, not the figure behind it, which is why you should ask for the monthly number and the first-month ramp before you accept."
    },
    {
      "q": "Do jobs with targets pay more?",
      "a": "Not on stated pay. The median top of range on the 7,050 jobs that state pay is ₹3.6 lakh a year, the same as the index median. Only 21.5% of these listings mention incentives at all."
    },
    {
      "q": "Can a fresher get a job with targets?",
      "a": "Yes. 30.1% of listings that mention targets also mention freshers, and all of them are entry-level or internship listings. The common titles are Business Development Associate, Sales Executive and Relationship Manager."
    },
    {
      "q": "How do I find fresher jobs without sales targets?",
      "a": "Look outside sales titles. About one in five listings we track mention targets, so most do not. Titles with business development, sales, relationship manager or telecaller in them are where targets cluster."
    }
  ],
  "takeaway": {
    "sub": "What 20,870 listings that mention targets tell a fresher.",
    "items": [
      [
        "One in five listings",
        "20.5% of listings with a full description mention targets. It is a normal part of entry-level work, mostly in sales."
      ],
      [
        "Three kinds of target",
        "Sales, hiring and output targets all use the same word. Find out which one the listing means."
      ],
      [
        "The reward is often missing",
        "Only 21.5% mention incentives. Ask for the fixed pay and the variable pay separately."
      ],
      [
        "No premium on paper",
        "Median top of stated pay is ₹3.6 lakh a year, level with the index."
      ],
      [
        "Ask the manager",
        "Email the sales manager your first-month plan and your questions about the number. Follow up once."
      ]
    ]
  },
  "related": [
    {
      "slug": "crm-jobs-for-freshers-india-2026",
      "kicker": "Degree",
      "title": "CRM Jobs for Freshers in India 2026"
    },
    {
      "slug": "studojo-jobs-index-december-2026",
      "kicker": "Index",
      "title": "Studojo Jobs Index, December 2026"
    },
    {
      "slug": "fresher-salary-india-2026",
      "kicker": "Data",
      "title": "Fresher Salary in India 2026"
    }
  ],
  "dataset": {
    "name": "Studojo Jobs Index, 16 November to 4 December 2026: Sales Targets in Fresher Jobs 2026",
    "description": "20,870 active entry-level and internship listings for India posted 16 November to 4 December 2026 (sales targets), with stated pay, locations, skills mentioned and posting days, from the Studojo Jobs Index.",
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
      <StuCta via="report-sales-targets-in-fresher-jobs-2026" place="report-end" size="card" title={"Want to ask the sales manager about the target yourself?"} line={"Start with one short call with Stu: say the role, city and pay you want. Stu finds jobs that fit and who's hiring, writes a short personal email, and sends from your own inbox once you start a campaign."} />
    </DataReport>
  );
}
