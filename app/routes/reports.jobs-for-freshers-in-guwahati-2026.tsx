import { StuCta } from "~/components/site-b2c/StuCta";
import { DataReport, dataReportMeta, type DataReportContent } from "~/components/reports/DataReport";

// SEO-DEC (5 Dec 2026): a data report from the Studojo Jobs Index (India listings posted 16 November to 4 December 2026).
// The numbers come from the index pull of 5 Dec; the words passed the bulk content gate (no invented numbers, no retired claims).
const R: DataReportContent = {
  "slug": "jobs-for-freshers-in-guwahati-2026",
  "title": "Jobs for Freshers in Guwahati 2026: Hotels Lead, Pay Varies Widely",
  "short": "Jobs for Freshers in Guwahati 2026",
  "description": "Jobs for freshers in Guwahati: 296 listings, hotel and hospitality the top group at 13.2%, and a stated median of ₹3.8 lakh a year. Roles, pay, hiring.",
  "keywords": "jobs for freshers in guwahati, fresher jobs in guwahati, jobs in guwahati for freshers 2026, guwahati jobs salary for freshers, internships in guwahati",
  "h1": "Jobs for Freshers in Guwahati:",
  "h1em": "Hospitality Leads 296 Listings",
  "sub": "We tracked 296 entry-level and internship listings in Guwahati posted between 16 November and 4 December 2026. Hotel and hospitality is the biggest role group at 13.2%, and the 82 jobs that state pay have a median of ₹3.8 lakh a year, with a very wide spread.",
  "published": "2026-12-05",
  "scope": "Guwahati · freshers and interns",
  "findings": [
    "**Jobs for freshers in Guwahati** start in hotels: hotel and hospitality is the top role group with 39 of 296 listings (13.2%), ahead of HR at 9.1% and field sales at 8.1%.",
    "**Only 82 jobs (29.4%) state pay**, and the spread is wide: the median is ₹3.8 lakh a year, but the middle half runs from ₹2.2 lakh to ₹6.5 lakh.",
    "**Diplomas come up more than usual.** 12.5% of Guwahati descriptions mention a diploma, against 8.0% across the index, and 6.5% mention 12th pass.",
    "**Internships are scarce here:** 17 of 296 listings (5.7%), and only one of them states a stipend, ₹7,000 a month.",
    "**Email the person who runs the team**, such as a hotel's HR manager or the area sales manager, with one small proof of work. Stu finds that person and verifies their work email, and nothing goes out until you start a campaign."
  ],
  "stats": [
    {
      "num": "296",
      "label": "Entry-level jobs and internships listed in Guwahati, 16 Nov to 4 Dec 2026",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "₹3.8 lakh",
      "label": "Median stated pay a year, from the 82 jobs that state it (29.4%)",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "11.6%",
      "label": "Of listings with a full description ask for CRM tools (Salesforce, HubSpot or similar)",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    }
  ],
  "sections": [
    {
      "title": "What jobs for freshers are there in Guwahati?",
      "sub": "Where the 296 Guwahati listings sit, grouped by job title.",
      "paras": [
        "Jobs for freshers in Guwahati lean on hotels more than offices. Hotel and hospitality is the largest role group, with 39 of the 296 listings (13.2%), and chef and kitchen and front office and reception add 7 and 5 more. HR is second with 27 listings (9.1%), then field sales with 24 (8.1%) and business development with 18 (6.1%).",
        "Below that the groups get small. Relationship manager has 9 listings, customer service and academic counsellor have 7 each, and accountant, operations executive and telecaller have 5 each. Telecalling is a big entry door in many Indian cities, but not here: calling or telecalling appears in only 5.6% of Guwahati descriptions, against 10.4% across the index.",
        "The mix chart shows how few internships there are. Of 296 listings, 279 are entry-level jobs and 17 are internships, so 5.7% are internships against 14.3% across the index. Role groups come from title matches: one title can sit in two groups, and plain titles such as associate or executive sit in none. These are listings, not hires."
      ],
      "chart": {
        "id": "rjffig251Mix",
        "kind": "doughnut",
        "label": "Full-time entry-level jobs vs internships (Studojo Jobs Index, 16 Nov to 4 Dec 2026, n=296)",
        "labels": [
          "Entry-level jobs",
          "Internships"
        ],
        "values": [
          279,
          17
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
            "39",
            "13.2%"
          ],
          [
            "HR",
            "27",
            "9.1%"
          ],
          [
            "field sales",
            "24",
            "8.1%"
          ],
          [
            "business development",
            "18",
            "6.1%"
          ],
          [
            "relationship manager",
            "9",
            "3.0%"
          ],
          [
            "customer service",
            "7",
            "2.4%"
          ],
          [
            "academic counsellor",
            "7",
            "2.4%"
          ],
          [
            "chef and kitchen",
            "7",
            "2.4%"
          ],
          [
            "accountant",
            "5",
            "1.7%"
          ],
          [
            "operations executive",
            "5",
            "1.7%"
          ],
          [
            "telecaller",
            "5",
            "1.7%"
          ],
          [
            "front office and reception",
            "5",
            "1.7%"
          ]
        ],
        "note": "Role groups are matched on the job title; a title can match more than one group, and many titles (associate, executive, trainee) match none."
      },
      "callout": "**Lead:** hospitality is the clearest fresher track in Guwahati. Hotel and hospitality alone is 13.2% of listings."
    },
    {
      "title": "Which fresher jobs in Guwahati get posted most?",
      "sub": "The ten most common titles, exactly as employers wrote them.",
      "paras": [
        "Associate Housekeeping is the most posted title, with 15 listings (5.1%), and the same title written with a dash adds 3 more. Multi Purpose Worker comes next with 12 (4.1%). Then the sales titles: Business Development Associate has 6, a bank's business development associate title has 4, and two Sales Executive titles have 4 and 3. Executive Assistant, Academic Counsellor and Associate Professor II have 3 each.",
        "So Guwahati titles fall into two camps: hands-on service work in hotels and facilities, and target-driven sales. 161 different employers posted the 296 listings and the ten biggest hold 24.7%, so no single employer dominates. But 14.9% of listings do not name the employer, against 8.9% across the index, so ask who you would actually work for. Some listings also cover a wider area: 18 also name Kolkata, and 5 each name Jorhat, Silchar and Dibrugarh.",
        "The terms chart shows what descriptions say about the work. Targets lead at 22.7%, freshers at 19.4%, and work from office, incentives and a certificate at 9.3% each. A two-wheeler or driving licence appears in 7.9%, which fits field sales. Night, rotational, US or UK shifts show up in only 1.9%, against 8.7% across the index, so late shifts are rare in these listings."
      ],
      "chart": {
        "id": "rjffig251Terms",
        "kind": "hbar",
        "label": "What the listings say about the job: share that mention each term (216 listings with a full description)",
        "labels": [
          "targets",
          "freshers",
          "work from office",
          "incentives",
          "a certificate",
          "a two-wheeler or driving licence",
          "PF, ESI or health insurance",
          "a portfolio",
          "a walk-in",
          "your own laptop"
        ],
        "values": [
          22.7,
          19.4,
          9.3,
          9.3,
          9.3,
          7.9,
          7.4,
          5.6,
          3.2,
          2.3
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
            "Associate Housekeeping",
            "15"
          ],
          [
            "Multi Purpose Worker",
            "12"
          ],
          [
            "Business Development Associate",
            "6"
          ],
          [
            "Sales Executive - Agency Sales, Direct Sales, Field Sales",
            "4"
          ],
          [
            "Executive Assistant",
            "3"
          ],
          [
            "Associate - Housekeeping",
            "3"
          ],
          [
            "Sales Executive",
            "3"
          ],
          [
            "Academic Counsellor",
            "3"
          ],
          [
            "Associate Professor-Ii",
            "3"
          ],
          [
            "Relationship Manager",
            "2"
          ]
        ],
        "note": "Titles exactly as employers wrote them. 161 different employers posted these listings, and 14.9% of listings do not name the employer. Titles that name an employer are left out."
      }
    },
    {
      "title": "Guwahati jobs salary for freshers: what do listings pay?",
      "sub": "Top of the stated range per year, from the 82 jobs that state pay in rupees.",
      "paras": [
        "Guwahati jobs for freshers that state pay have a median of ₹3.8 lakh a year (₹3,82,500), a little above the ₹3.6 lakh median across the index. But only 82 of 279 jobs state pay, 29.4%. The other 70.6% leave it out, so for most Guwahati listings you will learn the figure on a call, not from the post.",
        "What stands out is the spread. The middle half of stated pay runs from ₹2.2 lakh to ₹6.5 lakh, much wider than the index's ₹2.8 lakh to ₹5 lakh. The lower bands are close to even: 11 listings under ₹2 lakh, 18 at ₹2 to 3 lakh, 19 at ₹3 to 5 lakh and 18 at ₹5 to 8 lakh. Then 13 reach ₹8 to 12 lakh (15.9%), 2 reach ₹12 to 20 lakh and 1 goes above ₹20 lakh.",
        "Read the top end with care. The titles include Associate Professor II, a teaching post that usually wants a postgraduate degree, and 9.3% of descriptions mention incentives, which can lift the top of a quoted range. For a first job, the ₹2 lakh to ₹5 lakh bands are the honest guide. Internship stipends are almost absent: one of the 17 internships states one, at ₹7,000 a month."
      ],
      "chart": {
        "id": "rjffig251Pay",
        "kind": "bar",
        "label": "Stated salary, top of range, per year (82 jobs that state pay in rupees)",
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
          11,
          18,
          19,
          18,
          13,
          2,
          1
        ],
        "unit": "listings"
      },
      "callout": "**Before the call:** a quarter of stated Guwahati pay tops out at ₹2.2 lakh a year or less, so set your minimum first."
    },
    {
      "title": "What skills do Guwahati employers want from freshers?",
      "sub": "Share of the 216 listings with a full description that mention each skill.",
      "paras": [
        "Communication skills appear in 60.2% of Guwahati descriptions, close to the 58.1% index figure, and English in 21.8%. Then it gets practical: CRM tools at 11.6%, Excel at 11.1% and negotiation at 8.8%. CRM runs above its 9.6% index share, which fits the sales and business development titles higher up this page.",
        "Hindi is mentioned in 7.4% of descriptions and Bengali in 1.4%. The index does not track Assamese, so we cannot say how often it comes up. For hotel guest work and local field sales, still say which languages you speak in your first line. Social media sits at only 4.2% and Tally at 1.9%, so office software beyond Excel rarely decides these roles.",
        "Degrees lean practical. A diploma is mentioned in 12.5% of descriptions, against 8.0% across the index, 12th pass in 6.5% and 10th pass in 3.2%. BTech, BE or computer science is at 6.5% and any graduate at 6.0%. A mention is not a rule. But if you hold a hotel management diploma, you are aiming at Guwahati's biggest role group."
      ],
      "chart": {
        "id": "rjffig251Skills",
        "kind": "hbar",
        "label": "Share of listings that mention each skill (216 listings with a full description)",
        "labels": [
          "communication skills",
          "English",
          "CRM tools (Salesforce, HubSpot or similar)",
          "Excel",
          "negotiation",
          "Hindi",
          "calling or telecalling",
          "social media"
        ],
        "values": [
          60.2,
          21.8,
          11.6,
          11.1,
          8.8,
          7.4,
          5.6,
          4.2
        ],
        "unit": "%"
      }
    },
    {
      "title": "How do you get a job in Guwahati as a fresher?",
      "sub": "Who to email, what to send and when to send it.",
      "paras": [
        "Write to the person who runs the team, not to a portal inbox. For hotel and housekeeping roles, that is the property's HR manager or the executive housekeeper. For field sales and business development, the area or branch sales manager. For HR roles, the HR head. For academic counsellor posts, the centre head or admissions manager. Only 13 listings (6.0%) put an email address in the description, so usually you have to find the person.",
        "Send one small proof. For hospitality, a one-page note on how you would handle three common guest complaints, or your training log from a hotel internship. For sales, a list of twenty shops or offices in your part of Guwahati you would call first, with a two-line pitch. For HR, a one-page plan to fill one role in a week. The Interview Guys (April 2026), citing Business Insider data, put the average opening at about 242 applications, so a direct note to one person stands out.",
        "Keep the email to three lines: who you are, what you attached, what you are asking for. Follow up once after four or five days, then stop. Thursday was the busiest posting day here, with 78 listings (26.4%), so check on Thursdays and send within a day. Stu does the slow parts: it finds who is hiring, verifies the work email and drafts a note from your real work, and nothing goes out until you start a campaign."
      ]
    }
  ],
  "method": [
    "This report counts **296 listings** from the Studojo Jobs Index: active listings for India posted between 16 November and 4 December 2026, tagged entry-level or internship, as of our pull on 5 December 2026. A listing counts for Guwahati when it names Guwahati as a location; a listing can name more than one city.",
    "Pay: 82 of 279 entry-level listings (29.4%) state a salary in rupees and 1 of 17 internships (5.9%) state a stipend. We use the top of each stated range, per year for jobs and per month for internships, and leave out listings that state no pay or pay in another currency.",
    "Skills and terms are counted on the 216 listings (73.0%) whose description has at least 200 characters, by keyword match, so one listing can count for several skills (cloud and AI mentions that come from one large employer's standard company description are not counted). The listings come from job boards (Naukri, LinkedIn, Shine, Internshala) and company career pages; the same opening posted in two places can appear twice, and listings that closed before 5 December are not counted.",
    "The sources the index reads change from month to month, so compare shares between editions, not counts. Studojo builds this index for Stu, its AI career agent, to match people to jobs and find who is hiring. The report describes listings, not hires, and 19 days of data is not a trend."
  ],
  "faq": [
    {
      "q": "Are there fresher jobs in Guwahati in 2026?",
      "a": "Yes. We tracked 296 entry-level and internship listings in Guwahati posted between 16 November and 4 December 2026, from 161 employers. Hotel and hospitality (39), HR (27) and field sales (24) are the biggest groups. These are listings, not hires."
    },
    {
      "q": "What is the salary for freshers in Guwahati?",
      "a": "The 82 jobs that state pay have a median of ₹3.8 lakh a year, and the middle half runs from ₹2.2 lakh to ₹6.5 lakh. Only 29.4% of jobs state pay, so ask for the monthly figure on the first call."
    },
    {
      "q": "Are there internships in Guwahati?",
      "a": "A few. 17 of 296 listings (5.7%) are internships, and only one states a stipend, ₹7,000 a month. For the rest, ask for the amount and the hours before you agree."
    },
    {
      "q": "Are there hotel jobs for freshers in Guwahati?",
      "a": "Yes, it is the largest group. Hotel and hospitality has 39 listings (13.2%), with chef and kitchen and front office roles on top. Associate Housekeeping is the most posted title, with 15 listings."
    },
    {
      "q": "Can I get a job in Guwahati without a degree?",
      "a": "Some listings say so. A diploma is mentioned in 12.5% of descriptions, 12th pass in 6.5% and 10th pass in 3.2%, while any graduate shows up in 6.0%. A mention is not a strict rule, so read each listing."
    },
    {
      "q": "Can I work from home in a Guwahati job?",
      "a": "Rarely. Only 2 listings carry a remote flag (0.7%) and 1.4% of descriptions mention work from home, while 9.3% say work from office."
    }
  ],
  "takeaway": {
    "sub": "Five things the Guwahati listings tell you.",
    "items": [
      [
        "Hotels lead",
        "Hotel and hospitality is 13.2% of listings, the top role group."
      ],
      [
        "Pay is spread wide",
        "A ₹3.8 lakh median, but the middle half runs from ₹2.2 lakh to ₹6.5 lakh."
      ],
      [
        "Diplomas count",
        "12.5% of descriptions mention a diploma, above the index share."
      ],
      [
        "Few internships",
        "17 listings, and one with a stated stipend."
      ],
      [
        "Email the manager",
        "Send one small proof to the person who runs the team, and follow up once."
      ]
    ]
  },
  "related": [
    {
      "slug": "studojo-jobs-index-december-2026",
      "kicker": "Index",
      "title": "Studojo Jobs Index, December 2026"
    },
    {
      "slug": "fresher-salary-india-2026",
      "kicker": "Data",
      "title": "Fresher Salary in India 2026"
    },
    {
      "slug": "jobs-for-freshers-in-faridabad-2026",
      "kicker": "City",
      "title": "Jobs for Freshers in Faridabad 2026"
    }
  ],
  "dataset": {
    "name": "Studojo Jobs Index, 16 November to 4 December 2026: Jobs for Freshers in Guwahati 2026",
    "description": "296 active entry-level and internship listings for India posted 16 November to 4 December 2026 (Guwahati), with stated pay, locations, skills mentioned and posting days, from the Studojo Jobs Index.",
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
      <StuCta via="report-jobs-for-freshers-in-guwahati-2026" place="report-end" size="card" title={"Want to reach the manager hiring in Guwahati?"} line={"Tell Stu the role, the city and the pay you want. Stu finds who is hiring, verifies their work email and writes a short note from your real work, sent from your own inbox once you start a campaign."} />
    </DataReport>
  );
}
