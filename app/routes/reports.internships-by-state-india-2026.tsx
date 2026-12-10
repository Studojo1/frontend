import { StuCta } from "~/components/site-b2c/StuCta";
import { DataReport, dataReportMeta, type DataReportContent } from "~/components/reports/DataReport";

// SEO-W4 (11 and 12 Dec 2026): a data report from the Studojo Jobs Index (India listings posted 16 November to 4 December 2026).
// The numbers come from the index pull of 5 Dec; the words passed the bulk content gate (no invented numbers, no retired claims).
const R: DataReportContent = {
  "slug": "internships-by-state-india-2026",
  "title": "Internships by State in India 2026: Where 17,575 Internships Are",
  "short": "Internships by State in India 2026",
  "description": "Internships by state in India: Maharashtra leads with 2,934, then Karnataka (2,021) and Delhi (1,282). Few state a stipend; median ₹14,000 a month.",
  "keywords": "internships by state in india, which state has most internships, state wise internships, internships in india by state",
  "h1": "Internships by State in India:",
  "h1em": "Where 17,575 Openings Sit",
  "sub": "Of 17,575 internships posted between 16 November and 4 December, Maharashtra has the most (2,934), then Karnataka (2,021), Delhi (1,282), Uttar Pradesh (1,113) and Haryana (1,112). Only 2.3% state a stipend, with a median of ₹14,000 a month.",
  "published": "2026-12-12",
  "scope": "India · internships, by state",
  "findings": [
    "Internships by state in India start with **Maharashtra, at 2,934 internships**, ahead of Karnataka with 2,021 and Delhi with 1,282. Uttar Pradesh (1,113) and Haryana (1,112) are almost level.",
    "**One city carries most big states.** Bengaluru has 1,964 of Karnataka's 2,021 internships, Hyderabad 684 of Telangana's 701 and Gurugram 984 of Haryana's 1,112.",
    "**Stipends are rarely stated anywhere.** Only 402 internships (2.3%) give one. Gujarat has the highest median, ₹16,667 a month, and Delhi the lowest of the big states, ₹10,417.",
    "**Remote internships sit outside the state map.** 3,185 (18.1%) are marked remote and 4,220 name no city, so a small count for your state does not cap your options.",
    "**The move that works is emailing the founder or team lead directly.** 6.6% of descriptions give an email. Stu finds who is hiring, verifies their work email and writes a note you send from your own inbox."
  ],
  "stats": [
    {
      "num": "17,575",
      "label": "Internships, by state, 16 Nov to 4 Dec 2026",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "₹14,000",
      "label": "Median stated stipend a month, from the 402 internships that state one",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "23.3%",
      "label": "Of listings with a full description ask for social media",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    }
  ],
  "sections": [
    {
      "title": "Which state has the most internships in India?",
      "sub": "Internships by state, with stipend share and median",
      "paras": [
        "Internships by state in India are led by Maharashtra, with 2,934 of the 17,575 internships posted between 16 November and 4 December. Karnataka is second with 2,021 and Delhi third with 1,282. Uttar Pradesh (1,113) and Haryana (1,112) are almost tied for fourth. Tamil Nadu has 791, Telangana 701 and Gujarat 620. A listing counts for a state when it names a city in that state.",
        "The middle of the table is thinner. Rajasthan has 460, Madhya Pradesh 357, West Bengal 353 and Kerala 349. Chhattisgarh, with 256, sits above Chandigarh (199), Andhra Pradesh (127) and Punjab (90). Odisha has 77, Uttarakhand 64, Jharkhand 58, Bihar 55 and Goa 30. States with fewer than 30 internships are left out of the table, so several smaller states do not appear at all.",
        "Delhi, Uttar Pradesh and Haryana, the three states the NCR spans, together list more internships than Maharashtra. If you live anywhere in the NCR, your real pool is all three rows, not one. The same goes for border towns: an internship in a neighbouring state's big city may be closer than one in your own state capital, so search by distance, not by state line."
      ],
      "chart": {
        "id": "ribsi217inter",
        "kind": "hbar",
        "label": "Internships by state, 16 Nov to 4 Dec 2026",
        "labels": [
          "Maharashtra",
          "Karnataka",
          "Delhi",
          "Uttar Pradesh",
          "Haryana",
          "Tamil Nadu",
          "Telangana",
          "Gujarat",
          "Rajasthan",
          "Madhya Pradesh",
          "West Bengal",
          "Kerala"
        ],
        "values": [
          2934,
          2021,
          1282,
          1113,
          1112,
          791,
          701,
          620,
          460,
          357,
          353,
          349
        ],
        "unit": "listings"
      },
      "table": {
        "head": [
          "State",
          "Internships",
          "Share that state a stipend",
          "Median stated stipend a month"
        ],
        "rows": [
          [
            "Maharashtra",
            "2,934",
            "2.6%",
            "₹13,000"
          ],
          [
            "Karnataka",
            "2,021",
            "2.3%",
            "₹15,000"
          ],
          [
            "Delhi",
            "1,282",
            "3.0%",
            "₹10,417"
          ],
          [
            "Uttar Pradesh",
            "1,113",
            "4.9%",
            "₹12,000"
          ],
          [
            "Haryana",
            "1,112",
            "2.3%",
            "₹12,500"
          ],
          [
            "Tamil Nadu",
            "791",
            "2.9%",
            "₹14,000"
          ],
          [
            "Telangana",
            "701",
            "3.3%",
            "₹12,500"
          ],
          [
            "Gujarat",
            "620",
            "5.5%",
            "₹16,667"
          ],
          [
            "Rajasthan",
            "460",
            "2.8%",
            "too few state one"
          ],
          [
            "Madhya Pradesh",
            "357",
            "2.2%",
            "too few state one"
          ],
          [
            "West Bengal",
            "353",
            "1.7%",
            "too few state one"
          ],
          [
            "Kerala",
            "349",
            "1.1%",
            "too few state one"
          ],
          [
            "Chhattisgarh",
            "256",
            "0.0%",
            "too few state one"
          ],
          [
            "Chandigarh",
            "199",
            "5.5%",
            "too few state one"
          ],
          [
            "Andhra Pradesh",
            "127",
            "0.8%",
            "too few state one"
          ],
          [
            "Punjab",
            "90",
            "1.1%",
            "too few state one"
          ],
          [
            "Odisha",
            "77",
            "5.2%",
            "too few state one"
          ],
          [
            "Uttarakhand",
            "64",
            "1.6%",
            "too few state one"
          ],
          [
            "Jharkhand",
            "58",
            "3.4%",
            "too few state one"
          ],
          [
            "Bihar",
            "55",
            "3.6%",
            "too few state one"
          ],
          [
            "Goa",
            "30",
            "0.0%",
            "too few state one"
          ]
        ],
        "note": "A listing counts for a state when it names a city in that state (cities mapped by us). Pay is the top of the stated range."
      },
      "callout": "**Lead:** Treat the NCR as one market: Delhi, Noida and Gurugram together rival any single state."
    },
    {
      "title": "How do state wise internships break down by city?",
      "sub": "Top cities for internships",
      "paras": [
        "State wise internships are really city counts. Bengaluru has 1,964 internships, nearly all of Karnataka's 2,021, and Hyderabad has 684 of Telangana's 701. Gurugram holds 984 of Haryana's 1,112. Bengaluru, Hyderabad and Gurugram each have their own report on our site, so this one keeps the state view: outside those three cities, what is left in their states is small.",
        "Maharashtra is the exception, with two big centres: Mumbai has 1,703 internships and Pune 988. Uttar Pradesh leans on Noida (831 of 1,113), Tamil Nadu on Chennai (500 of 791), Gujarat on Ahmedabad (436 of 620) and Rajasthan on Jaipur (379 of 460). In every one of these states, the count drops fast once you leave the main city.",
        "3,185 internships (18.1%) are marked remote and 4,220 name no city, so neither counts towards any state. Work from home is mentioned in 13.3% of descriptions and hybrid in 3.9%. If your state sits near the bottom of the table, remote internships are your widest door, and they let you build proof without moving."
      ],
      "chart": {
        "id": "ribsi217Cities",
        "kind": "hbar",
        "label": "Where the listings are: top cities (Studojo Jobs Index, 16 Nov to 4 Dec 2026, n=17,575)",
        "labels": [
          "Bengaluru",
          "Mumbai",
          "Delhi",
          "Pune",
          "Gurugram",
          "Noida",
          "Hyderabad",
          "Chennai",
          "Ahmedabad",
          "Jaipur"
        ],
        "values": [
          1964,
          1703,
          1282,
          988,
          984,
          831,
          684,
          500,
          436,
          379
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
            "Bengaluru",
            "1,964",
            "11.2%"
          ],
          [
            "Mumbai",
            "1,703",
            "9.7%"
          ],
          [
            "Delhi",
            "1,282",
            "7.3%"
          ],
          [
            "Pune",
            "988",
            "5.6%"
          ],
          [
            "Gurugram",
            "984",
            "5.6%"
          ],
          [
            "Noida",
            "831",
            "4.7%"
          ],
          [
            "Hyderabad",
            "684",
            "3.9%"
          ],
          [
            "Chennai",
            "500",
            "2.8%"
          ],
          [
            "Ahmedabad",
            "436",
            "2.5%"
          ],
          [
            "Jaipur",
            "379",
            "2.2%"
          ]
        ],
        "note": "A listing can name more than one city. 3,185 listings are marked remote and 4,220 name no city."
      }
    },
    {
      "title": "Which states pay the best internship stipends?",
      "sub": "Stated stipend, top of range, per month",
      "paras": [
        "Gujarat has the highest median stated stipend, ₹16,667 a month, then Karnataka at ₹15,000 and Tamil Nadu at ₹14,000. Maharashtra sits at ₹13,000, Haryana and Telangana at ₹12,500, Uttar Pradesh at ₹12,000 and Delhi at ₹10,417. These medians rest on tiny shares: only 2.3% to 5.5% of each state's internships state a stipend, so treat them as a guide, not a rate card.",
        "Across all 17,575 internships, 402 (2.3%) give a rupee stipend, with a median of ₹14,000 a month at the top of the range. ₹10,000 to 20,000 holds 171 of them (42.5%), ₹20,000 to 40,000 holds 104 (25.9%) and ₹5,000 to 10,000 holds 69. 39 sit under ₹5,000 and 19 at ₹40,000 or more.",
        "Smaller states rarely state one at all. None of Chhattisgarh's 256 internships or Goa's 30 states a stipend, and Kerala and Punjab are at 1.1%. Unpaid is mentioned in 5.6% of descriptions and a certificate in 35.2%. A certificate is not a stipend, so ask for the monthly amount in writing before you start, wherever the internship is."
      ],
      "chart": {
        "id": "ribsi217Stipend",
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
      },
      "callout": "**Lead:** In every state, most internships do not state a stipend. Ask before you accept."
    },
    {
      "title": "What kinds of internships are on offer across India?",
      "sub": "Role groups and terms across all internships",
      "paras": [
        "Across every state, marketing leads. General marketing has 1,901 internships (10.8%), HR 1,552 (8.8%), business development 1,193 (6.8%) and social media 1,017 (5.8%). Digital marketing has 587 and web development 478, while content writer, video editor and graphic designer have about 350 each. Recruiter, operations executive and full stack developer each have just over 300.",
        "The terms matter more than the state. A certificate is mentioned in 35.2% of descriptions, freshers in 21.9% and work from home in 13.3%. A portfolio comes up in 11.3%, incentives in 10.4% and targets in 9.5%. Unpaid appears in 5.6% and GitHub in 3.1%. Communication skills lead the skills list at 53.2%, with social media at 23.3% and Excel at 21.3%.",
        "Two lines are worth finding in any listing. A pre-placement offer (PPO) is mentioned in 433 descriptions (2.8%): those internships can turn into a job. A registration, training or deposit fee is mentioned in 23 (0.1%): never pay to intern, in any state. Women candidates are named in 16.1% of descriptions, so check whether a listing is meant for you before you write."
      ],
      "chart": {
        "id": "ribsi217Terms",
        "kind": "hbar",
        "label": "What the listings say about the job: share that mention each term (15,589 listings with a full description)",
        "labels": [
          "a certificate",
          "freshers",
          "work from home",
          "a portfolio",
          "incentives",
          "targets",
          "unpaid",
          "hybrid",
          "work from office",
          "GitHub"
        ],
        "values": [
          35.2,
          21.9,
          13.3,
          11.3,
          10.4,
          9.5,
          5.6,
          3.9,
          3.2,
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
            "marketing (general)",
            "1,901",
            "10.8%"
          ],
          [
            "HR",
            "1,552",
            "8.8%"
          ],
          [
            "business development",
            "1,193",
            "6.8%"
          ],
          [
            "social media",
            "1,017",
            "5.8%"
          ],
          [
            "digital marketing",
            "587",
            "3.3%"
          ],
          [
            "web-dev",
            "478",
            "2.7%"
          ],
          [
            "content writer",
            "358",
            "2.0%"
          ],
          [
            "video editor",
            "351",
            "2.0%"
          ],
          [
            "graphic designer",
            "347",
            "2.0%"
          ],
          [
            "recruiter and talent acquisition",
            "336",
            "1.9%"
          ],
          [
            "operations executive",
            "319",
            "1.8%"
          ],
          [
            "full stack developer",
            "310",
            "1.8%"
          ]
        ],
        "note": "Role groups are matched on the job title; a title can match more than one group, and many titles (associate, executive, trainee) match none."
      }
    },
    {
      "title": "How do you land an internship in your state?",
      "sub": "Who to email and what to send, wherever you live",
      "paras": [
        "Start local, then go remote. In a state with one big city, email teams in that city and say you can travel or relocate for the internship. In a smaller state, the table shows only a few dozen listings, so write to local startups, agencies and businesses directly, whether or not they have posted. Then add remote internships, which make up 18.1% of all listings.",
        "Email the founder at a small startup, the marketing or growth lead for marketing and social media internships, the HR head for HR internships and the sales or business development manager for sales ones. Attach one small piece of work: three social posts for their brand, a short HR job post, or a list of 20 local prospects with one line each. The email is three lines: your college and city, what you attached, and when you can start.",
        "Follow up once after a few days, then stop. 6.6% of internship descriptions give an email, so use it when it is there. Stu does the slow parts: it finds who is hiring, verifies their work email and writes a personal note that goes from your own inbox once you start a campaign. It does not mass apply, and nothing goes out without you."
      ]
    }
  ],
  "method": [
    "This report counts **17,575 listings** from the Studojo Jobs Index: active listings for India posted between 16 November and 4 December 2026, tagged entry-level or internship, as of our pull on 5 December 2026. Only internships are counted, grouped by the state of the cities they name.",
    "Pay: 402 of 17,575 internships (2.3%) state a stipend. We use the top of each stated range, per year for jobs and per month for internships, and leave out listings that state no pay or pay in another currency.",
    "Skills and terms are counted on the 15,589 listings (88.7%) whose description has at least 200 characters, by keyword match, so one listing can count for several skills (cloud and AI mentions that come from one large employer's standard company description are not counted). The listings come from job boards (LinkedIn, Internshala, Shine, Naukri) and company career pages; the same opening posted in two places can appear twice, and listings that closed before 5 December are not counted.",
    "The sources the index reads change from month to month, so compare shares between editions, not counts. Studojo builds this index for Stu, its AI career agent, to match people to jobs and find who is hiring. The report describes listings, not hires, and 19 days of data is not a trend."
  ],
  "faq": [
    {
      "q": "Which state has the most internships in India?",
      "a": "Maharashtra, with 2,934 internships posted between 16 November and 4 December. Karnataka has 2,021 and Delhi 1,282."
    },
    {
      "q": "Which state pays the highest internship stipend?",
      "a": "Gujarat has the highest median stated stipend, ₹16,667 a month, then Karnataka at ₹15,000. Only 5.5% of Gujarat's internships state one, so treat it as a guide."
    },
    {
      "q": "Are there internships in smaller states like Bihar or Jharkhand?",
      "a": "Yes, but few. Bihar has 55 and Jharkhand 58, and only 3.6% and 3.4% of them state a stipend. Remote internships, 18.1% of all listings, widen your options."
    },
    {
      "q": "How many internships in India are remote?",
      "a": "3,185 internships (18.1%) are marked remote, and 4,220 name no city. Work from home is mentioned in 13.3% of descriptions."
    },
    {
      "q": "What internships are most common across Indian states?",
      "a": "Marketing, HR and business development lead. General marketing has 1,901 internships, HR 1,552 and business development 1,193, and the top single title is a business development (sales) internship with 436 listings."
    },
    {
      "q": "Do internships in India pay a stipend?",
      "a": "Most listings do not say. Only 402 of 17,575 internships (2.3%) state a stipend, with a median of ₹14,000 a month. Unpaid is mentioned in 5.6% of descriptions."
    }
  ],
  "takeaway": {
    "sub": "What to remember about internships by state",
    "items": [
      [
        "Maharashtra leads",
        "2,934 internships, then Karnataka with 2,021 and Delhi with 1,282."
      ],
      [
        "One city per state",
        "Bengaluru, Hyderabad and Gurugram hold most of their states' internships."
      ],
      [
        "Stipends are rarely stated",
        "2.3% give one; the median is ₹14,000 a month."
      ],
      [
        "Remote widens the map",
        "18.1% are remote, whatever state you live in."
      ],
      [
        "Email the team lead",
        "Send one small piece of work and follow up once."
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
    "name": "Studojo Jobs Index, 16 November to 4 December 2026: Internships by State in India 2026",
    "description": "17,575 active entry-level and internship listings for India posted 16 November to 4 December 2026 (internships, by state), with stated pay, locations, skills mentioned and posting days, from the Studojo Jobs Index.",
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
      <StuCta via="report-internships-by-state-india-2026" place="report-end" size="card" title={"Want the founder or team lead to see your work, in any state?"} line={"Tell Stu the role, the city and the stipend you want. Stu finds internships that fit and who is hiring, then writes a personal note that goes from your own inbox once you start a campaign."} />
    </DataReport>
  );
}
