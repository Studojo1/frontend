import { StuCta } from "~/components/site-b2c/StuCta";
import { DataReport, dataReportMeta, type DataReportContent } from "~/components/reports/DataReport";

// SEO-W4 (11 and 12 Dec 2026): a data report from the Studojo Jobs Index (India listings posted 16 November to 4 December 2026).
// The numbers come from the index pull of 5 Dec; the words passed the bulk content gate (no invented numbers, no retired claims).
const R: DataReportContent = {
  "slug": "internships-by-city-india-2026",
  "title": "Internships by City in India 2026: Bengaluru Leads, Remote Is Bigger",
  "short": "Internships by City in India 2026",
  "description": "Internships by city in India: Bengaluru has 1,964 listings, Mumbai 1,703 and Delhi 1,282, while 3,185 are remote. Which cities state a stipend, and how often.",
  "keywords": "internships by city in india, which city has most internships, city wise internships, best city for internships in india",
  "h1": "Internships by City in India:",
  "h1em": "Bengaluru First, Remote Bigger",
  "sub": "Bengaluru has the most internships, 1,964 of the 17,575 listings we track, ahead of Mumbai (1,703) and Delhi (1,282). But 3,185 internships are marked remote, more than any single city. Stipends are rarely stated anywhere: 2.3% overall.",
  "published": "2026-12-13",
  "scope": "India · internships, by city",
  "findings": [
    "Internships by city in India: **Bengaluru leads with 1,964 listings (11.2%)**, then Mumbai with 1,703 (9.7%) and Delhi with 1,282 (7.3%). Pune and Gurugram are nearly tied at 988 and 984.",
    "**Remote is bigger than any city: 3,185 internships (18.1%) are marked remote**, and another 4,220 name no city at all.",
    "**Ahmedabad states a stipend most often among the ten biggest cities, in 6.2% of listings**, with a median top of ₹16,667 a month. Bengaluru's median is ₹15,000, but only 2.2% of its listings state one.",
    "**A few smaller places rank surprisingly high**: Bilaspur shows 137 internships and Alangad 84, and neither has a single stated stipend. Look at who is posting before you treat a town as a hub.",
    "**In any city, the move that works is emailing the team lead directly**, since only 6.6% of descriptions give an address. Stu finds that person in the city you pick, verifies the work email and sends your note from your own inbox once you start a campaign."
  ],
  "stats": [
    {
      "num": "17,575",
      "label": "Internships, by city, 16 Nov to 4 Dec 2026",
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
      "title": "Which city has the most internships?",
      "sub": "Internships by the city they name",
      "paras": [
        "Counted as internships by city in India, Bengaluru has the most: 1,964 of the 17,575 internship listings in the Studojo Jobs Index posted between 16 November and 4 December 2026 (11.2%). Mumbai is second with 1,703 (9.7%) and Delhi third with 1,282 (7.3%). Pune (988) and Gurugram (984) are nearly tied, then come Noida (831), Hyderabad (684) and Chennai (500).",
        "Chennai is fourth across all listings we track, with 8,193, but eighth for internships, so its strength is in full-time entry-level work. Ahmedabad (436), Jaipur (379), Kolkata (337) and Indore (238) complete the top twelve. Then come Kochi (220), Chandigarh (199), Lucknow (131), Coimbatore (123), Nagpur (120) and Ghaziabad (105). A listing can name several cities and counts in each one.",
        "Two places look odd. Bilaspur shows 137 internships and Alangad, a small place near Kochi, shows 84, and neither has a single listing that states a stipend. Counts like these usually mean a few employers posting many listings at once, not a local boom. Before you treat a smaller town as an internship hub, check how many different employers are behind its listings."
      ],
      "chart": {
        "id": "ribci228inter",
        "kind": "hbar",
        "label": "Internships by city, 16 Nov to 4 Dec 2026",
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
          "Jaipur",
          "Kolkata",
          "Indore"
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
          379,
          337,
          238
        ],
        "unit": "listings"
      },
      "table": {
        "head": [
          "City",
          "Internships",
          "Share that state a stipend",
          "Median stated stipend a month"
        ],
        "rows": [
          [
            "Bengaluru",
            "1,964",
            "2.2%",
            "₹15,000"
          ],
          [
            "Mumbai",
            "1,703",
            "2.1%",
            "₹12,500"
          ],
          [
            "Delhi",
            "1,282",
            "3.0%",
            "₹10,417"
          ],
          [
            "Pune",
            "988",
            "3.3%",
            "₹14,583"
          ],
          [
            "Gurugram",
            "984",
            "2.3%",
            "₹12,500"
          ],
          [
            "Noida",
            "831",
            "5.3%",
            "₹11,000"
          ],
          [
            "Hyderabad",
            "684",
            "3.4%",
            "₹12,500"
          ],
          [
            "Chennai",
            "500",
            "3.2%",
            "too few state one"
          ],
          [
            "Ahmedabad",
            "436",
            "6.2%",
            "₹16,667"
          ],
          [
            "Jaipur",
            "379",
            "2.4%",
            "too few state one"
          ],
          [
            "Kolkata",
            "337",
            "1.5%",
            "too few state one"
          ],
          [
            "Indore",
            "238",
            "2.9%",
            "too few state one"
          ],
          [
            "Kochi",
            "220",
            "1.4%",
            "too few state one"
          ],
          [
            "Chandigarh",
            "199",
            "5.5%",
            "too few state one"
          ],
          [
            "Bilaspur",
            "137",
            "0.0%",
            "too few state one"
          ],
          [
            "Lucknow",
            "131",
            "3.8%",
            "too few state one"
          ],
          [
            "Coimbatore",
            "123",
            "3.3%",
            "too few state one"
          ],
          [
            "Nagpur",
            "120",
            "4.2%",
            "too few state one"
          ],
          [
            "Ghaziabad",
            "105",
            "3.8%",
            "too few state one"
          ],
          [
            "Surat",
            "92",
            "14.1%",
            "too few state one"
          ],
          [
            "Bhopal",
            "92",
            "1.1%",
            "too few state one"
          ],
          [
            "Raipur",
            "84",
            "0.0%",
            "too few state one"
          ],
          [
            "Alangad",
            "84",
            "0.0%",
            "too few state one"
          ],
          [
            "Faridabad",
            "75",
            "5.3%",
            "too few state one"
          ],
          [
            "Bhubaneswar",
            "69",
            "5.8%",
            "too few state one"
          ]
        ],
        "note": "A listing can name more than one city. Pay is the top of the stated range."
      }
    },
    {
      "title": "Which city pays interns the most?",
      "sub": "Stated stipends by city, top of the range",
      "paras": [
        "Among cities with enough stated stipends to give a median, Ahmedabad is highest at ₹16,667 a month, then Bengaluru at ₹15,000 and Pune at ₹14,583. Mumbai, Gurugram and Hyderabad sit at ₹12,500, Noida at ₹11,000 and Delhi at ₹10,417. Across India the median is ₹14,000. Every one of these rests on a small number of listings, so read them as hints, not as going rates.",
        "How often a city states pay matters as much as the figure. Surat states a stipend in 14.1% of its internships, Ahmedabad in 6.2%, Bhubaneswar in 5.8%, Chandigarh in 5.5%, and Noida and Faridabad in 5.3% each. Bengaluru (2.2%), Mumbai (2.1%) and Kolkata (1.5%) state it least among the big cities. Bilaspur, Raipur and Alangad state none at all.",
        "Of the 402 internships anywhere in India that do state pay, the biggest band is ₹10,000 to 20,000 a month, with 171 (42.5%). Next is ₹20,000 to 40,000 with 104, then ₹5,000 to 10,000 with 69. 39 are under ₹5,000 and 19 reach ₹40,000 or more. Moving to a new city for a stipend you have not seen in writing is a gamble you do not need to take."
      ],
      "chart": {
        "id": "ribci228Stipend",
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
      "callout": "**Lead:** Get the stipend in writing before you sign a rental agreement in a new city."
    },
    {
      "title": "Can you skip the city and intern remotely?",
      "sub": "Remote, hybrid and the other terms",
      "paras": [
        "Often, yes. 3,185 internships (18.1%) are marked remote, more than Bengaluru's 1,964, and work from home is mentioned in 13.3% of the 15,589 full descriptions. Hybrid comes up in 3.9% and work from office in 3.2%. Another 4,220 listings name no city at all. If you cannot move, remote is the biggest single place on this list, and it is open to you wherever you live.",
        "The terms chart shows what else descriptions mention. A certificate leads at 35.2%, freshers at 21.9% and a portfolio at 11.3%. Incentives (10.4%) and targets (9.5%) point to sales work. Unpaid appears in 5.6% and GitHub in 3.1%. A registration, training or deposit fee is named in 23 listings: never pay to start an internship, in any city or online.",
        "Remote cuts both ways. It removes rent and travel, but it also removes the easy chance to meet the team and learn by watching. If you take a remote internship, ask for one weekly call with the person you report to, and keep a short log of what you shipped each week. That log becomes the proof you send for the next role."
      ],
      "chart": {
        "id": "ribci228Terms",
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
      }
    },
    {
      "title": "City wise internships: which fields lead, and when do they go up?",
      "sub": "Fields by title, posting days and where listings were found",
      "paras": [
        "Across all cities, marketing (general) is the largest internship field with 1,901 listings (10.8%), then HR with 1,552 (8.8%), business development with 1,193 (6.8%) and social media with 1,017 (5.8%). Digital marketing has 587, web development 478, content writing 358, video editing 351, graphic design 347, recruiting 336, operations 319 and full stack development 310.",
        "This report does not split fields by city, so read the table as the national menu. If your field is small nationally, a few hundred listings, then in any one city it may come down to a handful. That is when writing to teams directly matters more than waiting for a post, because the team you want may simply not have listed anything this month.",
        "Internships go up mostly midweek. Thursday had 3,493 (19.9%), Friday 3,410 (19.4%) and Wednesday 3,276 (18.6%). Tuesday had 2,842 and Monday 2,525, while Saturday (1,240) and Sunday (789) were quiet. LinkedIn carried 6,061 of these listings (34.5%), Internshala 4,446 (25.3%), company career sites and ATS pages 4,377 (24.9%), Shine 1,360 and Naukri 1,331."
      ],
      "chart": {
        "id": "ribci228Days",
        "kind": "bar",
        "label": "Day of the week the listings were posted (Studojo Jobs Index, 16 Nov to 4 Dec 2026, n=17,575)",
        "labels": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday"
        ],
        "values": [
          2525,
          2842,
          3276,
          3493,
          3410,
          1240,
          789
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
      "title": "How do you get an internship in a city you do not live in?",
      "sub": "Who to email, and how to handle the move",
      "paras": [
        "Write to the person who leads the team in that city: the marketing head or agency founder for marketing and social media, the HR manager for HR, the sales or growth head for business development, the engineering lead for tech, the studio head for design. Only 6.6% of descriptions give an email address, so finding the right name is part of the job.",
        "In the first line, say where you live now and when you could join in person, or that you can start remotely. Then add one piece of work made for them: two posts for their brand, a one-page plan for their next campus hiring drive, or a small fix to something on their website. Three lines in all: who you are, what you made, and one question about a start date and the stipend.",
        "Follow up once if four or five days pass without an answer, then try the next team in that city. Do not move cities until the offer, the stipend and the start date are in writing. Stu does the slow parts: it finds who is hiring in the city you pick, verifies their work email, writes a personal note from your real work and sends it from your own inbox once you start a campaign."
      ]
    }
  ],
  "method": [
    "This report counts **17,575 listings** from the Studojo Jobs Index: active listings for India posted between 16 November and 4 December 2026, tagged entry-level or internship, as of our pull on 5 December 2026. Only internships are counted, grouped by the cities they name.",
    "Pay: 402 of 17,575 internships (2.3%) state a stipend. We use the top of each stated range, per year for jobs and per month for internships, and leave out listings that state no pay or pay in another currency.",
    "Skills and terms are counted on the 15,589 listings (88.7%) whose description has at least 200 characters, by keyword match, so one listing can count for several skills (cloud and AI mentions that come from one large employer's standard company description are not counted). The listings come from job boards (LinkedIn, Internshala, Shine, Naukri) and company career pages; the same opening posted in two places can appear twice, and listings that closed before 5 December are not counted.",
    "The sources the index reads change from month to month, so compare shares between editions, not counts. Studojo builds this index for Stu, its AI career agent, to match people to jobs and find who is hiring. The report describes listings, not hires, and 19 days of data is not a trend."
  ],
  "faq": [
    {
      "q": "Which city has the most internships in India?",
      "a": "Bengaluru, with 1,964 internships posted between 16 November and 4 December 2026. Mumbai has 1,703 and Delhi 1,282. 3,185 internships are marked remote, more than any city."
    },
    {
      "q": "What is the best city for internships in India?",
      "a": "The one where your field is busy and pay is written down. Bengaluru and Mumbai have the most listings, while Ahmedabad and Noida state a stipend more often, in 6.2% and 5.3% of listings. If you cannot move, remote internships outnumber every city."
    },
    {
      "q": "Which city pays interns the highest stipend?",
      "a": "Ahmedabad has the highest median among cities with enough data, ₹16,667 a month, then Bengaluru at ₹15,000 and Pune at ₹14,583. These medians rest on a small number of listings, since no city in the top ten states a stipend in more than 6.2% of its internships."
    },
    {
      "q": "How are city wise internships counted?",
      "a": "An internship counts for a city when the listing names it, and a listing that names several cities counts in each. 4,220 internships name no city and 3,185 are marked remote."
    },
    {
      "q": "Are there internships in smaller cities?",
      "a": "Yes, though fewer. Indore has 238, Kochi 220, Chandigarh 199, Lucknow 131, Coimbatore 123 and Nagpur 120. Surat states a stipend in 14.1% of its 92 internships, the highest share in the table."
    },
    {
      "q": "Should I move to Bengaluru for an internship?",
      "a": "Only with the offer and the stipend in writing. Bengaluru has the most internships (1,964) and a ₹15,000 median stated stipend, but just 2.2% of its listings state one. A remote internship or one in your own city may teach you just as much."
    }
  ],
  "takeaway": {
    "sub": "The city picture for interns",
    "items": [
      [
        "Bengaluru leads",
        "1,964 internships, then Mumbai (1,703) and Delhi (1,282)."
      ],
      [
        "Remote is bigger",
        "3,185 internships are marked remote."
      ],
      [
        "Stipends are rarely stated",
        "2.3% overall, and Ahmedabad states most often among the top ten at 6.2%."
      ],
      [
        "Odd counts need a check",
        "Bilaspur and Alangad rank high with no stated stipends."
      ],
      [
        "Write before you move",
        "Email the team lead, follow up once, get the terms in writing."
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
    "name": "Studojo Jobs Index, 16 November to 4 December 2026: Internships by City in India 2026",
    "description": "17,575 active entry-level and internship listings for India posted 16 November to 4 December 2026 (internships, by city), with stated pay, locations, skills mentioned and posting days, from the Studojo Jobs Index.",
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
      <StuCta via="report-internships-by-city-india-2026" place="report-end" size="card" title={"Which city should your internship be in, and who is hiring there?"} line={"Tell Stu the field, the city or remote, and the stipend you want. Stu finds internships that fit and the person hiring, verifies their work email and drafts a short note. Nothing is sent until you start a campaign."} />
    </DataReport>
  );
}
