import { StuCta } from "~/components/site-b2c/StuCta";
import { DataReport, dataReportMeta, type DataReportContent } from "~/components/reports/DataReport";

// SEO-W2 (9 Dec 2026): a data report from the Studojo Jobs Index (India listings posted 16 November to 4 December 2026).
// The numbers come from the index pull of 5 Dec; the words passed the bulk content gate (no invented numbers, no retired claims).
const R: DataReportContent = {
  "slug": "gst-jobs-for-freshers-india-2026",
  "title": "GST Jobs for Freshers in India 2026: Titles, Pay and Skills Asked",
  "short": "GST Jobs for Freshers in India 2026",
  "description": "GST jobs for freshers in India: 1,777 listings mention GST, 42.9% are accountant roles, 51.6% also mention Tally and 36.1% of jobs state pay.",
  "keywords": "gst jobs for freshers, gst executive jobs, jobs that need gst knowledge, gst accountant jobs for freshers",
  "h1": "GST Jobs for Freshers in India:",
  "h1em": "What 1,777 Listings Ask",
  "sub": "1,777 entry-level and internship listings in the Studojo Jobs Index mention GST. Accountant roles are 42.9% of them, and Excel (56.8%) and Tally (51.6%) come with it. 36.1% of the jobs state pay, with a median top of ₹3 lakh a year.",
  "published": "2026-12-09",
  "scope": "India · GST",
  "findings": [
    "**GST jobs for freshers are mostly accounts jobs:** of 1,777 listings that mention GST, 763 (42.9%) are accountant roles, 202 (11.4%) tax and GST roles and 144 (8.1%) audit.",
    "**Excel and Tally come as a set:** 56.8% of these listings mention Excel and 51.6% mention Tally. SAP appears in only 7.0%.",
    "**BCom is the degree named most:** 29.3% mention BCom and 15.6% MCom, while 22.2% mention freshers.",
    "**Pay is modest where stated:** 568 of 1,572 jobs (36.1%) state pay, the median top is ₹3 lakh a year, and 33.3% top out at ₹2 to 3 lakh.",
    "**The move that works** is to email the accounts manager or the partner of the firm with one small GST working you did yourself. Stu can find that person and write the email."
  ],
  "stats": [
    {
      "num": "1,777",
      "label": "Listings that mention GST, 16 Nov to 4 Dec 2026",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "₹3 lakh",
      "label": "Median stated pay a year, from the 568 jobs that state it (36.1%)",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "100.0%",
      "label": "Of listings with a full description ask for GST",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    }
  ],
  "sections": [
    {
      "title": "What kind of work are GST jobs for freshers?",
      "sub": "Role groups among the 1,777 listings that mention GST.",
      "paras": [
        "GST jobs for freshers are, in this data, mainly junior accounts roles where GST is part of the monthly routine. We counted every entry-level or internship listing in the Studojo Jobs Index, posted between 16 November and 4 December 2026, whose description mentions GST. That gave 1,777 listings: 1,572 jobs and 205 internships. A mention is not a requirement. Some listings want hands-on return filing, others only want you to know what an invoice with GST looks like.",
        "Accountant is the dominant role group with 763 listings (42.9%). Tax and GST roles, where the tax work is the whole job, come next with 202 (11.4%), then audit with 144 (8.1%) and finance with 58. So for most of these jobs GST is one duty among several: entries, billing, bank reconciliation, then the return.",
        "The rest is a long tail that tells you who touches tax outside the accounts desk: admin executive (43 listings), business development (36), supply chain and logistics (29) and legal (25). In those roles GST shows up on bills, e-way documents and contracts, not as a filing job. Knowing the basics still helps you there."
      ],
      "table": {
        "head": [
          "Role group",
          "Listings",
          "Share"
        ],
        "rows": [
          [
            "accountant",
            "763",
            "42.9%"
          ],
          [
            "tax and GST",
            "202",
            "11.4%"
          ],
          [
            "audit",
            "144",
            "8.1%"
          ],
          [
            "finance",
            "58",
            "3.3%"
          ],
          [
            "admin executive",
            "43",
            "2.4%"
          ],
          [
            "business development",
            "36",
            "2.0%"
          ],
          [
            "supply chain and logistics",
            "29",
            "1.6%"
          ],
          [
            "legal",
            "25",
            "1.4%"
          ],
          [
            "HR",
            "22",
            "1.2%"
          ],
          [
            "operations executive",
            "18",
            "1.0%"
          ],
          [
            "retail sales",
            "17",
            "1.0%"
          ],
          [
            "field sales",
            "15",
            "0.8%"
          ]
        ],
        "note": "Role groups are matched on the job title; a title can match more than one group, and many titles (associate, executive, trainee) match none."
      }
    },
    {
      "title": "GST executive jobs and accountant titles: who posts them, and where?",
      "sub": "The ten most common titles and the top cities.",
      "paras": [
        "Search by accounts titles. Plain Accountant is the most common, with 164 listings (9.2%), then Junior Accountant (50), Account Assistant (42), Account Executive (39), Accounts Executive (37) and Chartered Accountant (33). Billing Executive has 18. GST executive jobs exist as a title, but they do not make the top ten: the tax work sits inside accountant roles.",
        "This is small-employer hiring. 1,470 different employers posted the 1,777 listings, and the ten largest account for just 7.2%, against 10.5% across the index. Most employers here posted one listing. That matters for how you apply: one accounts seat at one firm, with a named person deciding. A short, specific note reaches that person faster than a portal queue.",
        "Mumbai leads with 319 listings (18.0%), then Delhi with 225 (12.7%), Bengaluru with 159 (8.9%), Pune with 111 and Chennai with 98. Ahmedabad has 95. Remote is close to absent at 38 listings (2.1%), and 10.3% of descriptions say work from office outright. Books, bills and vouchers still live at the office, and so will you."
      ],
      "chart": {
        "id": "rgjffi213Cities",
        "kind": "hbar",
        "label": "Where the listings are: top cities (Studojo Jobs Index, 16 Nov to 4 Dec 2026, n=1,777)",
        "labels": [
          "Mumbai",
          "Delhi",
          "Bengaluru",
          "Pune",
          "Chennai",
          "Ahmedabad",
          "Gurugram",
          "Noida",
          "Hyderabad",
          "Kolkata"
        ],
        "values": [
          319,
          225,
          159,
          111,
          98,
          95,
          93,
          79,
          76,
          64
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
            "Accountant",
            "164"
          ],
          [
            "Junior Accountant",
            "50"
          ],
          [
            "Account Assistant",
            "42"
          ],
          [
            "Account Executive",
            "39"
          ],
          [
            "Accounts Executive",
            "37"
          ],
          [
            "Chartered Accountant",
            "33"
          ],
          [
            "Accountant/ Accounts Executive",
            "27"
          ],
          [
            "Billing Executive",
            "18"
          ],
          [
            "Jr. Accountant",
            "18"
          ],
          [
            "Accounts Assistant",
            "17"
          ]
        ],
        "note": "Titles exactly as employers wrote them. 1,470 different employers posted these listings, and 0.0% of listings do not name the employer."
      }
    },
    {
      "title": "What do GST accountant jobs for freshers pay?",
      "sub": "Top of the stated range, on the 568 jobs that state pay.",
      "paras": [
        "Of the 1,572 jobs, 568 (36.1%) state pay in rupees. The median top of range is ₹3 lakh a year, below the ₹3.6 lakh median across the index, and half sit between ₹2.4 lakh and ₹3.8 lakh. That is the top of the stated range, so the starting offer is often lower.",
        "The chart leans to the low bands. 231 jobs (40.7%) top out at ₹3 to 5 lakh, 189 (33.3%) at ₹2 to 3 lakh and 67 (11.8%) under ₹2 lakh. Only 49 (8.6%) reach ₹5 to 8 lakh, and the 33 Chartered Accountant listings likely explain some of the higher figures.",
        "How often pay is printed depends on the city. In Chennai 59.8% of the entry-level jobs state pay, in Pune 45.8% and in Kolkata 44.6%. In Mumbai, the biggest city for these listings, it is 30.2%, and in Gurugram 29.4%. For internships we have almost nothing: 6 of 205 state a stipend, far too few to describe."
      ],
      "chart": {
        "id": "rgjffi213Pay",
        "kind": "bar",
        "label": "Stated salary, top of range, per year (568 jobs that state pay in rupees)",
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
          67,
          189,
          231,
          49,
          23,
          8,
          1
        ],
        "unit": "listings"
      },
      "table": {
        "head": [
          "City",
          "Entry-level jobs",
          "Share that state pay"
        ],
        "rows": [
          [
            "Mumbai",
            "291",
            "30.2%"
          ],
          [
            "Delhi",
            "192",
            "39.1%"
          ],
          [
            "Bengaluru",
            "141",
            "35.5%"
          ],
          [
            "Pune",
            "96",
            "45.8%"
          ],
          [
            "Chennai",
            "92",
            "59.8%"
          ],
          [
            "Ahmedabad",
            "91",
            "36.3%"
          ],
          [
            "Gurugram",
            "85",
            "29.4%"
          ],
          [
            "Noida",
            "67",
            "37.3%"
          ],
          [
            "Hyderabad",
            "67",
            "31.3%"
          ],
          [
            "Kolkata",
            "56",
            "44.6%"
          ]
        ]
      },
      "callout": "**Lead:** the median top of stated pay on jobs that mention GST is ₹3 lakh a year, on the 36.1% that state it."
    },
    {
      "title": "Which skills do jobs that need GST knowledge ask for?",
      "sub": "Skills mentioned in the same descriptions.",
      "paras": [
        "Excel and Tally, together. Excel is mentioned in 56.8% of these listings and Tally in 51.6%. Communication skills appear in 46.7%, far below the share in sales listings, and English in 19.0%. SAP is mentioned in 7.0%, which fits the small-firm picture: most of these desks run on Tally, not a large ERP.",
        "On degrees, BCom is named in 29.3% of the listings, MCom in 15.6%, MBA or PGDM in 7.1% and BBA in 6.6%. Freshers are mentioned in 22.2% and a certificate in 8.3%. PF, ESI or health insurance appears in 9.4%. If you are a BCom graduate who can pass entries in Tally and build a clean sheet in Excel, you match what the largest share of these descriptions talk about."
      ],
      "chart": {
        "id": "rgjffi213Skills",
        "kind": "hbar",
        "label": "Share of listings that mention each skill (1,777 listings with a full description)",
        "labels": [
          "GST",
          "Excel",
          "Tally",
          "communication skills",
          "English",
          "Hindi",
          "SAP",
          "negotiation",
          "CRM tools (Salesforce, HubSpot or similar)",
          "calling or telecalling"
        ],
        "values": [
          100.0,
          56.8,
          51.6,
          46.7,
          19.0,
          8.3,
          7.0,
          4.3,
          4.3,
          2.2
        ],
        "unit": "%"
      }
    },
    {
      "title": "How do you show GST knowledge without work experience?",
      "sub": "One small working, sent to the person who runs the accounts.",
      "paras": [
        "Make one working file. Take a set of sample sales and purchase invoices, enter them in Tally or Excel, and prepare the monthly summary: output tax, input credit, net payable, with one reconciliation of purchases against the supplier data. Keep it to a single sheet you can explain line by line. On your resume, describe it in one sentence with the tool you used.",
        "Send it to a person, because these are one-seat hires at small employers. At a company that is the accounts manager or finance head. At a CA firm it is the partner or the article-in-charge. Three lines: the role you are writing about, the working you attached and one thing you learned doing it, and a request for a short conversation. Follow up once after a few days.",
        "A first resume scan takes about 6 to 7 seconds, according to the Ladders eye-tracking study (2018). An attached working gives the reader a reason to stay longer. Stu does the slow parts for you: it finds who is hiring with a verified work email and writes the email from your real work, and it only sends once you start a campaign."
      ]
    }
  ],
  "method": [
    "This report counts **1,777 listings** from the Studojo Jobs Index: active listings for India posted between 16 November and 4 December 2026, tagged entry-level or internship, as of our pull on 5 December 2026. A listing counts when its description (200 or more characters) mentions GST, by keyword match.",
    "Pay: 568 of 1,572 entry-level listings (36.1%) state a salary in rupees and 6 of 205 internships (2.9%) state a stipend. We use the top of each stated range, per year for jobs and per month for internships, and leave out listings that state no pay or pay in another currency.",
    "Skills and terms are counted on the 1,777 listings (100.0%) whose description has at least 200 characters, by keyword match, so one listing can count for several skills (cloud and AI mentions that come from one large employer's standard company description are not counted). The listings come from job boards (Naukri, LinkedIn, Shine, Internshala) and company career pages; the same opening posted in two places can appear twice, and listings that closed before 5 December are not counted.",
    "The sources the index reads change from month to month, so compare shares between editions, not counts. Studojo builds this index for Stu, its AI career agent, to match people to jobs and find who is hiring. The report describes listings, not hires, and 19 days of data is not a trend."
  ],
  "faq": [
    {
      "q": "What are GST jobs for freshers?",
      "a": "They are mostly junior accounts roles where GST work is part of the job. Of the 1,777 listings we track that mention GST, 42.9% are accountant roles, 11.4% tax and GST roles and 8.1% audit."
    },
    {
      "q": "Are GST executive jobs common for freshers?",
      "a": "Not as a title. The most common titles on listings that mention GST are Accountant (164), Junior Accountant (50) and Account Assistant (42). Search accounts titles and read the description for GST."
    },
    {
      "q": "What is the salary in GST accountant jobs for freshers?",
      "a": "On the 568 jobs that state pay (36.1%), the median top of range is ₹3 lakh a year, and half sit between ₹2.4 lakh and ₹3.8 lakh. That is the top of the stated range, not a typical starting offer."
    },
    {
      "q": "Do jobs that need GST knowledge also need Tally?",
      "a": "Often. 51.6% of listings that mention GST also mention Tally and 56.8% mention Excel. SAP is mentioned in only 7.0%. These are mentions in the description, not confirmed requirements."
    },
    {
      "q": "Which degree do GST jobs ask for?",
      "a": "BCom is named most, in 29.3% of the listings, followed by MCom (15.6%), MBA or PGDM (7.1%) and BBA (6.6%). 22.2% mention freshers by name."
    },
    {
      "q": "Which cities have the most GST jobs for freshers?",
      "a": "Mumbai has 319 listings (18.0%), Delhi 225 (12.7%) and Bengaluru 159 (8.9%), followed by Pune, Chennai and Ahmedabad. Only 2.1% are marked remote."
    }
  ],
  "takeaway": {
    "sub": "What 1,777 listings that mention GST tell a fresher.",
    "items": [
      [
        "Search accountant, not GST",
        "42.9% of these listings are accountant roles. GST is a duty inside the job more often than the job title."
      ],
      [
        "Tally plus Excel",
        "Each is mentioned in more than half of these listings. Be able to show both."
      ],
      [
        "Small firms, single seats",
        "1,470 employers posted 1,777 listings. Expect one person to decide, and write to that person."
      ],
      [
        "Stated pay is modest",
        "Median top of ₹3 lakh a year on the 36.1% of jobs that state pay. Ask early."
      ],
      [
        "Attach a working",
        "One clean monthly GST summary from sample invoices beats a line that says GST knowledge."
      ]
    ]
  },
  "related": [
    {
      "slug": "photoshop-jobs-for-freshers-india-2026",
      "kicker": "Degree",
      "title": "Photoshop Jobs for Freshers in India 2026"
    },
    {
      "slug": "communication-skills-in-job-listings-2026",
      "kicker": "Degree",
      "title": "Communication Skills in Job Listings 2026"
    },
    {
      "slug": "studojo-jobs-index-december-2026",
      "kicker": "Index",
      "title": "Studojo Jobs Index, December 2026"
    }
  ],
  "dataset": {
    "name": "Studojo Jobs Index, 16 November to 4 December 2026: GST Jobs for Freshers in India 2026",
    "description": "1,777 active entry-level and internship listings for India posted 16 November to 4 December 2026 (GST), with stated pay, locations, skills mentioned and posting days, from the Studojo Jobs Index.",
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
      <StuCta via="report-gst-jobs-for-freshers-india-2026" place="report-end" size="card" title={"Want your GST working in front of the accounts head?"} line={"Tell Stu the role, the city and the pay you want on one short call. Stu finds jobs that fit and who's hiring, with a verified work email, and writes a short personal email from your real work."} />
    </DataReport>
  );
}
