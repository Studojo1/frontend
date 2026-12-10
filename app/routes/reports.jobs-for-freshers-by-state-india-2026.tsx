import { StuCta } from "~/components/site-b2c/StuCta";
import { DataReport, dataReportMeta, type DataReportContent } from "~/components/reports/DataReport";

// SEO-W3 (10 Dec 2026): a data report from the Studojo Jobs Index (India listings posted 16 November to 4 December 2026).
// The numbers come from the index pull of 5 Dec; the words passed the bulk content gate (no invented numbers, no retired claims).
const R: DataReportContent = {
  "slug": "jobs-for-freshers-by-state-india-2026",
  "title": "Jobs for Freshers by State 2026: Where 123,310 Listings Sit",
  "short": "Jobs for Freshers by State 2026",
  "description": "Jobs for freshers by state: Maharashtra has the most with 23,360 listings, then Karnataka (14,853) and Tamil Nadu (11,130). State pay medians: ₹3 to 4.2 lakh.",
  "keywords": "jobs for freshers by state, which state has most jobs for freshers, state wise jobs for freshers, jobs for freshers in india by state",
  "h1": "Jobs for Freshers by State in India:",
  "h1em": "Where the Listings Are",
  "sub": "Maharashtra has the most jobs for freshers, with 23,360 listings naming a city there, followed by Karnataka with 14,853 and Tamil Nadu with 11,130. Median stated pay runs from ₹3 lakh to ₹4.2 lakh a year by state, and Karnataka, Haryana and Telangana sit at ₹4 lakh.",
  "published": "2026-12-10",
  "scope": "India · all listings, by state",
  "findings": [
    "Jobs for freshers by state: **Maharashtra leads with 23,360 listings**, 20,426 jobs and 2,934 internships, among listings posted between 16 November and 4 December in the Studojo Jobs Index.",
    "**The top of the table is steep.** After Maharashtra come Karnataka with 14,853 and Tamil Nadu with 11,130, then Uttar Pradesh (9,242), Delhi (8,702), Gujarat (8,248) and Haryana (8,123).",
    "**Karnataka, Haryana, Telangana, West Bengal and Kerala** have a median stated pay of ₹4 lakh a year, above Maharashtra's ₹3.5 lakh. Bihar and Jharkhand show ₹4.2 lakh on smaller counts.",
    "**How often pay is stated varies a lot by state.** 47.4% of jobs in Bihar and 41.2% in Chandigarh state it, against 21.9% in Kerala and 17.4% in Goa.",
    "**The move that works in any state is writing to the local decision maker**, the branch manager or team lead. Only 7.3% of listings with a description give an email, so Stu finds who hires and writes a note you send from your own inbox."
  ],
  "stats": [
    {
      "num": "123,310",
      "label": "All listings, by state, 16 Nov to 4 Dec 2026",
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
      "title": "Which state has the most jobs for freshers?",
      "sub": "Listings by state, with cities mapped to states by us",
      "paras": [
        "Maharashtra has the most jobs for freshers by state, with 23,360 listings in the Studojo Jobs Index naming a city there, posted between 16 November and 4 December. Karnataka is second with 14,853 and Tamil Nadu third with 11,130. Uttar Pradesh has 9,242, Delhi 8,702, Gujarat 8,248, Haryana 8,123 and Telangana 7,645. A listing counts for a state when it names a city in that state, and one listing can count in more than one state.",
        "Below the top eight, the counts drop fast. West Bengal has 5,376, Rajasthan 3,745, Kerala 3,085 and Madhya Pradesh 2,936. Chandigarh has 2,222 jobs and 199 internships, Odisha 1,046 jobs and Andhra Pradesh 956. Punjab has 626 jobs, Bihar 572, Chhattisgarh 500, Jharkhand 444, Uttarakhand 400, Goa 384 and Assam 279. 9,191 listings name no city at all and are left out of this table.",
        "Internships cluster in the same places. Maharashtra has 2,934, Karnataka 2,021, Delhi 1,282, Uttar Pradesh 1,113 and Haryana 1,112. Chhattisgarh is the odd one: 256 internships next to 500 jobs, a far higher internship mix than any big state. Across the whole index, 17,575 of the 123,310 listings (14.3%) are internships."
      ],
      "chart": {
        "id": "rjffbsi25States",
        "kind": "hbar",
        "label": "Listings by state (cities mapped to states), 16 Nov to 4 Dec 2026",
        "labels": [
          "Maharashtra",
          "Karnataka",
          "Tamil Nadu",
          "Uttar Pradesh",
          "Delhi",
          "Gujarat",
          "Haryana",
          "Telangana",
          "West Bengal",
          "Rajasthan",
          "Kerala",
          "Madhya Pradesh"
        ],
        "values": [
          23360,
          14853,
          11130,
          9242,
          8702,
          8248,
          8123,
          7645,
          5376,
          3745,
          3085,
          2936
        ],
        "unit": "listings"
      },
      "table": {
        "head": [
          "State or territory",
          "Entry-level jobs",
          "Internships",
          "Jobs that state pay",
          "Median stated pay a year"
        ],
        "rows": [
          [
            "Maharashtra",
            "20,426",
            "2,934",
            "31.8%",
            "3.5 lakh"
          ],
          [
            "Karnataka",
            "12,832",
            "2,021",
            "28.9%",
            "4 lakh"
          ],
          [
            "Tamil Nadu",
            "10,339",
            "791",
            "34.1%",
            "3.6 lakh"
          ],
          [
            "Uttar Pradesh",
            "8,129",
            "1,113",
            "33.9%",
            "3.6 lakh"
          ],
          [
            "Delhi",
            "7,420",
            "1,282",
            "35.6%",
            "3.6 lakh"
          ],
          [
            "Gujarat",
            "7,628",
            "620",
            "33.3%",
            "3.6 lakh"
          ],
          [
            "Haryana",
            "7,011",
            "1,112",
            "29.6%",
            "4 lakh"
          ],
          [
            "Telangana",
            "6,944",
            "701",
            "31.7%",
            "4 lakh"
          ],
          [
            "West Bengal",
            "5,023",
            "353",
            "30.6%",
            "4 lakh"
          ],
          [
            "Rajasthan",
            "3,285",
            "460",
            "33.7%",
            "3.6 lakh"
          ],
          [
            "Kerala",
            "2,736",
            "349",
            "21.9%",
            "4 lakh"
          ],
          [
            "Madhya Pradesh",
            "2,579",
            "357",
            "33.5%",
            "3.8 lakh"
          ],
          [
            "Chandigarh",
            "2,222",
            "199",
            "41.2%",
            "3.8 lakh"
          ],
          [
            "Odisha",
            "1,046",
            "77",
            "34.1%",
            "3.8 lakh"
          ],
          [
            "Andhra Pradesh",
            "956",
            "127",
            "29.9%",
            "3.8 lakh"
          ],
          [
            "Chhattisgarh",
            "500",
            "256",
            "28.4%",
            "3 lakh"
          ],
          [
            "Punjab",
            "626",
            "90",
            "40.1%",
            "3.1 lakh"
          ],
          [
            "Bihar",
            "572",
            "55",
            "47.4%",
            "4.2 lakh"
          ],
          [
            "Jharkhand",
            "444",
            "58",
            "41.9%",
            "4.2 lakh"
          ],
          [
            "Uttarakhand",
            "400",
            "64",
            "32.0%",
            "3.2 lakh"
          ],
          [
            "Goa",
            "384",
            "30",
            "17.4%",
            "3.5 lakh"
          ],
          [
            "Assam",
            "279",
            "17",
            "29.4%",
            "3.9 lakh"
          ]
        ],
        "note": "A listing counts for a state when it names a city in that state (cities mapped by us; a listing can name cities in more than one state). Pay is the top of the stated range, shown when 30 or more jobs state it. Listings that name no Indian city are not counted here."
      },
      "callout": "**Lead:** Delhi, Haryana and Uttar Pradesh share one job area around the capital. If you live there, count all three."
    },
    {
      "title": "Which state pays freshers the most?",
      "sub": "Median stated pay by state, top of the range",
      "paras": [
        "Bihar and Jharkhand have the highest state medians, ₹4.2 lakh a year, but on smaller counts: 572 and 444 jobs, of which 47.4% and 41.9% state pay. Karnataka, Haryana, Telangana, West Bengal and Kerala sit at ₹4 lakh. Assam is at ₹3.9 lakh, and Madhya Pradesh, Chandigarh, Odisha and Andhra Pradesh at ₹3.8 lakh. Tamil Nadu, Uttar Pradesh, Delhi, Gujarat and Rajasthan are at ₹3.6 lakh.",
        "Maharashtra, the biggest state by listings, has a median of ₹3.5 lakh, as does Goa. Uttarakhand is at ₹3.2 lakh, Punjab at ₹3.1 lakh and Chhattisgarh lowest at ₹3 lakh. The full spread is ₹3 lakh to ₹4.2 lakh, about ₹10,000 a month at the top of the range, so the role you take matters more than the state you pick.",
        "Across the whole index, 32,274 jobs (30.5%) state pay in rupees, with a median of ₹3.6 lakh and a middle half of ₹2.8 lakh to ₹5 lakh. The ₹3 to 5 lakh band holds 14,763 jobs (45.7%). How often pay is stated varies more than the pay itself: 47.4% in Bihar and 41.2% in Chandigarh, against 21.9% in Kerala and 17.4% in Goa. Where few state it, ask early."
      ],
      "chart": {
        "id": "rjffbsi25Pay",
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
      "callout": "**Lead:** In Kerala and Goa, most listings give no figure, so ask for the fixed monthly pay before the first interview."
    },
    {
      "title": "Which cities carry each state's count?",
      "sub": "Top cities across the index",
      "paras": [
        "Big states are mostly one or two cities. Maharashtra's count rests on Mumbai, with 13,842 listings, and Pune, with 7,483. Karnataka is mostly Bengaluru (14,387). Tamil Nadu leans on Chennai (8,193), Telangana on Hyderabad (7,551), West Bengal on Kolkata (4,996) and Gujarat on Ahmedabad (4,817). Haryana's count is mostly Gurugram (6,149), and Uttar Pradesh has Noida (6,185) at its core.",
        "That shapes your search. If you live in Tamil Nadu, Gujarat or Uttar Pradesh, a good share of jobs sit outside the biggest city, so search your nearest city too. If you are in Karnataka, Telangana or West Bengal, nearly everything is in Bengaluru, Hyderabad or Kolkata, and moving there, or writing to employers there, widens your options most.",
        "Remote work does not change the map much. 6,297 listings (5.1%) are marked remote, so most fresher jobs, in every state, still expect you in a city. Where we found them: Naukri carried 43.5%, company career sites and ATS pages 23.0%, LinkedIn 17.2%, Shine 10.1% and Internshala 6.1%. That is where they were posted, not a ranking."
      ],
      "chart": {
        "id": "rjffbsi25Cities",
        "kind": "hbar",
        "label": "Where the listings are: top cities (Studojo Jobs Index, 16 Nov to 4 Dec 2026, n=123,310)",
        "labels": [
          "Bengaluru",
          "Mumbai",
          "Delhi",
          "Chennai",
          "Hyderabad",
          "Pune",
          "Noida",
          "Gurugram",
          "Kolkata",
          "Ahmedabad"
        ],
        "values": [
          14387,
          13842,
          8702,
          8193,
          7551,
          7483,
          6185,
          6149,
          4996,
          4817
        ],
        "unit": "listings"
      }
    },
    {
      "title": "What roles and terms do fresher listings share across India?",
      "sub": "Role groups and terms across the index",
      "paras": [
        "Across the index as a whole, a few roles lead. Customer service tops the role groups at 10,048 listings, and HR (6,785) and relationship manager (6,555) are close behind. Business development (5,848), field sales (4,654) and insurance (4,279) follow, then telecaller, hotel and hospitality, marketing and recruiter. Calling, selling and people roles lead what the index offers freshers.",
        "The terms are similar too. Among listings with a full description, 27.0% mention freshers, 20.5% targets and 11.2% incentives. Work from office is in 8.9%, night or rotational shifts in 8.7% and PF, ESI or health insurance in 7.1%. Work from home is in just 4.1%. Targets in one listing out of five tells you how much of this work is sales.",
        "Local languages matter in their own states. Tamil is named in 2,732 listings, Kannada in 1,466, Telugu in 1,253 and Marathi in 1,200. Malayalam appears in 779, Bengali in 655 and Gujarati in 648. Hindi is named in 7,415. If you speak the local language of the state you are targeting, put it in your first line."
      ],
      "chart": {
        "id": "rjffbsi25Terms",
        "kind": "hbar",
        "label": "What the listings say about the job: share that mention each term (101,639 listings with a full description)",
        "labels": [
          "freshers",
          "targets",
          "incentives",
          "work from office",
          "night, rotational, US or UK shifts",
          "a certificate",
          "a portfolio",
          "PF, ESI or health insurance",
          "immediate joining",
          "work from home"
        ],
        "values": [
          27.0,
          20.5,
          11.2,
          8.9,
          8.7,
          7.5,
          7.2,
          7.1,
          5.6,
          4.1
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
      "title": "How do you get a fresher job in another state?",
      "sub": "Who to write to, and how to make the move easy",
      "paras": [
        "Pick one or two cities, not a whole state. Then write to the person who runs the local team: the branch manager for banking, insurance and field sales, the process manager or team lead for customer service, the HR head for HR roles, and the plant or production head in manufacturing towns. Only 7,429 listings (7.3% of those with a description) include an email, so you will usually need to find the name.",
        "Make the move easy to say yes to. Your email is three lines: the role, that you are moving to that city and from when, and one small proof of work, such as a short call recording for a support role or a one-page plan for a sales territory. Mention the local language if you speak it. Follow up once after four or five days, then stop.",
        "Applying from far away through a portal is the weakest version of this. The typical success rate of an online application is cited at 0.1% to 2% (The Interview Guys, April 2026). Stu finds jobs that fit you in the cities you name and the person who is hiring, verifies their work email, and writes a short personal note that goes from your own inbox once you start a campaign."
      ]
    }
  ],
  "method": [
    "This report counts **123,310 listings** from the Studojo Jobs Index: active listings for India posted between 16 November and 4 December 2026, tagged entry-level or internship, as of our pull on 5 December 2026. It covers every listing in the index for those 19 days that names an Indian city, grouped by state.",
    "Pay: 32,274 of 105,735 entry-level listings (30.5%) state a salary in rupees and 402 of 17,575 internships (2.3%) state a stipend. We use the top of each stated range, per year for jobs and per month for internships, and leave out listings that state no pay or pay in another currency.",
    "Skills and terms are counted on the 101,639 listings (82.4%) whose description has at least 200 characters, by keyword match, so one listing can count for several skills (cloud and AI mentions that come from one large employer's standard company description are not counted). The listings come from job boards (Naukri, LinkedIn, Shine, Internshala) and company career pages; the same opening posted in two places can appear twice, and listings that closed before 5 December are not counted.",
    "The sources the index reads change from month to month, so compare shares between editions, not counts. Studojo builds this index for Stu, its AI career agent, to match people to jobs and find who is hiring. The report describes listings, not hires, and 19 days of data is not a trend."
  ],
  "faq": [
    {
      "q": "Which state has the most jobs for freshers?",
      "a": "Maharashtra, with 23,360 listings naming a city there, posted between 16 November and 4 December 2026. Karnataka has 14,853 and Tamil Nadu 11,130. Most of Maharashtra's count is Mumbai (13,842) and Pune (7,483)."
    },
    {
      "q": "Which state pays freshers the most?",
      "a": "Bihar and Jharkhand have the highest median stated pay, ₹4.2 lakh a year, on smaller counts. Among the big states, Karnataka, Haryana and Telangana are at ₹4 lakh, and Maharashtra is at ₹3.5 lakh."
    },
    {
      "q": "How are jobs for freshers in India by state counted?",
      "a": "A listing counts for a state when it names a city in that state, with cities mapped to states by us. A listing can count in more than one state, and the 9,191 listings that name no city are left out."
    },
    {
      "q": "Which state has the most internships for freshers?",
      "a": "Maharashtra, with 2,934, then Karnataka with 2,021 and Delhi with 1,282. Uttar Pradesh has 1,113 and Haryana 1,112. Across the index, 14.3% of listings are internships."
    },
    {
      "q": "Are there state wise jobs for freshers in smaller states?",
      "a": "Yes, but fewer. Odisha has 1,046 jobs, Andhra Pradesh 956, Punjab 626, Bihar 572, Chhattisgarh 500, Jharkhand 444, Uttarakhand 400, Goa 384 and Assam 279. In smaller states, writing directly to local employers matters more."
    },
    {
      "q": "Should I move to another state for my first job?",
      "a": "Move for the role, not the state. Median stated pay runs from ₹3 lakh to ₹4.2 lakh a year by state, a small gap, while roles differ far more. A strong role in a city with many listings, such as Bengaluru or Mumbai, is the better reason to move."
    }
  ],
  "takeaway": {
    "sub": "What the state map tells you",
    "items": [
      [
        "Maharashtra leads on volume",
        "23,360 listings, mostly in Mumbai and Pune."
      ],
      [
        "Pay gaps are small",
        "State medians run from ₹3 lakh to ₹4.2 lakh a year."
      ],
      [
        "Pick cities, not states",
        "Most big states' counts rest on one or two cities."
      ],
      [
        "Use the local language",
        "Tamil is named in 2,732 listings and Kannada in 1,466."
      ],
      [
        "Write to the local lead",
        "Branch manager or team lead, three lines, one follow-up."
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
    "name": "Studojo Jobs Index, 16 November to 4 December 2026: Jobs for Freshers by State 2026",
    "description": "123,310 active entry-level and internship listings for India posted 16 November to 4 December 2026 (all listings, by state), with stated pay, locations, skills mentioned and posting days, from the Studojo Jobs Index.",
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
      <StuCta via="report-jobs-for-freshers-by-state-india-2026" place="report-end" size="card" title={"Want a first job in the city you choose?"} line={"Tell Stu the role, the city and the pay you want. Stu finds jobs that fit and the person hiring, and writes a short email you send from your own inbox."} />
    </DataReport>
  );
}
