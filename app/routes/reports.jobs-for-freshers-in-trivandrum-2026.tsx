import { StuCta } from "~/components/site-b2c/StuCta";
import { DataReport, dataReportMeta, type DataReportContent } from "~/components/reports/DataReport";

// SEO-DEC (5 Dec 2026): a data report from the Studojo Jobs Index (India listings posted 16 November to 4 December 2026).
// The numbers come from the index pull of 5 Dec; the words passed the bulk content gate (no invented numbers, no retired claims).
const R: DataReportContent = {
  "slug": "jobs-for-freshers-in-trivandrum-2026",
  "title": "Jobs for Freshers in Trivandrum 2026: Tech, Banks and a ₹5 Lakh Median",
  "short": "Jobs for Freshers in Trivandrum 2026",
  "description": "Jobs for freshers in Trivandrum (Thiruvananthapuram): 392 listings, a stated median of ₹5 lakh a year, and only 28.3% of jobs state pay. Roles and skills.",
  "keywords": "jobs for freshers in trivandrum, fresher jobs in trivandrum, jobs in trivandrum for freshers 2026, trivandrum jobs salary for freshers, internships in trivandrum",
  "h1": "Jobs for Freshers in Trivandrum:",
  "h1em": "What 392 Listings Pay and Ask",
  "sub": "Thiruvananthapuram, widely called Trivandrum, had 392 entry-level and internship listings posted between 16 November and 4 December 2026. The stated median pay is ₹5 lakh a year, above the ₹3.6 lakh index median, but only 100 jobs state pay.",
  "published": "2026-12-05",
  "scope": "Trivandrum · freshers and interns",
  "findings": [
    "**Jobs for freshers in Trivandrum** pay more on paper: the stated median is ₹5 lakh a year against ₹3.6 lakh across the index, and 16.0% of stated pay sits at ₹12 to 20 lakh.",
    "**Only 100 of 353 jobs (28.3%) state pay**, and none of the 39 internships state a stipend, so the median rests on a small group.",
    "**Banking and sales lead the role groups**: relationship manager (20), business development (18) and field sales (14), with HR at 13 and electrical and electronics engineer at 9.",
    "**Tech skills show up more than usual**: cloud is mentioned in 6.9% of descriptions against 3.4% across the index, and Python in 3.8% against 3.1%.",
    "**Email the team lead, the branch manager or the department head** with one piece of proof. Stu finds who hires, verifies their work email and writes a draft for you to send."
  ],
  "stats": [
    {
      "num": "392",
      "label": "Entry-level jobs and internships listed in Trivandrum, 16 Nov to 4 Dec 2026",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "₹5 lakh",
      "label": "Median stated pay a year, from the 100 jobs that state it (28.3%)",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "11.3%",
      "label": "Of listings with a full description ask for Excel",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    }
  ],
  "sections": [
    {
      "title": "What roles do jobs for freshers in Trivandrum cover?",
      "sub": "Role groups across 392 Thiruvananthapuram listings, matched on the job title.",
      "paras": [
        "Jobs for freshers in Trivandrum spread across many small groups. Relationship manager leads with 20 listings (5.1%), business development has 18 (4.6%), field sales 14 (3.6%) and HR 13 (3.3%). Electrical and electronics engineer and hotel and hospitality have 9 each, and retail sales, teaching and delivery have 8 each. No single group passes 5.1% of the city, so there is no one obvious track to follow.",
        "Some of the tech titles posted in Thiruvananthapuram, such as Product Designer and Technical Support Engineer, do not show up in these top groups at all. That matters in a city with Technopark at Kazhakoottam: the role table shows the sales and service volume well, while the skills and pay sections show the tech side more clearly. Read the three together before you decide where to aim.",
        "The mix is 353 jobs and 39 internships, so 9.9% of Trivandrum listings are internships, under the 14.3% across the index. Many listings name more than one city: 44 also name Chennai, 23 name Kochi and 26 name Dubai, a reminder that some posts recruit in Kerala for jobs in the Gulf. A title can fall into more than one role group, so the shares overlap."
      ],
      "chart": {
        "id": "rjffit245Mix",
        "kind": "doughnut",
        "label": "Full-time entry-level jobs vs internships (Studojo Jobs Index, 16 Nov to 4 Dec 2026, n=392)",
        "labels": [
          "Entry-level jobs",
          "Internships"
        ],
        "values": [
          353,
          39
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
            "relationship manager",
            "20",
            "5.1%"
          ],
          [
            "business development",
            "18",
            "4.6%"
          ],
          [
            "field sales",
            "14",
            "3.6%"
          ],
          [
            "HR",
            "13",
            "3.3%"
          ],
          [
            "electrical and electronics engineer",
            "9",
            "2.3%"
          ],
          [
            "hotel and hospitality",
            "9",
            "2.3%"
          ],
          [
            "retail sales",
            "8",
            "2.0%"
          ],
          [
            "teaching",
            "8",
            "2.0%"
          ],
          [
            "delivery",
            "8",
            "2.0%"
          ],
          [
            "accountant",
            "7",
            "1.8%"
          ],
          [
            "marketing (general)",
            "7",
            "1.8%"
          ],
          [
            "admin executive",
            "7",
            "1.8%"
          ]
        ],
        "note": "Role groups are matched on the job title; a title can match more than one group, and many titles (associate, executive, trainee) match none."
      },
      "callout": "**Internships:** 39 of 392 listings, and none of them state a stipend."
    },
    {
      "title": "Which titles top the Trivandrum list, and which need care?",
      "sub": "Titles as written by employers, plus the terms in the descriptions.",
      "paras": [
        "An oil and gas sales trainee title is the most posted with 5 listings, and a bank's business development associate title has 4. Business Development Associate, Junior Associate AR, Sales Officer, Technical Support Engineer, Product Designer and Part Time Trainee Crew Member have 3 each, and a junior AI engineer title has 2. AR in titles like this usually means accounts receivable, a back office finance role.",
        "One title needs care: a food delivery job in Dubai and the Gulf, posted 3 times with a Trivandrum location. Overseas jobs can be real, but check that the recruiting agent is registered on the government's eMigrate portal before you share documents, and never pay to apply. None of the 346 full descriptions here mention a registration, training or deposit fee, which is good, but check every time.",
        "The 392 listings come from 224 different employers; the top 10 hold 22.2% and 6.9% hide the employer. In the descriptions, 25.1% say freshers, 17.1% mention targets, 9.8% incentives and 8.1% PF, ESI or health insurance. Work from office and hybrid are rare mentions at 2.3% each, and only 6 listings carry a remote flag."
      ],
      "chart": {
        "id": "rjffit245Terms",
        "kind": "hbar",
        "label": "What the listings say about the job: share that mention each term (346 listings with a full description)",
        "labels": [
          "freshers",
          "targets",
          "incentives",
          "PF, ESI or health insurance",
          "a certificate",
          "a portfolio",
          "a two-wheeler or driving licence",
          "night, rotational, US or UK shifts",
          "work from office",
          "hybrid"
        ],
        "values": [
          25.1,
          17.1,
          9.8,
          8.1,
          6.1,
          6.1,
          5.2,
          2.9,
          2.3,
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
            "Oil And Gas Sales Trainee Thiruvananthapuram",
            "5"
          ],
          [
            "Business Development Associate",
            "3"
          ],
          [
            "Junior Associate Ar",
            "3"
          ],
          [
            "Sales Officer",
            "3"
          ],
          [
            "Technical Support Engineer",
            "3"
          ],
          [
            "Product Designer",
            "3"
          ],
          [
            "Part Time Trainee Crew Member",
            "3"
          ],
          [
            "Ai Solutions Architect - Junior Ai Engineer",
            "2"
          ],
          [
            "Machine Operator Fresher Jobs In Dubai / Uae / Gulf",
            "2"
          ],
          [
            "Great Opportunity For Freshers As 'International Business Manager'",
            "2"
          ]
        ],
        "note": "Titles exactly as employers wrote them. 224 different employers posted these listings, and 6.9% of listings do not name the employer. Titles that name an employer are left out."
      }
    },
    {
      "title": "Is fresher pay in Trivandrum really higher?",
      "sub": "Stated pay only: 100 jobs, top of the range, per year.",
      "paras": [
        "Trivandrum jobs pay freshers a stated median of ₹5 lakh a year, above the ₹3.6 lakh index median, with the middle half between ₹3.5 lakh and ₹8 lakh. But only 100 of 353 jobs state pay, 28.3%, so more than seven in ten listings leave you to ask. The median describes the minority that say it, not every job in the city.",
        "The bands lean high. The ₹5 to 8 lakh band is the biggest with 31 listings (31.0%), ₹3 to 5 lakh has 29, and 16 listings (16.0%) state ₹12 to 20 lakh, against 1.0% across the index. Another 10 sit at ₹8 to 12 lakh. At the low end, only 3 state under ₹2 lakh and 11 sit between ₹2 and 3 lakh.",
        "Read that top band carefully. Sixteen listings are a small group, and each figure is the top of a stated range, not the offer you will get. None of the 39 internships state a stipend. If pay matters to your decision, and it should, ask for the range in your first conversation rather than after the interview rounds."
      ],
      "chart": {
        "id": "rjffit245Pay",
        "kind": "bar",
        "label": "Stated salary, top of range, per year (100 jobs that state pay in rupees)",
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
          3,
          11,
          29,
          31,
          10,
          16,
          0
        ],
        "unit": "listings"
      },
      "callout": "**Small base:** the ₹5 lakh median comes from 100 jobs, so treat it as a guide, not a promise."
    },
    {
      "title": "Which skills do Thiruvananthapuram employers ask freshers for?",
      "sub": "Share of the 346 full descriptions that mention each skill.",
      "paras": [
        "Communication skills appear in 62.1% of descriptions, above the 58.1% index share, and English in 20.5%. Excel follows at 11.3%, CRM tools at 7.2% and cloud at 6.9%, about twice the 3.4% across the index. Social media sits at 6.6%, and calling or telecalling and negotiation are both low at 5.5%, so phone-heavy sales is a smaller part of the picture here.",
        "The tech thread is small but clear: Python in 3.8%, JavaScript, React or Node in 2.9%, SQL in 2.6% and ChatGPT or AI tools in 2.6%. BTech, BE or computer science is mentioned in 7.5% of descriptions, a touch above the 7.3% index share. If you are a BTech fresher aiming for Technopark, one GitHub project you can explain is worth more than a list of courses.",
        "Malayalam is mentioned in 3.5% of descriptions, against 0.8% across the index, Hindi in 3.8% and Tamil in 0.9%. For banking, retail and field roles, Malayalam is worth putting in your first line. We found these listings on Naukri (40.3%), LinkedIn (21.4%), company career sites and ATS pages (18.9%), Shine (17.3%) and Internshala (2.0%)."
      ],
      "chart": {
        "id": "rjffit245Skills",
        "kind": "hbar",
        "label": "Share of listings that mention each skill (346 listings with a full description)",
        "labels": [
          "communication skills",
          "English",
          "Excel",
          "CRM tools (Salesforce, HubSpot or similar)",
          "cloud (AWS, Azure, GCP)",
          "social media",
          "calling or telecalling",
          "negotiation",
          "Python",
          "Hindi"
        ],
        "values": [
          62.1,
          20.5,
          11.3,
          7.2,
          6.9,
          6.6,
          5.5,
          5.5,
          3.8,
          3.8
        ],
        "unit": "%"
      }
    },
    {
      "title": "How do you get a job in Trivandrum as a fresher?",
      "sub": "Who to email, what to send, and when to send it.",
      "paras": [
        "For tech roles at Technopark, write to the engineering manager or the team lead for the product you want to work on, not the careers inbox. For relationship manager and business development titles, write to the branch manager or the area sales manager. For electrical and electronics roles, the project or maintenance manager. For teaching roles, the principal or the head of department. For hotel roles, the department head.",
        "Include one piece of real work. For tech, a small project on GitHub with a short readme on what you built and why. For design, two screens you redesigned with one line on the problem each solves. For sales and banking, a one-page note on three customers you would call first and what you would offer them. An average opening draws about 242 applications (Business Insider data via The Interview Guys, April 2026), so one named reader beats a portal click.",
        "Your email needs three lines: who you are, what the attachment shows, what role you want. Follow up once if it goes unanswered. Thursday is the busiest posting day for Trivandrum, 114 listings or 29.1%, so a Thursday or Friday note meets fresh openings. Only 5.8% of descriptions include an email address, so finding the right person is the slow part. Stu does that: it finds who is hiring, verifies their work email and writes the note, and it sends from your own inbox only when you start a campaign."
      ]
    }
  ],
  "method": [
    "This report counts **392 listings** from the Studojo Jobs Index: active listings for India posted between 16 November and 4 December 2026, tagged entry-level or internship, as of our pull on 5 December 2026. A listing counts for Trivandrum when it names Thiruvananthapuram as a location; a listing can name more than one city.",
    "Pay: 100 of 353 entry-level listings (28.3%) state a salary in rupees and 0 of 39 internships (0.0%) state a stipend. We use the top of each stated range, per year for jobs and per month for internships, and leave out listings that state no pay or pay in another currency.",
    "Skills and terms are counted on the 346 listings (88.3%) whose description has at least 200 characters, by keyword match, so one listing can count for several skills (cloud and AI mentions that come from one large employer's standard company description are not counted). The listings come from job boards (Naukri, LinkedIn, Shine, Internshala) and company career pages; the same opening posted in two places can appear twice, and listings that closed before 5 December are not counted.",
    "The sources the index reads change from month to month, so compare shares between editions, not counts. Studojo builds this index for Stu, its AI career agent, to match people to jobs and find who is hiring. The report describes listings, not hires, and 19 days of data is not a trend."
  ],
  "faq": [
    {
      "q": "What are the most common fresher jobs in Trivandrum?",
      "a": "Relationship manager leads with 20 of 392 listings, then business development (18), field sales (14) and HR (13). Electrical and electronics engineer and hotel and hospitality have 9 each."
    },
    {
      "q": "How much do freshers earn in Trivandrum?",
      "a": "Freshers in Trivandrum see a stated median of ₹5 lakh a year, and the middle half runs from ₹3.5 lakh to ₹8 lakh. Only 100 jobs (28.3%) state pay, so treat it as a guide and ask for the range."
    },
    {
      "q": "Do internships in Trivandrum pay a stipend?",
      "a": "None of the 39 internships in Trivandrum state one. Internships are 9.9% of the 392 listings, so ask about pay before you accept."
    },
    {
      "q": "Are there IT jobs for freshers in Thiruvananthapuram?",
      "a": "Yes, but they are a small slice. Titles include Technical Support Engineer, Product Designer and a junior AI engineer role, and cloud is mentioned in 6.9% of descriptions. Most listings are still sales, banking and service roles."
    },
    {
      "q": "Should I trust Trivandrum listings for jobs in Dubai?",
      "a": "Check them carefully. 26 Trivandrum listings also name Dubai. Confirm the recruiting agent is registered on the government's eMigrate portal and never pay a fee to apply."
    },
    {
      "q": "Can I work from home in jobs in Trivandrum for freshers in 2026?",
      "a": "Rarely. Just 6 listings (1.5%) are flagged remote, work from home appears in 1.7% of descriptions and hybrid in 2.3%."
    }
  ],
  "takeaway": {
    "sub": "What 392 Trivandrum listings say.",
    "items": [
      [
        "Pay runs higher",
        "Stated median ₹5 lakh a year, above the ₹3.6 lakh index median."
      ],
      [
        "Few state it",
        "Only 28.3% of jobs state pay, and no internship states a stipend."
      ],
      [
        "Sales and banking lead",
        "Relationship manager, business development and field sales are the top groups."
      ],
      [
        "Tech is a real thread",
        "Cloud appears in 6.9% of descriptions, about twice the index share."
      ],
      [
        "Check Gulf postings",
        "Some listings recruit for Dubai; check the agent and never pay a fee."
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
    "name": "Studojo Jobs Index, 16 November to 4 December 2026: Jobs for Freshers in Trivandrum 2026",
    "description": "392 active entry-level and internship listings for India posted 16 November to 4 December 2026 (Trivandrum), with stated pay, locations, skills mentioned and posting days, from the Studojo Jobs Index.",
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
      <StuCta via="report-jobs-for-freshers-in-trivandrum-2026" place="report-end" size="card" title={"Want to reach the people hiring in Trivandrum?"} line={"Tell Stu what you want in Thiruvananthapuram: the role and the pay. Stu finds who is hiring, verifies their work email and writes a short note from your real work, sent from your own inbox when you start a campaign."} />
    </DataReport>
  );
}
