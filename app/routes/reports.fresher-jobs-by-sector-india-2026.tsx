import { StuCta } from "~/components/site-b2c/StuCta";
import { DataReport, dataReportMeta, type DataReportContent } from "~/components/reports/DataReport";

// SEO-W3 (10 Dec 2026): a data report from the Studojo Jobs Index (India listings posted 16 November to 4 December 2026).
// The numbers come from the index pull of 5 Dec; the words passed the bulk content gate (no invented numbers, no retired claims).
const R: DataReportContent = {
  "slug": "fresher-jobs-by-sector-india-2026",
  "title": "Fresher Jobs by Sector 2026: Listings, Pay and Internships by Category",
  "short": "Fresher Jobs by Sector 2026",
  "description": "Fresher jobs by sector: customer success, service and operations leads with 9,105 listings, then sales and business development (6,109). Top median ₹4.8 lakh.",
  "keywords": "fresher jobs by sector, which sector has most jobs for freshers, sector wise jobs in india, best sector for freshers",
  "h1": "Fresher Jobs by Sector in India:",
  "h1em": "Volume, Pay and Internships",
  "sub": "Among listings that job boards file under a category, Customer Success, Service & Operations has the most, 9,105, then Sales & Business Development with 6,109 and BFSI with 2,890. Healthcare & Life Sciences has the highest median stated pay, ₹4.8 lakh a year.",
  "published": "2026-12-10",
  "scope": "India · all listings, by job board category",
  "findings": [
    "Fresher jobs by sector are led by **Customer Success, Service & Operations, with 9,105 listings**, in the job boards' own categories for listings posted between 16 November and 4 December.",
    "**Sales is second and spread across names.** Sales & Business Development has 6,109 listings, and Sales & Marketing (1,075), Telesales (1,036) and Field Sales (776) are filed separately.",
    "**Healthcare & Life Sciences has the top median stated pay**, ₹4.8 lakh a year, and 53.0% of its jobs state pay. Sales & Business Development follows at ₹4.2 lakh.",
    "**IT Services & Consulting is an internship route.** 25.7% of its 1,736 listings are internships, but only 5.0% of its jobs state pay, with a median of ₹3 lakh.",
    "**The move that works in any sector is writing to the person who runs the team**, not browsing a category page. Only 7.3% of listings with a description give an email, so Stu finds who hires and writes a note you send from your own inbox."
  ],
  "stats": [
    {
      "num": "123,310",
      "label": "All listings, by job board category, 16 Nov to 4 Dec 2026",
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
      "title": "Which sector has the most jobs for freshers?",
      "sub": "Listings by job board category",
      "paras": [
        "Customer Success, Service & Operations is the sector with the most fresher jobs, with 9,105 listings posted between 16 November and 4 December in the Studojo Jobs Index. Sales & Business Development is second with 6,109, then BFSI, Investments & Trading with 2,890 and Human Resources with 2,402. These are the job boards' own category names, and only listings from boards that file a category count here, about half of the index.",
        "The next group is close together. Healthcare & Life Sciences has 1,971 listings, BPO / Call Center 1,932, IT Services & Consulting 1,736 and Production, Manufacturing & Engineering 1,726. Finance & Accounting has 1,514 and Food, Beverage & Hospitality 1,197. Medical / Healthcare has 1,189, Sales & Marketing 1,075, the software engineering and QA category 1,037 and Telesales 1,036.",
        "Because each board names its own categories, some overlap. Customer work appears as Customer Success, Service & Operations, as BPO / Call Center and as a customer support, BPO, voice and blended category (613). Sales is split four ways, and healthcare two ways, with Medical / Healthcare beside Healthcare & Life Sciences. Read each count as a floor for that kind of work, not a full count."
      ],
      "chart": {
        "id": "rfjbsi226Sect",
        "kind": "hbar",
        "label": "Listings by job board category, 16 Nov to 4 Dec 2026",
        "labels": [
          "Customer Success, Service & Operations",
          "Sales & Business Development",
          "BFSI, Investments & Trading",
          "Human Resources",
          "Healthcare & Life Sciences",
          "BPO / Call Center",
          "IT Services & Consulting",
          "Production, Manufacturing & Engineering",
          "Finance & Accounting",
          "Food, Beverage & Hospitality"
        ],
        "values": [
          9105,
          6109,
          2890,
          2402,
          1971,
          1932,
          1736,
          1726,
          1514,
          1197
        ],
        "unit": "listings"
      },
      "table": {
        "head": [
          "Category (as the job board files it)",
          "Listings",
          "Internship share",
          "Jobs that state pay",
          "Median stated pay a year"
        ],
        "rows": [
          [
            "Customer Success, Service & Operations",
            "9,105",
            "0.4%",
            "66.5%",
            "4 lakh"
          ],
          [
            "Sales & Business Development",
            "6,109",
            "1.8%",
            "65.7%",
            "4.2 lakh"
          ],
          [
            "BFSI, Investments & Trading",
            "2,890",
            "0.2%",
            "52.3%",
            "4 lakh"
          ],
          [
            "Human Resources",
            "2,402",
            "13.2%",
            "44.5%",
            "3.5 lakh"
          ],
          [
            "Healthcare & Life Sciences",
            "1,971",
            "0.3%",
            "53.0%",
            "4.8 lakh"
          ],
          [
            "BPO / Call Center",
            "1,932",
            "0.8%",
            "9.0%",
            "4.5 lakh"
          ],
          [
            "IT Services & Consulting",
            "1,736",
            "25.7%",
            "5.0%",
            "3 lakh"
          ],
          [
            "Production, Manufacturing & Engineering",
            "1,726",
            "2.0%",
            "44.5%",
            "3.6 lakh"
          ],
          [
            "Finance & Accounting",
            "1,514",
            "7.9%",
            "34.3%",
            "4 lakh"
          ],
          [
            "Food, Beverage & Hospitality",
            "1,197",
            "0.3%",
            "25.4%",
            "3.5 lakh"
          ],
          [
            "Medical / Healthcare",
            "1,189",
            "4.9%",
            "5.0%",
            "3 lakh"
          ],
          [
            "Sales & Marketing",
            "1,075",
            "98.8%",
            "0.0%",
            "too few state pay"
          ],
          [
            "Engineering - Software & QA",
            "1,037",
            "3.9%",
            "11.5%",
            "4 lakh"
          ],
          [
            "Telesales",
            "1,036",
            "0.2%",
            "100.0%",
            "3 lakh"
          ],
          [
            "Teaching & Training",
            "962",
            "0.6%",
            "35.3%",
            "3.8 lakh"
          ],
          [
            "Marketing & Communication",
            "876",
            "9.1%",
            "55.4%",
            "4 lakh"
          ],
          [
            "Field Sales",
            "776",
            "0.3%",
            "100.0%",
            "3.6 lakh"
          ],
          [
            "Administration & Facilities",
            "665",
            "0.8%",
            "36.5%",
            "3 lakh"
          ],
          [
            "Customer Support - BPO / Voice / Blended",
            "613",
            "0.2%",
            "100.0%",
            "2.7 lakh"
          ],
          [
            "Business Operations",
            "588",
            "26.5%",
            "0.0%",
            "too few state pay"
          ]
        ],
        "note": "Only listings from boards that file a category (about half of the index); categories as the boards name them, 250 or more listings each."
      },
      "callout": "**Lead:** Add related categories together in your head: customer work and sales work, taken together, are the biggest share by far."
    },
    {
      "title": "Which sector pays freshers the most?",
      "sub": "Median stated pay by category, top of the range",
      "paras": [
        "Healthcare & Life Sciences has the highest median, ₹4.8 lakh a year, with 53.0% of its jobs stating pay. BPO / Call Center shows ₹4.5 lakh, but only 9.0% of its jobs state pay, so that figure rests on few listings. Sales & Business Development is at ₹4.2 lakh, and Customer Success, BFSI, Finance & Accounting, Marketing & Communication and the software engineering and QA category sit at ₹4 lakh.",
        "At the low end, IT Services & Consulting, Medical / Healthcare, Telesales and Administration & Facilities show ₹3 lakh, and the customer support, BPO, voice and blended category ₹2.7 lakh. Human Resources and Food, Beverage & Hospitality are at ₹3.5 lakh, Production, Manufacturing & Engineering at ₹3.6 lakh and Teaching & Training at ₹3.8 lakh.",
        "How often pay is stated depends on the board as much as the work. Telesales, Field Sales and the customer support, BPO, voice and blended category state pay on every job, while Sales & Marketing and Business Operations state it on none. Across the whole index, 32,274 jobs (30.5%) state pay, with a median of ₹3.6 lakh, and the ₹3 to 5 lakh band holds 45.7% of them."
      ],
      "chart": {
        "id": "rfjbsi226Pay",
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
      "callout": "**Lead:** A higher sector median is a reason to look, not a promise. Ask each employer for the fixed monthly pay."
    },
    {
      "title": "Which sectors take freshers as interns?",
      "sub": "Internship share by category, and what stipends look like",
      "paras": [
        "Sales & Marketing is almost all internships, 98.8% of its 1,075 listings, which suggests it comes from a board that mostly lists internships. Business Operations is at 26.5% and IT Services & Consulting at 25.7%. Human Resources is at 13.2%, Marketing & Communication 9.1% and Finance & Accounting 7.9%. Every other category shown is under 5%, and Customer Success, BFSI and Telesales are near zero.",
        "Stipends are rarely stated anywhere. Across the whole index, only 402 of the 17,575 internships (2.3%) state a stipend, with a median of ₹14,000 a month. Of those, 171 (42.5%) sit between ₹10,000 and ₹20,000 and 104 (25.9%) between ₹20,000 and ₹40,000, while 39 are under ₹5,000. Ask for the amount before you accept.",
        "If you want a sector that teaches you on the job first, IT services, business operations and HR are where the internship doors are. If you need a salary from month one, customer work, sales and BFSI hire freshers straight into jobs, and most of their jobs state pay: 66.5%, 65.7% and 52.3%."
      ],
      "chart": {
        "id": "rfjbsi226Stipend",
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
      "title": "What roles and skills cut across sectors?",
      "sub": "Role groups matched on the job title, whole index",
      "paras": [
        "Category names hide the actual job. Matched on the title instead, customer service is the top role with 10,048 listings, work a board could file under any of its customer categories. A relationship manager (6,555) or insurance title (4,279) might sit under BFSI or under sales. Business development (5,848), field sales (4,654) and telecaller (3,592) fill the sales side, and HR has 6,785 against 2,402 filed under Human Resources.",
        "Skills travel across sectors. Communication skills are named in 58.1% of listings with a description, and English in 22.8%. Excel follows at 14.9%, then calling or telecalling at 10.4% and CRM tools at 9.6%. Negotiation (8.2%) and social media (8.1%) are close behind. Technical skills are rare across the index: cloud is in 3.4% and Python in 3.1%.",
        "Choosing a sector, then, is mostly choosing which of these skills to show. Customer and sales sectors reward clear speech and calling. BFSI and finance reward Excel and comfort with numbers. IT services rewards the few freshers who can show working code. Pick the sector whose proof you can produce this week."
      ],
      "chart": {
        "id": "rfjbsi226Skills",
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
      "title": "What is the best sector for freshers, and how do you get in?",
      "sub": "Who to write to in each sector",
      "paras": [
        "The best sector for freshers is the one where you can show proof fast. By volume, customer work and sales lead. By stated pay, Healthcare & Life Sciences leads at ₹4.8 lakh. For learning on the job through an internship first, IT services and business operations stand out. Pick one, then write to the person who runs the team, not the careers inbox.",
        "Who that is depends on the sector. In customer service and BPO, the process manager or team lead. In sales and BFSI, the branch or area sales manager. In healthcare, the department head or the hospital's HR head. In manufacturing, the production or plant manager. In IT services, the engineering or delivery lead. Only 7,429 listings (7.3% of those with a description) include an email.",
        "Send one small proof that fits: a short call recording for customer roles, a one-page territory plan for sales, an Excel reconciliation for finance, a project link for IT. Keep the email to three lines and follow up once, then stop. Stu does the slow parts: it finds jobs that fit you and the person hiring, verifies their work email and writes a personal note that goes from your own inbox once you start a campaign."
      ]
    }
  ],
  "method": [
    "This report counts **123,310 listings** from the Studojo Jobs Index: active listings for India posted between 16 November and 4 December 2026, tagged entry-level or internship, as of our pull on 5 December 2026. It covers the listings whose job board files them under a category, about half of the index, grouped by that category.",
    "Pay: 32,274 of 105,735 entry-level listings (30.5%) state a salary in rupees and 402 of 17,575 internships (2.3%) state a stipend. We use the top of each stated range, per year for jobs and per month for internships, and leave out listings that state no pay or pay in another currency.",
    "Skills and terms are counted on the 101,639 listings (82.4%) whose description has at least 200 characters, by keyword match, so one listing can count for several skills (cloud and AI mentions that come from one large employer's standard company description are not counted). The listings come from job boards (Naukri, LinkedIn, Shine, Internshala) and company career pages; the same opening posted in two places can appear twice, and listings that closed before 5 December are not counted.",
    "The sources the index reads change from month to month, so compare shares between editions, not counts. Studojo builds this index for Stu, its AI career agent, to match people to jobs and find who is hiring. The report describes listings, not hires, and 19 days of data is not a trend."
  ],
  "faq": [
    {
      "q": "Which sector has the most jobs for freshers?",
      "a": "Customer Success, Service & Operations, with 9,105 listings among those that job boards file under a category. Sales & Business Development has 6,109, and BFSI, Investments & Trading 2,890."
    },
    {
      "q": "Which sector pays freshers the highest?",
      "a": "Healthcare & Life Sciences has the highest median stated pay, ₹4.8 lakh a year, with 53.0% of its jobs stating pay. BPO / Call Center shows ₹4.5 lakh, but only 9.0% of its jobs state pay."
    },
    {
      "q": "What are sector wise jobs in India for freshers?",
      "a": "In the boards' own categories, customer service and operations lead, then sales, BFSI, HR, healthcare, BPO, IT services and manufacturing. Categories overlap because each board names its own, so treat each count as a floor."
    },
    {
      "q": "What is the best sector for freshers?",
      "a": "It depends on what you need. Customer work and sales have the most listings, and Healthcare & Life Sciences has the highest median stated pay. For an internship first, Business Operations (26.5%) and IT Services & Consulting (25.7%) are among the most internship-heavy categories."
    },
    {
      "q": "Do IT sector jobs for freshers state a salary?",
      "a": "Rarely. Only 5.0% of IT Services & Consulting jobs state pay, with a median of ₹3 lakh, and 11.5% of jobs in the software engineering and QA category, with a median of ₹4 lakh. Ask for the figure early."
    },
    {
      "q": "Why do the sector counts not add up to all listings?",
      "a": "Only boards that file a category are counted, about half of the index, and only categories with 250 or more listings are shown. Some categories overlap, such as the sales and customer support ones."
    }
  ],
  "takeaway": {
    "sub": "Picking a sector with this data",
    "items": [
      [
        "Volume: customer and sales",
        "Customer Success, Service & Operations has 9,105 listings; Sales & Business Development 6,109."
      ],
      [
        "Pay: healthcare",
        "Healthcare & Life Sciences has the top median stated pay, ₹4.8 lakh a year."
      ],
      [
        "Internships: IT and operations",
        "About a quarter of IT services and business operations listings are internships."
      ],
      [
        "Categories overlap",
        "Each board names its own, so treat every count as a floor."
      ],
      [
        "Write to the team lead",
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
    "name": "Studojo Jobs Index, 16 November to 4 December 2026: Fresher Jobs by Sector 2026",
    "description": "123,310 active entry-level and internship listings for India posted 16 November to 4 December 2026 (all listings, by job board category), with stated pay, locations, skills mentioned and posting days, from the Studojo Jobs Index.",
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
      <StuCta via="report-fresher-jobs-by-sector-india-2026" place="report-end" size="card" title={"Not sure which sector to start in?"} line={"Tell Stu the kind of work, the city and the pay you want. Stu finds jobs that fit and the person hiring, and writes a short email you send from your own inbox."} />
    </DataReport>
  );
}
