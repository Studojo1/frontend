import { StuCta } from "~/components/site-b2c/StuCta";
import { DataReport, dataReportMeta, type DataReportContent } from "~/components/reports/DataReport";

// SEO-DEC (5 Dec 2026): a data report from the Studojo Jobs Index (India listings posted 16 November to 4 December 2026).
// The numbers come from the index pull of 5 Dec; the words passed the bulk content gate (no invented numbers, no retired claims).
const R: DataReportContent = {
  "slug": "jobs-for-mcom-freshers-2026",
  "title": "Jobs for MCom Freshers 2026: Accounts Roles, Cities and Stated Pay",
  "short": "Jobs for MCom Freshers 2026",
  "description": "Jobs for MCom freshers: 747 listings in the Studojo Jobs Index, led by accountant roles. Excel shows up in 64% and the median stated pay is ₹3 lakh a year.",
  "keywords": "jobs for mcom freshers, jobs after mcom, mcom fresher jobs, mcom graduate jobs",
  "h1": "Jobs for MCom Freshers in India:",
  "h1em": "What 747 Listings Say",
  "sub": "747 listings posted between 16 November and 4 December mention MCom, and 88% of them also name BCom. Accountant is the biggest role group with 223 listings. Only 168 of 661 jobs state pay, with a median of ₹3 lakh a year.",
  "published": "2026-12-05",
  "scope": "India · MCom",
  "findings": [
    "**747 listings for MCom freshers** were posted between 16 November and 4 December 2026 by 521 employers: 661 jobs and 86 internships (11.5%). A listing counts when its description mentions MCom, which is not the same as requiring it.",
    "**Accounts work dominates.** The accountant role group has 223 listings (29.9%), process associate 88 and tax and GST 52. The single most common title is Record To Report Ops Associate, with 57 listings.",
    "**Excel appears in 64.0% of descriptions**, GST in 37.2%, Tally in 33.7% and SAP in 17.9%. Across the whole index, Excel shows up in just 14.9%.",
    "**Stated pay has a median of ₹3 lakh a year**, below the ₹3.6 lakh across the index. Only 168 of 661 jobs (25.4%) state pay, and just 2 of 86 internships state a stipend.",
    "**The move that works is a short email to the accounts or finance manager** with one small piece of work, such as a reconciliation you built in Excel. Stu finds that person and writes the note, sent from your own inbox once you start a campaign."
  ],
  "stats": [
    {
      "num": "747",
      "label": "Listings that mention MCom, 16 Nov to 4 Dec 2026",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "₹3 lakh",
      "label": "Median stated pay a year, from the 168 jobs that state it (25.4%)",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "64.0%",
      "label": "Of listings with a full description ask for Excel",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    }
  ],
  "sections": [
    {
      "title": "Which jobs mention MCom in the listing?",
      "sub": "Role groups matched on the job title, and the split between jobs and internships.",
      "paras": [
        "Jobs for MCom freshers are mostly accounts jobs. Of the 747 listings that mention MCom, the accountant role group holds 223 (29.9%). Process associate follows with 88 (11.8%), then tax and GST with 52 (7.0%), finance with 36 and customer service with 34. Audit has 29, HR 18 and admin executive 14. Legal, medical coding and recruiter roles have 10 each, and teaching has 9.",
        "Read these as mentions, not requirements. A listing counts here when its description names MCom, and most name it inside a list: 88.0% also mention BCom, 40.7% an MBA or PGDM and 24.6% a BBA. So an MCom is usually one of several degrees the employer will take. On paper, it puts you in the same pool as BCom graduates, and your skills decide where you land in it.",
        "Most of these are full-time jobs. 661 listings are jobs and 86 are internships, an internship share of 11.5% against 14.3% across the whole index. Freshers are welcome in 30.5% of descriptions. If you have finished your MCom, the job list is where to spend your time, and the internship list is a smaller backup."
      ],
      "chart": {
        "id": "rjfmf291Mix",
        "kind": "doughnut",
        "label": "Full-time entry-level jobs vs internships (Studojo Jobs Index, 16 Nov to 4 Dec 2026, n=747)",
        "labels": [
          "Entry-level jobs",
          "Internships"
        ],
        "values": [
          661,
          86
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
            "accountant",
            "223",
            "29.9%"
          ],
          [
            "process associate",
            "88",
            "11.8%"
          ],
          [
            "tax and GST",
            "52",
            "7.0%"
          ],
          [
            "finance",
            "36",
            "4.8%"
          ],
          [
            "customer service",
            "34",
            "4.6%"
          ],
          [
            "audit",
            "29",
            "3.9%"
          ],
          [
            "HR",
            "18",
            "2.4%"
          ],
          [
            "admin executive",
            "14",
            "1.9%"
          ],
          [
            "legal",
            "10",
            "1.3%"
          ],
          [
            "medical coding",
            "10",
            "1.3%"
          ],
          [
            "recruiter and talent acquisition",
            "10",
            "1.3%"
          ],
          [
            "teaching",
            "9",
            "1.2%"
          ]
        ],
        "note": "Role groups are matched on the job title; a title can match more than one group, and many titles (associate, executive, trainee) match none."
      }
    },
    {
      "title": "What are MCom fresher jobs called, and what skills do they ask for?",
      "sub": "Titles exactly as posted, and the share of descriptions naming each skill.",
      "paras": [
        "Record To Report Ops Associate is the most common title, with 57 listings (7.6%). Record to report is the month-end close: journal entries, reconciliations and the reports that come out of them, usually inside a finance operations team. Accountant follows with 43, Junior Accountant with 17 and Customer Service Executive with 16. Accounts Executive and Call Center Executive have 11 each, Account Assistant 10, and an accounts payable analyst title 7.",
        "The skill list reads like an accounts desk. Excel is named in 64.0% of descriptions, communication skills in 55.2%, GST in 37.2% and Tally in 33.7%. English appears in 22.8% and SAP in 17.9%. Across all listings in the index, Excel shows up in only 14.9%, so for MCom roles it is the baseline, not a bonus.",
        "What is missing matters too. Calling shows up in 3.5% of descriptions and CRM tools in 2.4%, so the customer service titles are a side door, not the main road. A walk-in is named in 8.7% and night, rotational, US or UK shifts in 6.3%. Read the shift line before you apply to any associate title."
      ],
      "chart": {
        "id": "rjfmf291Skills",
        "kind": "hbar",
        "label": "Share of listings that mention each skill (747 listings with a full description)",
        "labels": [
          "Excel",
          "communication skills",
          "GST",
          "Tally",
          "English",
          "SAP",
          "Hindi",
          "negotiation",
          "calling or telecalling",
          "CRM tools (Salesforce, HubSpot or similar)"
        ],
        "values": [
          64.0,
          55.2,
          37.2,
          33.7,
          22.8,
          17.9,
          5.5,
          4.1,
          3.5,
          2.4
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
            "Record To Report Ops Associate",
            "57"
          ],
          [
            "Accountant",
            "43"
          ],
          [
            "Junior Accountant",
            "17"
          ],
          [
            "Customer Service Executive",
            "16"
          ],
          [
            "Call Center Executive",
            "11"
          ],
          [
            "Accounts Executive",
            "11"
          ],
          [
            "Account Assistant",
            "10"
          ],
          [
            "Accountant/ Accounts Executive",
            "8"
          ],
          [
            "Account Executive",
            "7"
          ],
          [
            "Analyst - Accounts Payable",
            "7"
          ]
        ],
        "note": "Titles exactly as employers wrote them. 521 different employers posted these listings, and 0.0% of listings do not name the employer."
      }
    },
    {
      "title": "Where are the jobs for MCom freshers?",
      "sub": "The ten cities with the most listings that mention MCom.",
      "paras": [
        "Bengaluru has the most MCom listings with 139 (18.6%), followed by Mumbai with 95 (12.7%) and Hyderabad with 62 (8.3%). Ahmedabad is fourth with 57 (7.6%), ahead of Chennai with 50, Pune with 47 and Delhi with 30. Kolkata has 22, Noida 21 and Indore 18. A listing can name more than one city, and 60 name none.",
        "Ahmedabad stands out. It holds 7.6% of MCom listings, about double its 3.9% share of the whole index. Indore also makes the top ten here, which it does not do across all listings. If you studied commerce in Gujarat or Madhya Pradesh, you may not need to move to a metro for your first accounts job.",
        "Remote work is rare. Only 17 listings (2.3%) are marked remote, against 5.1% across the index, and work from office is named in 7.9% of descriptions. Plan on an office job. A third of these listings came from company career sites and ATS pages (33.7%), 22.8% from LinkedIn and 21.6% from Naukri, so check employer pages as well as portals."
      ],
      "chart": {
        "id": "rjfmf291Cities",
        "kind": "hbar",
        "label": "Where the listings are: top cities (Studojo Jobs Index, 16 Nov to 4 Dec 2026, n=747)",
        "labels": [
          "Bengaluru",
          "Mumbai",
          "Hyderabad",
          "Ahmedabad",
          "Chennai",
          "Pune",
          "Delhi",
          "Kolkata",
          "Noida",
          "Indore"
        ],
        "values": [
          139,
          95,
          62,
          57,
          50,
          47,
          30,
          22,
          21,
          18
        ],
        "unit": "listings"
      }
    },
    {
      "title": "What do MCom graduate jobs pay?",
      "sub": "Top of the stated range, per year, for the 168 jobs that state pay in rupees.",
      "paras": [
        "MCom graduate jobs pay a median of ₹3 lakh a year, as the listings state it, taking the top of each range. The middle half runs from ₹2.4 lakh to ₹4 lakh. That comes from 168 jobs, only 25.4% of the 661 jobs. About three in four say nothing about pay, so treat this as a guide to the listings that do.",
        "The ₹3 to 5 lakh band holds 86 jobs (51.2%). 40 jobs (23.8%) sit at ₹2 to 3 lakh and 21 (12.5%) under ₹2 lakh. Above that, 12 reach ₹5 to 8 lakh, 8 reach ₹8 to 12 lakh and one sits in ₹12 to 20 lakh. The median across the whole index is ₹3.6 lakh, so stated MCom pay sits a little lower.",
        "Internships barely state a stipend. Only 2 of 86 internships name one, far too few to call any figure typical. 8.8% of descriptions mention PF, ESI or health insurance and 4.1% mention incentives. When a listing is silent on pay, ask for the range in the first conversation, not after the offer letter arrives."
      ],
      "chart": {
        "id": "rjfmf291Pay",
        "kind": "bar",
        "label": "Stated salary, top of range, per year (168 jobs that state pay in rupees)",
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
          21,
          40,
          86,
          12,
          8,
          1,
          0
        ],
        "unit": "listings"
      },
      "callout": "**Pay check:** about three in four MCom jobs state no pay, so ask for the range early."
    },
    {
      "title": "What jobs can you get after MCom?",
      "sub": "Pick a lane, build one proof, and email the person who runs the team.",
      "paras": [
        "After MCom, the open doors in these listings are accounts, finance operations, tax and GST, and audit. Pick one. If you like order and month-end deadlines, aim at accountant or record to report roles. If you like rules and returns, aim at tax and GST. Then stop spraying applications. An average opening draws about 242 applications (The Interview Guys, April 2026, citing Business Insider data), and a commerce degree alone does not stand out in that pile.",
        "Email the person who runs the team: the accounts manager or finance controller at a company, the record to report or accounts payable team lead at a finance operations centre, or a partner at a CA firm. 11.5% of these listings even put an email address in the description. Send one small piece of real work: a bank reconciliation you built in Excel from sample data, or a one-page GST return walkthrough with the working shown.",
        "Keep the email to three lines. Line one: your MCom and the lane you chose. Line two: a link to the reconciliation or GST sheet and one thing it shows. Line three: a request for a 15-minute call. Follow up once, a week later. Stu does the slow parts: it finds the person who hires, verifies their work email, writes the note from your real work and sends it from your own inbox after you start a campaign."
      ]
    }
  ],
  "method": [
    "This report counts **747 listings** from the Studojo Jobs Index: active listings for India posted between 16 November and 4 December 2026, tagged entry-level or internship, as of our pull on 5 December 2026. A listing counts when its description (200 or more characters) mentions MCom, by keyword match.",
    "Pay: 168 of 661 entry-level listings (25.4%) state a salary in rupees and 2 of 86 internships (2.3%) state a stipend. We use the top of each stated range, per year for jobs and per month for internships, and leave out listings that state no pay or pay in another currency.",
    "Skills and terms are counted on the 747 listings (100.0%) whose description has at least 200 characters, by keyword match, so one listing can count for several skills (cloud and AI mentions that come from one large employer's standard company description are not counted). The listings come from job boards (LinkedIn, Naukri, Shine, Internshala) and company career pages; the same opening posted in two places can appear twice, and listings that closed before 5 December are not counted.",
    "The sources the index reads change from month to month, so compare shares between editions, not counts. Studojo builds this index for Stu, its AI career agent, to match people to jobs and find who is hiring. The report describes listings, not hires, and 19 days of data is not a trend."
  ],
  "faq": [
    {
      "q": "What are the best jobs after MCom for freshers?",
      "a": "Accountant roles lead with 223 of 747 listings, then process associate (88), tax and GST (52), finance (36) and audit (29). Record To Report Ops Associate is the most common single title, with 57 listings. Listings are not hires, so pick the lane whose work you want."
    },
    {
      "q": "Are MCom fresher jobs different from BCom jobs?",
      "a": "Mostly not. 88.0% of listings that mention MCom also mention BCom, so most are open to both. The MCom shows up as one of several accepted degrees, which means your skills and proof of work do more for you than the degree line."
    },
    {
      "q": "What is the salary for MCom freshers in India?",
      "a": "The median stated pay is ₹3 lakh a year, taking the top of each range, from 168 jobs. The middle half runs from ₹2.4 lakh to ₹4 lakh. Only 25.4% of jobs state pay at all."
    },
    {
      "q": "Which skills should an MCom fresher learn first?",
      "a": "Excel first: it appears in 64.0% of these descriptions. GST (37.2%) and Tally (33.7%) come next, then SAP (17.9%). Communication skills are named in 55.2%."
    },
    {
      "q": "Which city has the most jobs for MCom freshers?",
      "a": "Bengaluru, with 139 listings (18.6%). Mumbai has 95, Hyderabad 62 and Ahmedabad 57. Only 17 listings are marked remote."
    },
    {
      "q": "How do MCom graduates get a job without mass applying?",
      "a": "Email the accounts manager or finance team lead with one small piece of real work, such as an Excel reconciliation. Keep it to three lines and follow up once. Online applications convert at roughly 0.1% to 2% each (The Interview Guys, April 2026), so a direct note to the person who hires is the better use of your evening."
    }
  ],
  "takeaway": {
    "sub": "What the listings posted between 16 November and 4 December say to an MCom fresher.",
    "items": [
      [
        "Aim at accounts",
        "Accountant is the biggest role group with 223 listings, and a record to report title tops the title list."
      ],
      [
        "Make Excel your strongest skill",
        "It appears in 64.0% of descriptions, far above the 14.9% across the index."
      ],
      [
        "Add GST and Tally",
        "They appear in 37.2% and 33.7% of descriptions."
      ],
      [
        "Look beyond the metros",
        "Ahmedabad has 57 listings and Indore 18, while only 2.3% are remote."
      ],
      [
        "Email the accounts manager",
        "Send one reconciliation or GST sheet, then follow up once."
      ]
    ]
  },
  "related": [
    {
      "slug": "jobs-for-diploma-holders-2026",
      "kicker": "Degree",
      "title": "Jobs for Diploma Holders 2026"
    },
    {
      "slug": "fresher-salary-india-2026",
      "kicker": "Data",
      "title": "Fresher Salary in India 2026"
    },
    {
      "slug": "studojo-jobs-index-december-2026",
      "kicker": "Index",
      "title": "Studojo Jobs Index, December 2026"
    }
  ],
  "dataset": {
    "name": "Studojo Jobs Index, 16 November to 4 December 2026: Jobs for MCom Freshers 2026",
    "description": "747 active entry-level and internship listings for India posted 16 November to 4 December 2026 (MCom), with stated pay, locations, skills mentioned and posting days, from the Studojo Jobs Index.",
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
      <StuCta via="report-jobs-for-mcom-freshers-2026" place="report-end" size="card" title={"Want your MCom in front of the finance manager, not a portal?"} line={"Tell Stu the role, the city and the pay you want. Stu finds who is hiring, writes a short email on why you fit from your real work, and sends from your own inbox only after you start a campaign."} />
    </DataReport>
  );
}
