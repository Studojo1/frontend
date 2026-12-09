import { StuCta } from "~/components/site-b2c/StuCta";
import { DataReport, dataReportMeta, type DataReportContent } from "~/components/reports/DataReport";

// SEO-W2 (9 Dec 2026): a data report from the Studojo Jobs Index (India listings posted 16 November to 4 December 2026).
// The numbers come from the index pull of 5 Dec; the words passed the bulk content gate (no invented numbers, no retired claims).
const R: DataReportContent = {
  "slug": "job-title-abbreviations-india-2026",
  "title": "Job Title Abbreviations in India: Full Forms of BDE, MIS, GET, 2026",
  "short": "Job Title Abbreviations and Full Forms 2026",
  "description": "Job title abbreviations explained with full forms: HR, BPO, AR, BDE, MIS, CASA, GET and more, counted across 7,253 fresher listings that use one in the title.",
  "keywords": "job title abbreviations, job abbreviations list, full forms of job titles, job designation full form list, bde mis get full form",
  "h1": "Job Title Abbreviations in India:",
  "h1em": "Full Forms, Counted",
  "sub": "BDE is Business Development Executive, MIS is Management Information System, GET is Graduate Engineer Trainee. We found 7,253 entry-level listings with an abbreviation in the job title. HR leads with 2,873 titles, then BPO with 1,321 and AR with 425.",
  "published": "2026-12-09",
  "scope": "India · job titles that use an abbreviation",
  "findings": [
    "**Job title abbreviations are everywhere in fresher hiring**: 7,253 listings in the Studojo Jobs Index, posted between 16 November and 4 December 2026, carry one in the title. 6,091 are entry-level jobs and 1,162 are internships.",
    "**HR is the most used abbreviation by a wide margin**, in 2,873 titles. BPO follows with 1,321, then AR (Accounts Receivable) with 425, SEO with 372, QA with 361 and BDE with 336.",
    "**Some abbreviations have two meanings.** FSE is Field Sales Executive in a sales listing and Field Service Engineer in a technical one, and it appears in only 12 titles. TSE and QA split the same way, so read the description before the title.",
    "**Pay differs by the letters in the title, where it is stated.** Only 2,194 of these jobs (36.0%) state pay in rupees. Among them, AR and CASA titles show a median top of range of ₹5 lakh a year, while HR and SEO titles show ₹3 lakh.",
    "**The move that works is a short email to the person who runs the team behind the abbreviation.** Decode the title, read the duties, then write to the sales head, the MIS lead or the HR head. Stu finds that person and drafts the email from your real work."
  ],
  "stats": [
    {
      "num": "7,253",
      "label": "Job titles that use an abbreviation, 16 Nov to 4 Dec 2026",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "₹3.8 lakh",
      "label": "Median stated pay a year, from the 2,194 jobs that state it (36.0%)",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "21.6%",
      "label": "Of listings with a full description ask for Excel",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    }
  ],
  "sections": [
    {
      "title": "What do common job title abbreviations stand for?",
      "sub": "The full forms, with how many titles use each one.",
      "paras": [
        "Job title abbreviations are short forms that employers put in a title to save space: HR for Human Resources, BPO for Business Process Outsourcing, BDE for Business Development Executive. The table gives the full form of each one we counted, how many listings in the Studojo Jobs Index carry it in the title, and the median stated pay where enough listings state it.",
        "Read the table as a job abbreviations list for freshers in India, built from real titles and not from a textbook. MIS is Management Information System, which in practice means reporting work in Excel. CASA is Current Account Savings Account, a bank sales role. GET is Graduate Engineer Trainee, the entry title for engineers in plants and project firms. GDA is General Duty Assistant, a hospital support role.",
        "Two notes on the counting. A title counts for every abbreviation it contains, so a title with both HR and BPO is counted twice. And the pay column shows the top of the stated range, only where 30 or more of those jobs state pay. Where it says too few state pay, we show nothing instead of a number we cannot stand behind."
      ],
      "table": {
        "head": [
          "Abbreviation",
          "Stands for",
          "Listings with it in the title",
          "Median stated pay a year"
        ],
        "rows": [
          [
            "HR",
            "Human Resources",
            "2,873",
            "3 lakh"
          ],
          [
            "BPO",
            "Business Process Outsourcing",
            "1,321",
            "3.8 lakh"
          ],
          [
            "AR",
            "Accounts Receivable",
            "425",
            "5 lakh"
          ],
          [
            "SEO",
            "Search Engine Optimisation",
            "372",
            "3 lakh"
          ],
          [
            "QA",
            "Quality Analyst or Quality Assurance",
            "361",
            "4.2 lakh"
          ],
          [
            "BDE",
            "Business Development Executive",
            "336",
            "4.2 lakh"
          ],
          [
            "MIS",
            "Management Information System",
            "250",
            "3.4 lakh"
          ],
          [
            "RM",
            "Relationship Manager",
            "210",
            "too few state pay"
          ],
          [
            "UI/UX",
            "User Interface and User Experience",
            "205",
            "too few state pay"
          ],
          [
            "CRM",
            "Customer Relationship Management",
            "192",
            "3.5 lakh"
          ],
          [
            "CASA",
            "Current Account Savings Account",
            "133",
            "5 lakh"
          ],
          [
            "GET",
            "Graduate Engineer Trainee",
            "131",
            "3.2 lakh"
          ],
          [
            "BDM",
            "Business Development Manager",
            "98",
            "not shown (pay data looks unreliable)"
          ],
          [
            "GDA",
            "General Duty Assistant",
            "89",
            "too few state pay"
          ],
          [
            "KYC",
            "Know Your Customer",
            "84",
            "too few state pay"
          ],
          [
            "SME",
            "Subject Matter Expert",
            "81",
            "too few state pay"
          ],
          [
            "BDO",
            "Business Development Officer",
            "48",
            "too few state pay"
          ],
          [
            "CCE",
            "Customer Care Executive",
            "34",
            "too few state pay"
          ],
          [
            "FOS",
            "Feet on Street",
            "20",
            "too few state pay"
          ],
          [
            "KPO",
            "Knowledge Process Outsourcing",
            "19",
            "too few state pay"
          ],
          [
            "TL",
            "Team Leader",
            "14",
            "too few state pay"
          ],
          [
            "NBFC",
            "Non-Banking Financial Company",
            "14",
            "too few state pay"
          ],
          [
            "FSE",
            "Field Sales Executive (or Field Service Engineer)",
            "12",
            "too few state pay"
          ]
        ],
        "note": "Counted on job titles in the whole index (word match, so a title can count for more than one). Pay is the top of the stated range, shown only when 30 or more of those jobs state it."
      },
      "callout": "**Lead:** The same three letters can sit on very different jobs. The full form tells you the field, the description tells you the work."
    },
    {
      "title": "Which job abbreviations appear most in fresher listings?",
      "sub": "HR and BPO are far ahead of everything else.",
      "paras": [
        "HR is the abbreviation you will meet most often. It sits in 2,873 job titles, more than double the next one. BPO comes second with 1,321 titles. After that the numbers fall quickly: AR with 425, SEO with 372, QA with 361, BDE with 336 and MIS with 250. Together, HR and BPO titles outnumber all the others in the table.",
        "The middle of the chart is where most confusion starts. RM (Relationship Manager) appears in 210 titles, UI/UX in 205, CRM in 192, CASA in 133 and GET in 131. These are narrower jobs, and people outside the field often do not know the full form. If you are a BCom or BBA graduate, RM and CASA are bank and insurance sales roles. If you are a BTech graduate, GET is the one to search.",
        "The rare ones still matter, because a search by the short form finds listings a full-form search misses. BDM appears in 98 titles, KYC in 84, SME in 81, BDO in 48, CCE in 34 and FOS in 20. Search both the short form and the full form when you look for a role."
      ],
      "chart": {
        "id": "rjtai20Abbr",
        "kind": "hbar",
        "label": "Listings with each abbreviation in the job title (whole index, 16 Nov to 4 Dec 2026)",
        "labels": [
          "HR",
          "BPO",
          "AR",
          "SEO",
          "QA",
          "BDE",
          "MIS",
          "RM",
          "UI/UX",
          "CRM",
          "CASA",
          "GET"
        ],
        "values": [
          2873,
          1321,
          425,
          372,
          361,
          336,
          250,
          210,
          205,
          192,
          133,
          131
        ],
        "unit": "listings"
      }
    },
    {
      "title": "Which abbreviations have two meanings?",
      "sub": "TSE, FSE, QA and SME change meaning by industry.",
      "paras": [
        "A few abbreviations stand for two different jobs. FSE is Field Sales Executive in sales and Field Service Engineer in technical service. TSE is Territory Sales Executive in sales and Technical Support Executive or Engineer in support. QA is Quality Analyst in a call centre, where you audit calls, and Quality Assurance in software, where you test products. SME is Subject Matter Expert in listings, though the same letters also mean small and medium enterprises in banking.",
        "The fix is simple: read the first three lines of the description. If it talks about leads, visits and targets, the title is a sales one. If it talks about tickets, installation or troubleshooting, it is a technical one. The table shows the most common titles exactly as employers wrote them, such as Business Development Executive (Bde) with 205 listings and Mis Executive with 82.",
        "The chart shows what the descriptions behind these titles say. Of the 5,764 listings with a full description, 35.4% mention freshers, 16.5% mention targets, 15.8% mention incentives and 11.1% mention night, rotational, US or UK shifts. These are mentions, not rules, but they tell you a lot: a short title can hide a target-based or shift-based job."
      ],
      "chart": {
        "id": "rjtai20Terms",
        "kind": "hbar",
        "label": "What the listings say about the job: share that mention each term (5,764 listings with a full description)",
        "labels": [
          "freshers",
          "targets",
          "incentives",
          "night, rotational, US or UK shifts",
          "immediate joining",
          "work from office",
          "a certificate",
          "PF, ESI or health insurance",
          "work from home",
          "a portfolio"
        ],
        "values": [
          35.4,
          16.5,
          15.8,
          11.1,
          10.9,
          10.8,
          8.3,
          7.0,
          6.1,
          5.1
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
            "Business Development Executive (Bde)",
            "205"
          ],
          [
            "Human Resources (Hr) Internship",
            "200"
          ],
          [
            "Hr Recruiter",
            "191"
          ],
          [
            "Hr Executive",
            "138"
          ],
          [
            "Hr Service Delivery Associate",
            "112"
          ],
          [
            "Hr Intern",
            "106"
          ],
          [
            "Mis Executive",
            "82"
          ],
          [
            "Gda Professional",
            "81"
          ],
          [
            "Bpo Executive",
            "78"
          ],
          [
            "Crm Executive",
            "62"
          ]
        ],
        "note": "Titles exactly as employers wrote them. 3,342 different employers posted these listings, and 11.2% of listings do not name the employer."
      }
    },
    {
      "title": "What do jobs with abbreviated titles pay?",
      "sub": "Only 36.0% of these jobs state pay, so read the numbers with care.",
      "paras": [
        "Of the 6,091 entry-level jobs with an abbreviation in the title, 2,194 state pay in rupees. That is 36.0%, so most listings tell you nothing about salary. Among those that do, the median top of the stated range is ₹3.8 lakh a year, and the middle half runs from ₹3 lakh to ₹4.8 lakh.",
        "The biggest bar is ₹3 to 5 lakh, with 1,226 listings, or 55.9% of those that state pay. Another 413 fall in ₹5 to 8 lakh, and 338 in ₹2 to 3 lakh. Remember what this number is: the top of the range a listing states, not what most hires are offered. Treat it as a ceiling when you plan.",
        "By abbreviation, the stated medians spread out. AR and CASA titles show ₹5 lakh a year, QA and BDE titles ₹4.2 lakh, BPO titles ₹3.8 lakh, MIS titles ₹3.4 lakh, and HR and SEO titles ₹3 lakh. For RM, UI/UX, GDA, KYC and the rarer ones, too few listings state pay to give a figure."
      ],
      "chart": {
        "id": "rjtai20Pay",
        "kind": "bar",
        "label": "Stated salary, top of range, per year (2,194 jobs that state pay in rupees)",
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
          125,
          338,
          1226,
          413,
          70,
          20,
          2
        ],
        "unit": "listings"
      }
    },
    {
      "title": "How do you read a job title full of abbreviations before you apply?",
      "sub": "Decode it, check the duties, then write to the right person.",
      "paras": [
        "Start by splitting the title into parts. A title like 'BDE, BPO, Night Shift' gives you the role (Business Development Executive), the setting (a Business Process Outsourcing firm) and a condition (shifts). Look up any part you do not know in the table above. Then read the description for the three things a title never tells you: what you do all day, whether there are targets, and what the pay is made of.",
        "Next, work out who runs that team. For BDE, BDM and BDO roles, it is the sales head or business head. For MIS roles, the MIS or reporting lead. For AR roles, the AR team lead or operations manager. For HR titles, the HR head. For GET roles, the plant head or the engineering manager. That person decides who gets interviewed.",
        "Then email them directly. Three lines are enough: who you are and the exact role you saw, one small piece of real work that fits it (an Excel report for MIS, a list of 10 leads you researched for BDE, a test case sheet for QA), and a clear ask for a short call. Follow up once after a few days, then stop.",
        "This is slow to do by hand, which is why most people skip it and apply in bulk instead. Stu does the slow parts: it finds jobs that fit you, finds who is hiring with a verified work email, and writes a short, personal email from your real work. Nothing goes out until you start a campaign."
      ]
    }
  ],
  "method": [
    "This report counts **7,253 listings** from the Studojo Jobs Index: active listings for India posted between 16 November and 4 December 2026, tagged entry-level or internship, as of our pull on 5 December 2026. A listing counts when its job title contains one of the abbreviations in the table (BDE, MIS, KYC, CASA, TSE and so on), by whole-word match.",
    "Pay: 2,194 of 6,091 entry-level listings (36.0%) state a salary in rupees and 86 of 1,162 internships (7.4%) state a stipend. We use the top of each stated range, per year for jobs and per month for internships, and leave out listings that state no pay or pay in another currency.",
    "Skills and terms are counted on the 5,764 listings (79.5%) whose description has at least 200 characters, by keyword match, so one listing can count for several skills (cloud and AI mentions that come from one large employer's standard company description are not counted). The listings come from job boards (Naukri, Shine, LinkedIn, Internshala) and company career pages; the same opening posted in two places can appear twice, and listings that closed before 5 December are not counted.",
    "The sources the index reads change from month to month, so compare shares between editions, not counts. Studojo builds this index for Stu, its AI career agent, to match people to jobs and find who is hiring. The report describes listings, not hires, and 19 days of data is not a trend."
  ],
  "faq": [
    {
      "q": "What is the full form of BDE, MIS and GET in job titles?",
      "a": "BDE is Business Development Executive, MIS is Management Information System and GET is Graduate Engineer Trainee. In the listings we track, BDE appears in 336 titles, MIS in 250 and GET in 131. BDE is a sales role, MIS is reporting work, and GET is an entry role for engineering graduates."
    },
    {
      "q": "Where can I find a job abbreviations list with full forms?",
      "a": "The table in this report is a job abbreviations list built from real fresher listings, with 23 short forms and their full forms. It covers HR, BPO, AR, SEO, QA, BDE, MIS, RM, UI/UX, CRM, CASA, GET, BDM, GDA, KYC, SME, BDO, CCE, FOS, KPO, TL, NBFC and FSE. Each row shows how many titles use it."
    },
    {
      "q": "What is the full form of AR in AR caller jobs?",
      "a": "AR stands for Accounts Receivable. An AR caller follows up on unpaid medical insurance claims, usually for US healthcare clients. AR appears in 425 job titles in the listings we track, and those that state pay show a median top of range of ₹5 lakh a year."
    },
    {
      "q": "What does CASA mean in a bank job title?",
      "a": "CASA stands for Current Account Savings Account. A CASA role is a bank sales job where you open new current and savings accounts. It appears in 133 job titles, with a median stated top of range of ₹5 lakh a year among those that state pay."
    },
    {
      "q": "Does FSE mean Field Sales Executive or Field Service Engineer?",
      "a": "It can mean either. FSE is Field Sales Executive in sales listings and Field Service Engineer in technical ones, and it appears in only 12 titles in the listings we track. Read the description: leads and targets mean sales, installation and repair mean service."
    },
    {
      "q": "Which job designation full form should a fresher know first?",
      "a": "Learn HR and BPO first, because they are the most common: 2,873 and 1,321 titles. Then learn the ones for your degree: BDE, RM and CASA for commerce and management graduates, GET and QA for engineers, MIS for anyone good with Excel."
    }
  ],
  "takeaway": {
    "sub": "Decode the letters, then go past the title.",
    "items": [
      [
        "Learn the big two",
        "HR sits in 2,873 titles and BPO in 1,321. Most abbreviated fresher titles use one of them."
      ],
      [
        "Check for double meanings",
        "FSE, TSE, QA and SME each stand for two different jobs. The description settles it."
      ],
      [
        "Search both forms",
        "Search 'BDE' and 'Business Development Executive'. Employers use both, and one search misses the other."
      ],
      [
        "Do not trust the title on pay",
        "Only 36.0% of these jobs state pay, and the figure is the top of the range."
      ],
      [
        "Email the team lead",
        "Once you know what the title means, write three lines to the person who runs that team and follow up once."
      ]
    ]
  },
  "related": [
    {
      "slug": "most-common-entry-level-jobs-india-2026",
      "kicker": "Data",
      "title": "Most Common Jobs for Freshers 2026"
    },
    {
      "slug": "hr-email-and-phone-in-job-listings-2026",
      "kicker": "Data",
      "title": "Jobs With HR Contact Number 2026"
    },
    {
      "slug": "studojo-jobs-index-december-2026",
      "kicker": "Index",
      "title": "Studojo Jobs Index, December 2026"
    }
  ],
  "dataset": {
    "name": "Studojo Jobs Index, 16 November to 4 December 2026: Job Title Abbreviations and Full Forms 2026",
    "description": "7,253 active entry-level and internship listings for India posted 16 November to 4 December 2026 (job titles that use an abbreviation), with stated pay, locations, skills mentioned and posting days, from the Studojo Jobs Index.",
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
      <StuCta via="report-job-title-abbreviations-india-2026" place="report-end" size="card" title={"Know what the title means, but not who to write to?"} line={"Tell Stu the role, the city and the pay you want. Stu finds jobs that fit you and who is hiring, and writes a short, personal email to them from your real work."} />
    </DataReport>
  );
}
