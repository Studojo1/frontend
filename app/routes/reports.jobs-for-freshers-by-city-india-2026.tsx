import { StuCta } from "~/components/site-b2c/StuCta";
import { DataReport, dataReportMeta, type DataReportContent } from "~/components/reports/DataReport";

// SEO-W4 (11 and 12 Dec 2026): a data report from the Studojo Jobs Index (India listings posted 16 November to 4 December 2026).
// The numbers come from the index pull of 5 Dec; the words passed the bulk content gate (no invented numbers, no retired claims).
const R: DataReportContent = {
  "slug": "jobs-for-freshers-by-city-india-2026",
  "title": "Jobs for Freshers by City 2026: Bengaluru and Mumbai Lead India",
  "short": "Jobs for Freshers by City 2026",
  "description": "Jobs for freshers by city: Bengaluru has 12,423 listings and Mumbai 12,139, then Chennai and Delhi. Median stated pay by city runs ₹3 to 4 lakh a year.",
  "keywords": "jobs for freshers by city, which city has most jobs for freshers, best city for freshers jobs in india, city wise jobs for freshers",
  "h1": "Jobs for Freshers by City in India:",
  "h1em": "Which City, What Pay",
  "sub": "Bengaluru has the most jobs for freshers, with 12,423 entry-level listings, just ahead of Mumbai with 12,139. Chennai, Delhi and Hyderabad follow. Median stated pay is ₹4 lakh a year in Bengaluru, Hyderabad and Gurugram, against ₹3.6 lakh across India.",
  "published": "2026-12-14",
  "scope": "India · entry-level jobs, by city",
  "findings": [
    "Jobs for freshers by city: **Bengaluru leads with 12,423 entry-level listings (11.7%)**, a whisker ahead of Mumbai's 12,139 (11.5%), among 105,735 jobs posted between 16 November and 4 December 2026.",
    "**Chennai (7,693), Delhi (7,420), Hyderabad (6,867) and Pune (6,495)** make up the next tier, then Noida, Gurugram, Kolkata and Ahmedabad, each with between about 4,400 and 5,400.",
    "**Median stated pay is ₹4 lakh a year in Bengaluru, Hyderabad, Gurugram, Kochi, Indore and Patna**, against ₹3.5 lakh in Mumbai and ₹3 lakh in Lucknow, Bhopal and Ghaziabad. Across India it is ₹3.6 lakh.",
    "**How often pay is stated varies by city**: 46.3% of listings in Ghaziabad and 43.2% in Patna state it, against 21.1% in Kochi and 28.6% in Bengaluru.",
    "**In any city, the move that works is emailing the person who runs the team**, the branch manager or team lead. Only 7.4% of descriptions give an email, so Stu finds who hires, verifies the work email and sends your note from your own inbox once you start a campaign."
  ],
  "stats": [
    {
      "num": "105,735",
      "label": "Entry-level jobs, by city, 16 Nov to 4 Dec 2026",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "₹3.6 lakh",
      "label": "Median stated pay a year, from the 32,274 jobs that state it (30.5%)",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "13.7%",
      "label": "Of listings with a full description ask for Excel",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    }
  ],
  "sections": [
    {
      "title": "Which city has the most jobs for freshers?",
      "sub": "Entry-level jobs by the city they name",
      "paras": [
        "Looking at jobs for freshers by city, Bengaluru comes first, with 12,423 of the 105,735 entry-level jobs in the Studojo Jobs Index posted between 16 November and 4 December 2026 (11.7%). Mumbai is a close second with 12,139 (11.5%). Chennai has 7,693, Delhi 7,420, Hyderabad 6,867 and Pune 6,495. A listing can name more than one city, and then it counts in each.",
        "The next group is two cities next to Delhi and two big eastern and western markets: Noida has 5,354, Gurugram 5,165, Kolkata 4,659 and Ahmedabad 4,381. Then the gap widens. Jaipur has 2,568 and Chandigarh 2,222, and after that Kochi, Coimbatore, Indore, Surat, Lucknow and Faridabad each sit between about 1,450 and 1,900 listings.",
        "Smaller cities are not empty. Nagpur has 1,099, Bhubaneswar 924, Vadodara 818, Bhopal 591, Ghaziabad 514, Patna 482 and Nashik 425. 3,112 listings (2.9%) are marked remote and 4,971 name no city. Keep in mind that a bigger count means more listings, not better odds for you: a listing is a posting, not a hire."
      ],
      "chart": {
        "id": "rjffbci27jobs_",
        "kind": "hbar",
        "label": "Entry-level jobs by city, 16 Nov to 4 Dec 2026",
        "labels": [
          "Bengaluru",
          "Mumbai",
          "Chennai",
          "Delhi",
          "Hyderabad",
          "Pune",
          "Noida",
          "Gurugram",
          "Kolkata",
          "Ahmedabad",
          "Jaipur",
          "Chandigarh"
        ],
        "values": [
          12423,
          12139,
          7693,
          7420,
          6867,
          6495,
          5354,
          5165,
          4659,
          4381,
          2568,
          2222
        ],
        "unit": "listings"
      },
      "table": {
        "head": [
          "City",
          "Entry-level jobs",
          "Share that state pay",
          "Median stated pay a year"
        ],
        "rows": [
          [
            "Bengaluru",
            "12,423",
            "28.6%",
            "4 lakh"
          ],
          [
            "Mumbai",
            "12,139",
            "31.1%",
            "3.5 lakh"
          ],
          [
            "Chennai",
            "7,693",
            "35.2%",
            "3.8 lakh"
          ],
          [
            "Delhi",
            "7,420",
            "35.6%",
            "3.6 lakh"
          ],
          [
            "Hyderabad",
            "6,867",
            "31.6%",
            "4 lakh"
          ],
          [
            "Pune",
            "6,495",
            "33.1%",
            "3.8 lakh"
          ],
          [
            "Noida",
            "5,354",
            "33.5%",
            "3.8 lakh"
          ],
          [
            "Gurugram",
            "5,165",
            "31.4%",
            "4 lakh"
          ],
          [
            "Kolkata",
            "4,659",
            "28.2%",
            "3.6 lakh"
          ],
          [
            "Ahmedabad",
            "4,381",
            "33.0%",
            "3.6 lakh"
          ],
          [
            "Jaipur",
            "2,568",
            "35.6%",
            "3.8 lakh"
          ],
          [
            "Chandigarh",
            "2,222",
            "41.2%",
            "3.8 lakh"
          ],
          [
            "Kochi",
            "1,865",
            "21.1%",
            "4 lakh"
          ],
          [
            "Coimbatore",
            "1,785",
            "35.2%",
            "3.5 lakh"
          ],
          [
            "Indore",
            "1,757",
            "38.1%",
            "4 lakh"
          ],
          [
            "Surat",
            "1,743",
            "42.1%",
            "3.8 lakh"
          ],
          [
            "Lucknow",
            "1,478",
            "30.6%",
            "3 lakh"
          ],
          [
            "Faridabad",
            "1,470",
            "21.2%",
            "3.8 lakh"
          ],
          [
            "Nagpur",
            "1,099",
            "29.7%",
            "3.5 lakh"
          ],
          [
            "Bhubaneswar",
            "924",
            "35.5%",
            "3.8 lakh"
          ],
          [
            "Vadodara",
            "818",
            "29.2%",
            "3.4 lakh"
          ],
          [
            "Bhopal",
            "591",
            "26.6%",
            "3 lakh"
          ],
          [
            "Ghaziabad",
            "514",
            "46.3%",
            "3 lakh"
          ],
          [
            "Patna",
            "482",
            "43.2%",
            "4 lakh"
          ],
          [
            "Nashik",
            "425",
            "32.9%",
            "3.5 lakh"
          ]
        ],
        "note": "A listing can name more than one city. Pay is the top of the stated range."
      }
    },
    {
      "title": "Which city pays freshers the most?",
      "sub": "Median stated pay a year, top of the range",
      "paras": [
        "Bengaluru, Hyderabad and Gurugram lead the big cities on stated pay, each with a median of ₹4 lakh a year, and Kochi, Indore and Patna also sit at ₹4 lakh. Chennai, Pune, Noida, Jaipur, Chandigarh, Surat, Faridabad and Bhubaneswar are at ₹3.8 lakh. Delhi, Kolkata and Ahmedabad are at ₹3.6 lakh, and Mumbai, Coimbatore, Nagpur and Nashik at ₹3.5 lakh. Lucknow, Bhopal and Ghaziabad are lowest at ₹3 lakh.",
        "These medians sit close together. Across India the median is ₹3.6 lakh, and the middle half of stated pay runs from ₹2.8 lakh to ₹5 lakh, a far wider spread than the gap between any two big cities. Pay here is the top of the stated range, so it is the most a listing offers, not what most people start on. So pick the city for the work you want, then ask the pay.",
        "The pay chart shows the 32,274 jobs that state pay. 14,763 (45.7%) top out between ₹3 and 5 lakh, 6,727 (20.8%) between ₹5 and 8 lakh and 6,177 (19.1%) between ₹2 and 3 lakh. 2,656 (8.2%) are under ₹2 lakh. Only 1,285 reach ₹8 to 12 lakh, and 337 and 329 go higher. Just 30.5% of fresher jobs state pay at all.",
        "Cities also differ in how often they write pay down. In Ghaziabad 46.3% of listings do, in Patna 43.2%, Surat 42.1% and Chandigarh 41.2%. In Kochi it is 21.1%, in Faridabad 21.2% and in Bengaluru 28.6%. Where pay is rarely stated, the city's median rests on fewer listings, and you will need to ask for the figure yourself."
      ],
      "chart": {
        "id": "rjffbci27Pay",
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
      "callout": "**Lead:** Among the ten biggest cities, median stated pay runs only from ₹3.5 lakh to ₹4 lakh. Choose the role first, then the city."
    },
    {
      "title": "City wise jobs for freshers: what kinds of jobs are they?",
      "sub": "Role groups and terms across all cities",
      "paras": [
        "Customer service is the largest role group across India's fresher listings, with 9,896 (9.4%). Relationship manager follows with 6,483 (6.1%), then HR with 5,233, business development with 4,655, field sales with 4,545 and insurance with 4,269. Telecaller (3,486), hotel and hospitality (3,258), recruiting (2,620), international voice process (2,097), process associate (1,961) and accountant (1,877) complete the top twelve.",
        "That mix sits inside the city counts too, though this report does not split role groups by city. Nationally, support, sales and service roles make up a large part of the total. If you want tech, design or analytics work, a city's headline count can overstate your pool by a wide margin. Look at the report for your own role, and the cities it names, rather than the city total.",
        "The terms chart shows what the 86,050 full descriptions mention. Freshers are named in 27.9% and targets in 22.5%. Incentives come up in 11.4%, night, rotational, US or UK shifts in 10.2% and work from office in 9.9%. PF, ESI or health insurance appears in 8.2%, immediate joining in 6.3%, a walk-in in 3.5% and a two-wheeler or driving licence in 2.7%."
      ],
      "chart": {
        "id": "rjffbci27Terms",
        "kind": "hbar",
        "label": "What the listings say about the job: share that mention each term (86,050 listings with a full description)",
        "labels": [
          "freshers",
          "targets",
          "incentives",
          "night, rotational, US or UK shifts",
          "work from office",
          "PF, ESI or health insurance",
          "a portfolio",
          "immediate joining",
          "a walk-in",
          "a two-wheeler or driving licence"
        ],
        "values": [
          27.9,
          22.5,
          11.4,
          10.2,
          9.9,
          8.2,
          6.5,
          6.3,
          3.5,
          2.7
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
            "9,896",
            "9.4%"
          ],
          [
            "relationship manager",
            "6,483",
            "6.1%"
          ],
          [
            "HR",
            "5,233",
            "4.9%"
          ],
          [
            "business development",
            "4,655",
            "4.4%"
          ],
          [
            "field sales",
            "4,545",
            "4.3%"
          ],
          [
            "insurance",
            "4,269",
            "4.0%"
          ],
          [
            "telecaller",
            "3,486",
            "3.3%"
          ],
          [
            "hotel and hospitality",
            "3,258",
            "3.1%"
          ],
          [
            "recruiter and talent acquisition",
            "2,620",
            "2.5%"
          ],
          [
            "international voice process",
            "2,097",
            "2.0%"
          ],
          [
            "process associate",
            "1,961",
            "1.9%"
          ],
          [
            "accountant",
            "1,877",
            "1.8%"
          ]
        ],
        "note": "Role groups are matched on the job title; a title can match more than one group, and many titles (associate, executive, trainee) match none."
      }
    },
    {
      "title": "Best city for freshers jobs in India: do skills and language decide it?",
      "sub": "What listings ask for, and the languages they name",
      "paras": [
        "Communication skills are named in 59.0% of the full descriptions. English follows at 23.2%, Excel at 13.7%, calling or telecalling at 11.3%, CRM tools at 9.9% and negotiation at 8.8%. Hindi appears in 7.6%, social media in 5.3%, cloud platforms in 3.1% and Python in 2.3%. Most of this travels with you: Excel and clear English help in any city on the list.",
        "Local languages show up less often, but they matter for roles that meet customers. Tamil is named in 2.8% of descriptions, Kannada in 1.6%, Telugu and Marathi in 1.3% each, Malayalam in 0.9%, and Bengali and Gujarati in 0.7% each. If you speak the language of the city you are applying in, put it in your first line. If you do not, roles that ask for English and Hindi are the safer bet.",
        "So the best city for you is less about the biggest count and more about fit: the city where your role is common, your language helps and the stated pay covers living there. A fresher in Indore, where the median is ₹4 lakh and 38.1% of listings state pay, may be better placed than one chasing volume in a bigger city with less written down."
      ],
      "chart": {
        "id": "rjffbci27Skills",
        "kind": "hbar",
        "label": "Share of listings that mention each skill (86,050 listings with a full description)",
        "labels": [
          "communication skills",
          "English",
          "Excel",
          "calling or telecalling",
          "CRM tools (Salesforce, HubSpot or similar)",
          "negotiation",
          "Hindi",
          "social media",
          "cloud (AWS, Azure, GCP)",
          "Python"
        ],
        "values": [
          59.0,
          23.2,
          13.7,
          11.3,
          9.9,
          8.8,
          7.6,
          5.3,
          3.1,
          2.3
        ],
        "unit": "%"
      }
    },
    {
      "title": "How do you get a fresher job in a city you are moving to?",
      "sub": "Who to write to, and what to send",
      "paras": [
        "Write to the person who runs the team in that city, not to a careers inbox. For sales, banking and insurance, that is the branch or area manager. For customer service and voice process, the operations manager or team lead. For HR and recruiting, the HR manager. For tech, the engineering lead. Only 7.4% of descriptions give an email address, so finding the right person is part of the work.",
        "Send one small piece of proof made for that team: a one-page plan for winning customers in one locality of the city, a short call script for their product, a cleaned spreadsheet, or a small working project. Say in the first line which city you are in now and when you can move. The email has three lines: who you are, what you made, and one question about a start date.",
        "Follow up once after four or five days. An average opening draws about 242 applications (The Interview Guys, April 2026, citing Business Insider data), so a short, specific note to the person who decides is how you stand apart from the pile. Stu does the slow parts: it finds who is hiring, verifies their work email, writes the note from your real work and sends it from your own inbox once you start a campaign."
      ]
    }
  ],
  "method": [
    "This report counts **105,735 listings** from the Studojo Jobs Index: active listings for India posted between 16 November and 4 December 2026, tagged entry-level or internship, as of our pull on 5 December 2026. Only entry-level jobs are counted, grouped by the cities they name.",
    "Pay: 32,274 of 105,735 entry-level listings (30.5%) state a salary in rupees. We use the top of each stated range, per year for jobs and per month for internships, and leave out listings that state no pay or pay in another currency.",
    "Skills and terms are counted on the 86,050 listings (81.4%) whose description has at least 200 characters, by keyword match, so one listing can count for several skills (cloud and AI mentions that come from one large employer's standard company description are not counted). The listings come from job boards (Naukri, LinkedIn, Shine, Internshala) and company career pages; the same opening posted in two places can appear twice, and listings that closed before 5 December are not counted.",
    "The sources the index reads change from month to month, so compare shares between editions, not counts. Studojo builds this index for Stu, its AI career agent, to match people to jobs and find who is hiring. The report describes listings, not hires, and 19 days of data is not a trend."
  ],
  "faq": [
    {
      "q": "Which city has the most jobs for freshers?",
      "a": "Bengaluru, with 12,423 entry-level listings posted between 16 November and 4 December 2026, just ahead of Mumbai with 12,139. Chennai (7,693), Delhi (7,420) and Hyderabad (6,867) follow."
    },
    {
      "q": "What is the best city for freshers jobs in India?",
      "a": "It depends on your role. Bengaluru and Mumbai have the most listings, while Bengaluru, Hyderabad and Gurugram have the highest median stated pay among big cities at ₹4 lakh a year. Pick the city where your role is common and pay is written down."
    },
    {
      "q": "Which city pays freshers the most?",
      "a": "Among the biggest cities, Bengaluru, Hyderabad and Gurugram each have a median stated pay of ₹4 lakh a year, as do Kochi, Indore and Patna. Mumbai's median is ₹3.5 lakh. Across India it is ₹3.6 lakh."
    },
    {
      "q": "How are city wise jobs for freshers counted?",
      "a": "A listing counts for a city when it names that city, and a listing that names several cities counts in each. 3,112 listings are marked remote and 4,971 name no city. Listings are postings, not hires."
    },
    {
      "q": "Are there jobs for freshers in smaller cities?",
      "a": "Yes. Jaipur has 2,568 listings, Chandigarh 2,222, Indore 1,757 and Surat 1,743, and Surat states pay in 42.1% of them. Patna has 482 and Nashik 425."
    },
    {
      "q": "Should a fresher move to Bengaluru or Mumbai for a first job?",
      "a": "Only if your role is concentrated there. The two cities hold the most listings, but their median stated pay is close: ₹4 lakh in Bengaluru and ₹3.5 lakh in Mumbai. Compare the role, the stated pay and your living costs first."
    }
  ],
  "takeaway": {
    "sub": "The city picture for freshers",
    "items": [
      [
        "Bengaluru and Mumbai lead",
        "12,423 and 12,139 listings."
      ],
      [
        "Pay medians are close",
        "₹3 lakh to ₹4 lakh a year across the cities in the table."
      ],
      [
        "Pay is often unstated",
        "30.5% of fresher jobs state pay, and only 21.1% in Kochi."
      ],
      [
        "Smaller cities count",
        "Indore and Surat show 1,757 and 1,743 listings."
      ],
      [
        "Write to the local manager",
        "One sample, three lines, one follow-up."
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
    "name": "Studojo Jobs Index, 16 November to 4 December 2026: Jobs for Freshers by City 2026",
    "description": "105,735 active entry-level and internship listings for India posted 16 November to 4 December 2026 (entry-level jobs, by city), with stated pay, locations, skills mentioned and posting days, from the Studojo Jobs Index.",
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
      <StuCta via="report-jobs-for-freshers-by-city-india-2026" place="report-end" size="card" title={"Moving cities for your first job? Who should you write to?"} line={"Tell Stu the role, the city you are aiming for and the pay you need. Stu finds jobs that fit and the person hiring, verifies their work email and writes a short note from your real work, sent only once you start a campaign."} />
    </DataReport>
  );
}
