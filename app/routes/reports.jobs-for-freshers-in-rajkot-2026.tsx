import { StuCta } from "~/components/site-b2c/StuCta";
import { DataReport, dataReportMeta, type DataReportContent } from "~/components/reports/DataReport";

// SEO-DEC (5 Dec 2026): a data report from the Studojo Jobs Index (India listings posted 16 November to 4 December 2026).
// The numbers come from the index pull of 5 Dec; the words passed the bulk content gate (no invented numbers, no retired claims).
const R: DataReportContent = {
  "slug": "jobs-for-freshers-in-rajkot-2026",
  "title": "Jobs for Freshers in Rajkot 2026: Sales, Accounts and Factory Roles",
  "short": "Jobs for Freshers in Rajkot 2026",
  "description": "Jobs for freshers in Rajkot: 399 listings from 270 employers, field sales leads at 7.8%, and stated pay has a median of ₹3.6 lakh a year. Roles, pay, skills.",
  "keywords": "jobs for freshers in rajkot, fresher jobs in rajkot, jobs in rajkot for freshers 2026, rajkot jobs salary for freshers, internships in rajkot",
  "h1": "Jobs for Freshers in Rajkot:",
  "h1em": "270 Employers, 399 Listings",
  "sub": "Rajkot had 399 entry-level and internship listings posted between 16 November and 4 December 2026, from 270 different employers. Field sales (7.8%) and relationship manager roles (7.5%) lead, and the stated median pay is ₹3.6 lakh a year, level with the index.",
  "published": "2026-12-05",
  "scope": "Rajkot · freshers and interns",
  "findings": [
    "**Jobs for freshers in Rajkot** are spread thin: 399 listings from 270 different employers, and the top 10 employers hold just 14.0% of them, so you are mostly writing to small and mid-sized firms.",
    "**Field sales (31) and relationship manager (30)** are the biggest role groups, with HR (19), sales officer (13) and accountant (12) next.",
    "The stated median is **₹3.6 lakh a year**, the same as the index median, from 126 jobs that state pay (34.4%), and 22.2% of those state ₹5 to 8 lakh.",
    "**Rajkot listings put an email in the text more often**: 9.9% of full descriptions include one, against 7.3% across the index, and Gujarati is mentioned in 3.5% against 0.6%.",
    "**Write to the owner, the sales head or the accounts head** with one small piece of proof. Stu finds the person who hires and verifies the work email, and nothing is sent until you start a campaign."
  ],
  "stats": [
    {
      "num": "399",
      "label": "Entry-level jobs and internships listed in Rajkot, 16 Nov to 4 Dec 2026",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "₹3.6 lakh",
      "label": "Median stated pay a year, from the 126 jobs that state it (34.4%)",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "13.5%",
      "label": "Of listings with a full description ask for Excel",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    }
  ],
  "sections": [
    {
      "title": "Which roles make up jobs for freshers in Rajkot?",
      "sub": "Role groups across 399 listings, matched on the job title.",
      "paras": [
        "Jobs for freshers in Rajkot lean toward selling. Field sales has 31 listings (7.8%), relationship manager 30 (7.5%), sales officer 13 (3.3%) and retail sales 11 (2.8%). Add marketing (10) and business development (8) and the biggest track in the city is clear: getting out, meeting customers and closing. If you are comfortable on the road, Rajkot has more room for you than any other kind of work.",
        "The second track is the back of the business. HR has 19 listings (4.8%), accountant 12 (3.0%), admin executive 10 and recruiter and talent acquisition 9. The third is the plant: mechanical engineer has 9 listings and electrical and electronics engineer 7, which fits a city known for engineering units in industrial areas such as Aji GIDC, Metoda and Shapar.",
        "The mix is 366 jobs and 33 internships, so 8.3% of Rajkot listings are internships, well under the 14.3% across the index. Many posts are Gujarat-wide: 84 of the Rajkot listings also name Ahmedabad, 59 name Surat, 50 Vadodara and 40 Jamnagar. Role groups come from job titles, so generic titles like executive or trainee sit outside the table."
      ],
      "chart": {
        "id": "rjffir243Mix",
        "kind": "doughnut",
        "label": "Full-time entry-level jobs vs internships (Studojo Jobs Index, 16 Nov to 4 Dec 2026, n=399)",
        "labels": [
          "Entry-level jobs",
          "Internships"
        ],
        "values": [
          366,
          33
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
            "field sales",
            "31",
            "7.8%"
          ],
          [
            "relationship manager",
            "30",
            "7.5%"
          ],
          [
            "HR",
            "19",
            "4.8%"
          ],
          [
            "sales officer",
            "13",
            "3.3%"
          ],
          [
            "accountant",
            "12",
            "3.0%"
          ],
          [
            "retail sales",
            "11",
            "2.8%"
          ],
          [
            "marketing (general)",
            "10",
            "2.5%"
          ],
          [
            "admin executive",
            "10",
            "2.5%"
          ],
          [
            "mechanical engineer",
            "9",
            "2.3%"
          ],
          [
            "recruiter and talent acquisition",
            "9",
            "2.3%"
          ],
          [
            "business development",
            "8",
            "2.0%"
          ],
          [
            "electrical and electronics engineer",
            "7",
            "1.8%"
          ]
        ],
        "note": "Role groups are matched on the job title; a title can match more than one group, and many titles (associate, executive, trainee) match none."
      },
      "callout": "**Few internships:** 33 of 399 Rajkot listings, 8.3%, so a direct email matters more if you want one."
    },
    {
      "title": "What do Rajkot employers call their fresher jobs?",
      "sub": "Titles as written, and the terms inside the descriptions.",
      "paras": [
        "Sales Executive and Relationship Manager lead with 6 listings each. Accountant, Field Sales Executive and Assistant Professor have 5 each, and a second assistant professor title, tied to a civic body in another Gujarat city, adds 5 more. Security Guard, Telecaller, Interior Designer and an oil and gas sales trainee title have 4 each. No title passes 6, which shows how scattered Rajkot listings are.",
        "That scatter shows in the employer count too: 270 different employers for 399 listings, with the top 10 holding 14.0%. Only 7.3% of listings hide the employer, under the 8.9% across the index. In a smaller firm, the person who reads your email is often the person who decides, which makes a direct note more useful here than in a city of big recruiters.",
        "Of the 342 listings with a full description, 24.3% mention targets and 23.7% say freshers. Work from office appears in 8.8%, PF, ESI or health insurance in 7.9%, a portfolio in 6.7% and a certificate in 5.8%. Incentives are mentioned in only 5.6%, half the 11.2% across the index, so ask how a sales role's variable pay works before you sign anything."
      ],
      "chart": {
        "id": "rjffir243Terms",
        "kind": "hbar",
        "label": "What the listings say about the job: share that mention each term (342 listings with a full description)",
        "labels": [
          "targets",
          "freshers",
          "work from office",
          "PF, ESI or health insurance",
          "a portfolio",
          "a certificate",
          "incentives",
          "work from home",
          "a two-wheeler or driving licence",
          "immediate joining"
        ],
        "values": [
          24.3,
          23.7,
          8.8,
          7.9,
          6.7,
          5.8,
          5.6,
          2.6,
          2.3,
          2.0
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
            "Sales Executive",
            "6"
          ],
          [
            "Relationship Manager",
            "6"
          ],
          [
            "Accountant",
            "5"
          ],
          [
            "Field Sales Executive",
            "5"
          ],
          [
            "Assistant Professor",
            "5"
          ],
          [
            "Assistant Professor Surat Municipal Corporation",
            "5"
          ],
          [
            "Security Guard",
            "4"
          ],
          [
            "Oil And Gas Sales Trainee Rajkot",
            "4"
          ],
          [
            "Telecaller",
            "4"
          ],
          [
            "Interior Designer",
            "4"
          ]
        ],
        "note": "Titles exactly as employers wrote them. 270 different employers posted these listings, and 7.3% of listings do not name the employer."
      }
    },
    {
      "title": "How much does a fresher job in Rajkot pay?",
      "sub": "Stated pay only: 126 jobs, top of the range, per year.",
      "paras": [
        "Rajkot jobs pay freshers a stated median of ₹3.6 lakh a year, level with the ₹3.6 lakh index median. The middle half runs from ₹2.6 lakh to ₹5 lakh. Of 366 jobs, 126 state pay, 34.4%, a little better than the 30.5% across the index, but it still means about two in three Rajkot listings make you ask for the number.",
        "The ₹3 to 5 lakh band is the biggest with 56 listings (44.4%), and ₹5 to 8 lakh is a strong second with 28 (22.2%). At the low end, 14 listings (11.1%) state under ₹2 lakh, above the 8.2% across the index, and 21 (16.7%) sit between ₹2 and 3 lakh. Only 7 listings go past ₹8 lakh, so the upper end is thin.",
        "Internship stipends are scarce. Of 33 internships, 7 state one, with a median of ₹16,667 a month: 3 between ₹5,000 and ₹10,000, 2 between ₹10,000 and ₹20,000 and 2 between ₹20,000 and ₹40,000. Seven listings are too few to set your expectations, so raise it yourself. Remember that every figure here is the top of a stated range, not the number on your offer."
      ],
      "chart": {
        "id": "rjffir243Pay",
        "kind": "bar",
        "label": "Stated salary, top of range, per year (126 jobs that state pay in rupees)",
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
          14,
          21,
          56,
          28,
          4,
          1,
          2
        ],
        "unit": "listings"
      },
      "callout": "**Low end:** 11.1% of stated Rajkot pay is under ₹2 lakh a year, so check the figure before you travel for an interview."
    },
    {
      "title": "Which skills help a fresher in Rajkot: Excel, GST or Gujarati?",
      "sub": "Share of the 342 full descriptions that mention each skill.",
      "paras": [
        "Communication skills top the list at 54.7%, a little under the 58.1% index share. English follows at 17.0%, Excel at 13.5%, negotiation at 10.5% and CRM tools at 9.9%. Calling or telecalling is low at 3.8%, against 10.4% across the index, so Rajkot sales work looks more like visits and meetings than a phone queue. Social media is mentioned in 5.0%.",
        "The accounts thread is visible. GST appears in 2.9% of descriptions and Tally in 1.8%, small but real, and BCom is mentioned in 4.4% against 2.6% index-wide. If you are a BCom fresher, an accountant title that asks for GST and Tally is a realistic first job here. On the tech side, cloud shows up in 2.9% and Python in 2.0%.",
        "Gujarati is mentioned in 3.5% of descriptions, against 0.6% across the index, and Hindi in 6.1%. Few listings demand it, but if you speak Gujarati, put it in your first line for field sales and relationship manager roles. The listings were found on Naukri (43.9%), company career sites and ATS pages (22.1%), LinkedIn (20.8%), Shine (9.8%) and Internshala (3.5%)."
      ],
      "chart": {
        "id": "rjffir243Skills",
        "kind": "hbar",
        "label": "Share of listings that mention each skill (342 listings with a full description)",
        "labels": [
          "communication skills",
          "English",
          "Excel",
          "negotiation",
          "CRM tools (Salesforce, HubSpot or similar)",
          "Hindi",
          "social media",
          "calling or telecalling",
          "GST",
          "cloud (AWS, Azure, GCP)"
        ],
        "values": [
          54.7,
          17.0,
          13.5,
          10.5,
          9.9,
          6.1,
          5.0,
          3.8,
          2.9,
          2.9
        ],
        "unit": "%"
      }
    },
    {
      "title": "How do you get a job in Rajkot as a fresher?",
      "sub": "Small firms, direct emails, one follow-up.",
      "paras": [
        "In a city of small and mid-sized employers, write to the person at the top of the team. For field sales and sales officer roles, email the sales head, or the owner in a smaller firm. For relationship manager roles, the branch manager. For accountant roles, the accounts head. For mechanical and electrical roles in the GIDC estates, the plant manager or production head. For HR roles, the HR head.",
        "Attach one piece of real work. For accounts, a sample GST summary or a Tally ledger you prepared in training, with the figures changed. For sales, a one-page list of ten local dealers or shops you would visit first and why. For plant roles, a photo and two lines on a project from your diploma or degree. An average opening draws about 242 applications (Business Insider data via The Interview Guys, April 2026), so a named reader matters.",
        "Keep it to three lines, and read the listing first, since 9.9% of Rajkot descriptions carry an email address. Follow up once. Rajkot listings also go up on weekends more than the index does, 9.3% on Saturday and 7.3% on Sunday against 6.0% and 3.7%, so check again on Monday morning. Stu can do the searching for you: it finds the decision maker, verifies the work email and drafts a short note, then sends from your own inbox once you start a campaign."
      ]
    }
  ],
  "method": [
    "This report counts **399 listings** from the Studojo Jobs Index: active listings for India posted between 16 November and 4 December 2026, tagged entry-level or internship, as of our pull on 5 December 2026. A listing counts for Rajkot when it names Rajkot as a location; a listing can name more than one city.",
    "Pay: 126 of 366 entry-level listings (34.4%) state a salary in rupees and 7 of 33 internships (21.2%) state a stipend. We use the top of each stated range, per year for jobs and per month for internships, and leave out listings that state no pay or pay in another currency.",
    "Skills and terms are counted on the 342 listings (85.7%) whose description has at least 200 characters, by keyword match, so one listing can count for several skills (cloud and AI mentions that come from one large employer's standard company description are not counted). The listings come from job boards (Naukri, LinkedIn, Shine, Internshala) and company career pages; the same opening posted in two places can appear twice, and listings that closed before 5 December are not counted.",
    "The sources the index reads change from month to month, so compare shares between editions, not counts. Studojo builds this index for Stu, its AI career agent, to match people to jobs and find who is hiring. The report describes listings, not hires, and 19 days of data is not a trend."
  ],
  "faq": [
    {
      "q": "Which fresher jobs in Rajkot are easiest to find?",
      "a": "Sales roles. Field sales has 31 listings, relationship manager 30, sales officer 13 and retail sales 11, out of 399. HR (19) and accountant (12) are the next most common groups."
    },
    {
      "q": "What is the average salary for freshers in Rajkot?",
      "a": "The stated median is ₹3.6 lakh a year, from 126 jobs that state pay. The middle half sits between ₹2.6 lakh and ₹5 lakh, and 11.1% of stated pay is under ₹2 lakh."
    },
    {
      "q": "How many internships in Rajkot state a stipend?",
      "a": "Only 7. Rajkot has 33 internships among 399 listings, 8.3%, and the 7 that state a stipend have a median of ₹16,667 a month. That is too few to call a rate, so ask."
    },
    {
      "q": "Are there accountant jobs for BCom freshers in Rajkot?",
      "a": "Yes. Accountant has 12 listings, BCom is mentioned in 4.4% of descriptions and GST in 2.9%. Bring proof that you can work in Tally and prepare a GST summary."
    },
    {
      "q": "Do I need Gujarati for jobs in Rajkot for freshers in 2026?",
      "a": "Not usually by name: 3.5% of descriptions mention Gujarati, against 17.0% for English. It still helps in field sales and banking, so say it in your email if you speak it."
    },
    {
      "q": "Are remote jobs common in Rajkot?",
      "a": "Rarely. Only 9 listings carry a remote flag (2.3%), and 2.6% of descriptions mention work from home, while 8.8% say work from office."
    }
  ],
  "takeaway": {
    "sub": "What 399 Rajkot listings say about getting hired there.",
    "items": [
      [
        "Many small employers",
        "270 employers posted 399 listings, and the top 10 hold only 14.0%."
      ],
      [
        "Sales leads",
        "Field sales (31) and relationship manager (30) are the two biggest role groups."
      ],
      [
        "Pay matches the index",
        "Stated median ₹3.6 lakh a year, with 22.2% of stated pay at ₹5 to 8 lakh."
      ],
      [
        "Look for the email",
        "9.9% of descriptions include one, above the 7.3% index share."
      ],
      [
        "Write to the decider",
        "Email the owner, sales head or accounts head with one proof of work, then follow up once."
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
    "name": "Studojo Jobs Index, 16 November to 4 December 2026: Jobs for Freshers in Rajkot 2026",
    "description": "399 active entry-level and internship listings for India posted 16 November to 4 December 2026 (Rajkot), with stated pay, locations, skills mentioned and posting days, from the Studojo Jobs Index.",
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
      <StuCta via="report-jobs-for-freshers-in-rajkot-2026" place="report-end" size="card" title={"Want to reach the person who hires in Rajkot?"} line={"Start with one short call: tell Stu the role, the city and the pay you want. Stu finds the person who decides, verifies their work email and drafts a personal note, sent from your own inbox when you start a campaign."} />
    </DataReport>
  );
}
