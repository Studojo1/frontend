import { StuCta } from "~/components/site-b2c/StuCta";
import { DataReport, dataReportMeta, type DataReportContent } from "~/components/reports/DataReport";

// SEO-W2 (9 Dec 2026): a data report from the Studojo Jobs Index (India listings posted 16 November to 4 December 2026).
// The numbers come from the index pull of 5 Dec; the words passed the bulk content gate (no invented numbers, no retired claims).
const R: DataReportContent = {
  "slug": "hr-email-and-phone-in-job-listings-2026",
  "title": "Jobs With HR Contact Number: Which Listings Share a Phone or Email, 2026",
  "short": "Jobs With HR Contact Number 2026",
  "description": "Jobs with HR contact number or email: 13,055 fresher listings include one. AR caller roles lead, with 35.6% giving a phone number. How to use it safely.",
  "keywords": "jobs with hr contact number, job listings with hr email, hr contact details for jobs, which jobs share hr number",
  "h1": "Jobs With HR Contact Number or Email:",
  "h1em": "Which Roles Share One",
  "sub": "13,055 of the 123,310 entry-level listings we track include an email address or a phone number to contact. AR caller, medical coding and voice process roles share a phone number most often. We count these listings and never publish the contact details.",
  "published": "2026-12-09",
  "scope": "India · listings that give an email or phone",
  "findings": [
    "**Jobs with HR contact number or email are a minority**: 13,055 listings in the Studojo Jobs Index, posted between 16 November and 4 December 2026, include an email address or a phone number, out of 123,310.",
    "**AR caller roles share a phone number most often.** 35.6% of AR caller listings give one, followed by medical coding at 32.4% and international voice process at 24.5%. Customer service, the biggest group, sits at 18.1%.",
    "**Email is the rarer kind of contact.** 7,429 listings carry an email address, which is 7.3% of all listings with a full description. Accountant (13.1%) and video editor (13.9%) listings give an email far more often than a phone number.",
    "**Listings with contact details hire in a hurry.** 43.1% mention freshers, 14.0% mention immediate joining and 7.7% mention a walk-in. 42 of them mention a registration, training or deposit fee, which is your signal to walk away.",
    "**The move that works is a short, specific email to the listed address**, or to the person who runs the team when no contact is given. Stu finds that person with a verified work email and writes the email from your real work."
  ],
  "stats": [
    {
      "num": "13,055",
      "label": "Listings that give an email or phone, 16 Nov to 4 Dec 2026",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "₹3.8 lakh",
      "label": "Median stated pay a year, from the 7,246 jobs that state it (60.8%)",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "20.1%",
      "label": "Of listings with a full description ask for calling or telecalling",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    }
  ],
  "sections": [
    {
      "title": "Which jobs share an HR number or email in the listing?",
      "sub": "Share of listings with a phone number or an email, by role group.",
      "paras": [
        "Jobs with HR contact number in the listing are mostly calling and healthcare process roles. In the listings we track, AR caller leads: 35.6% of its 668 listings give a phone number and 17.4% give an email address. Medical coding follows with 32.4% and 11.0%, then international voice process with 24.5% giving a phone number, and medical billing and US healthcare with 22.4%.",
        "Chat process (21.4%), collections (18.4%) and customer service (18.1%) come next on phone numbers. Customer service matters most by volume: it has 10,048 listings in the whole index. Telecaller listings give a phone number in 14.7% of cases and loans in 12.3%. In these groups, the recruiter expects you to pick up the phone.",
        "A different set of roles prefers email. Pharmacist listings give an email in 14.1% of cases, video editor in 13.9%, medical billing in 13.6% and accountant in 13.1%. For accountant and video editor, a phone number shows up in only 3.3% and 3.1%. The table covers role groups with 300 or more listings. We count the contact details and never publish them."
      ],
      "table": {
        "head": [
          "Role group",
          "Listings",
          "Share with an email address",
          "Share with a phone number"
        ],
        "rows": [
          [
            "medical coding",
            "410",
            "11.0%",
            "32.4%"
          ],
          [
            "AR caller",
            "668",
            "17.4%",
            "35.6%"
          ],
          [
            "medical billing and US healthcare",
            "339",
            "13.6%",
            "22.4%"
          ],
          [
            "international voice process",
            "2,097",
            "6.5%",
            "24.5%"
          ],
          [
            "chat process",
            "1,330",
            "5.6%",
            "21.4%"
          ],
          [
            "collections",
            "854",
            "4.0%",
            "18.4%"
          ],
          [
            "pharmacist",
            "397",
            "14.1%",
            "8.8%"
          ],
          [
            "customer service",
            "10,048",
            "4.4%",
            "18.1%"
          ],
          [
            "nursing",
            "586",
            "9.7%",
            "10.8%"
          ],
          [
            "real estate sales",
            "596",
            "9.4%",
            "10.9%"
          ],
          [
            "telecaller",
            "3,592",
            "3.5%",
            "14.7%"
          ],
          [
            "loans",
            "1,081",
            "7.3%",
            "12.3%"
          ],
          [
            "accountant",
            "2,044",
            "13.1%",
            "3.3%"
          ],
          [
            "video editor",
            "900",
            "13.9%",
            "3.1%"
          ]
        ],
        "note": "Whole index, role groups with 300 or more listings. An email or phone in the listing text; we never publish them."
      },
      "callout": "**Lead:** Calling jobs give you a number to call. Desk jobs give you an address to write to. Most jobs give you neither."
    },
    {
      "title": "Which roles and cities have the most listings with HR contact details?",
      "sub": "Customer service leads the slice, and Bengaluru leads the cities.",
      "paras": [
        "Among the 13,055 listings that include an email or a phone number, customer service is the biggest role group with 1,987 listings (15.2%). HR has 783, telecaller 588, business development 582, field sales 566 and international voice process 541. Recruiter, relationship manager, accountant and chat process each have between 300 and 400.",
        "By city, Bengaluru has 1,801 of these listings (13.8%) and Mumbai 1,693 (13.0%). Chennai is third with 1,452 (11.1%), a larger share than it holds in the whole index, where it has 6.6%. Delhi has 1,052, Hyderabad 996, Pune 971 and Noida 945. If you live in one of these cities, read the full description before you apply, because the contact sits in the description text and not in the title.",
        "These listings come from 5,535 different employers, and the ten biggest account for 14.0% of them. They were found on Naukri (6,714), LinkedIn (3,636) and company career sites and ATS pages (2,592). 11,922 are entry-level jobs and 1,133 are internships. So these contacts come from thousands of separate employers, not from a few big ones."
      ],
      "chart": {
        "id": "rheapij18Cities",
        "kind": "hbar",
        "label": "Where the listings are: top cities (Studojo Jobs Index, 16 Nov to 4 Dec 2026, n=13,055)",
        "labels": [
          "Bengaluru",
          "Mumbai",
          "Chennai",
          "Delhi",
          "Hyderabad",
          "Pune",
          "Noida",
          "Gurugram",
          "Ahmedabad",
          "Kolkata"
        ],
        "values": [
          1801,
          1693,
          1452,
          1052,
          996,
          971,
          945,
          855,
          461,
          313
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
            "customer service",
            "1,987",
            "15.2%"
          ],
          [
            "HR",
            "783",
            "6.0%"
          ],
          [
            "telecaller",
            "588",
            "4.5%"
          ],
          [
            "business development",
            "582",
            "4.5%"
          ],
          [
            "field sales",
            "566",
            "4.3%"
          ],
          [
            "international voice process",
            "541",
            "4.1%"
          ],
          [
            "recruiter and talent acquisition",
            "383",
            "2.9%"
          ],
          [
            "relationship manager",
            "376",
            "2.9%"
          ],
          [
            "accountant",
            "309",
            "2.4%"
          ],
          [
            "chat process",
            "302",
            "2.3%"
          ],
          [
            "marketing (general)",
            "288",
            "2.2%"
          ],
          [
            "process associate",
            "274",
            "2.1%"
          ]
        ],
        "note": "Role groups are matched on the job title; a title can match more than one group, and many titles (associate, executive, trainee) match none."
      }
    },
    {
      "title": "What do listings with a contact number say about the job?",
      "sub": "Freshers, incentives, shifts and quick joining.",
      "paras": [
        "Listings that share a contact are written for fast hiring. 43.1% of their descriptions mention freshers, against 27.0% in the whole index. Incentives are mentioned in 23.3% and targets in 21.9%. Night, rotational, US or UK shifts come up in 16.8%, and immediate joining in 14.0%. These are the marks of roles that hire in batches.",
        "A walk-in is mentioned in 7.7% of these descriptions, more than double the 3.2% in the whole index. That fits the pattern: a recruiter who needs seats filled this month puts a number in the listing and asks you to come in. A phone call here is often the first screening round, so prepare before you dial.",
        "Communication skills are mentioned in 63.6% of these listings, English in 28.1% and calling or telecalling in 20.1%. If the job is a calling job, the call you make to the listed number is the audition. Speak slowly, say which role and city you are calling about, and have your availability ready."
      ],
      "chart": {
        "id": "rheapij18Terms",
        "kind": "hbar",
        "label": "What the listings say about the job: share that mention each term (13,033 listings with a full description)",
        "labels": [
          "freshers",
          "incentives",
          "targets",
          "night, rotational, US or UK shifts",
          "immediate joining",
          "work from office",
          "PF, ESI or health insurance",
          "a walk-in",
          "a portfolio",
          "cab or transport"
        ],
        "values": [
          43.1,
          23.3,
          21.9,
          16.8,
          14.0,
          10.2,
          8.0,
          7.7,
          6.6,
          5.6
        ],
        "unit": "%"
      }
    },
    {
      "title": "Do jobs that list HR contact details state the salary?",
      "sub": "More often than most: 60.8% of them state pay.",
      "paras": [
        "Yes, more often than the rest. Of the 11,922 entry-level jobs that include a contact, 7,246 state pay in rupees. That is 60.8%, about double the 30.5% in the whole index. Listings that tell you who to call also tend to tell you the pay. That makes these listings easier to compare before you call.",
        "The median top of the stated range is ₹3.8 lakh a year, and the middle half runs from ₹3 lakh to ₹5 lakh. The largest band is ₹3 to 5 lakh with 3,809 listings (52.6%). Another 1,518 (20.9%) fall in ₹5 to 8 lakh and 1,153 (15.9%) in ₹2 to 3 lakh.",
        "Read the figure as a ceiling. It is the top of the stated range, and with incentives mentioned in 23.3% of these descriptions, part of that top is often variable. When you speak to the recruiter, ask for the fixed monthly pay, the shift timing and whether transport is provided. Cab or transport is mentioned in 5.6% of these listings."
      ],
      "chart": {
        "id": "rheapij18Pay",
        "kind": "bar",
        "label": "Stated salary, top of range, per year (7,246 jobs that state pay in rupees)",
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
          323,
          1153,
          3809,
          1518,
          200,
          70,
          173
        ],
        "unit": "listings"
      }
    },
    {
      "title": "How do you use HR contact details for jobs safely?",
      "sub": "Never pay a fee, check the caller, then write a short email.",
      "paras": [
        "Rule one: never pay to get a job. A real employer does not charge a registration fee, a training fee, a deposit or money for a laptop or uniform before you join. 42 of the listings in this slice mention such a fee. If a caller asks for money, a UPI transfer, an OTP or your bank details, end the call.",
        "Rule two: check the caller. Ask for the company name, the role and the office address, then look the company up yourself and call its official number. A real recruiter can usually write to you from a company email address, not only from a personal one. If you have been cheated or threatened, report it on the National Cyber Crime Reporting Portal at cybercrime.gov.in.",
        "When a listing gives an email, write a short one. Subject: the exact job title and city. Line one: 'I am a 2026 BCom graduate in Chennai and I am writing about your Customer Support Executive opening.' Line two: one piece of proof, such as 'I handled the help desk for my college fest and resolved student queries by phone and chat.' Line three: 'I can join immediately and can speak today or tomorrow.' Attach your resume and follow up once.",
        "Most listings give no contact at all. For those, find the person who runs the team: the team leader for a voice process, the accounts manager for an accountant role, the HR head for an HR role. Stu does this part: it finds who is hiring with a verified work email and writes a short, personal email from your real work. Nothing goes out until you start a campaign."
      ]
    }
  ],
  "method": [
    "This report counts **13,055 listings** from the Studojo Jobs Index: active listings for India posted between 16 November and 4 December 2026, tagged entry-level or internship, as of our pull on 5 December 2026. A listing counts when its text includes an email address or a phone number to contact; we count them and never publish them.",
    "Pay: 7,246 of 11,922 entry-level listings (60.8%) state a salary in rupees and 47 of 1,133 internships (4.1%) state a stipend. We use the top of each stated range, per year for jobs and per month for internships, and leave out listings that state no pay or pay in another currency.",
    "Skills and terms are counted on the 13,033 listings (99.8%) whose description has at least 200 characters, by keyword match, so one listing can count for several skills (cloud and AI mentions that come from one large employer's standard company description are not counted). The listings come from job boards (Naukri, LinkedIn, Shine, Internshala) and company career pages; the same opening posted in two places can appear twice, and listings that closed before 5 December are not counted.",
    "The sources the index reads change from month to month, so compare shares between editions, not counts. Studojo builds this index for Stu, its AI career agent, to match people to jobs and find who is hiring. The report describes listings, not hires, and 19 days of data is not a trend."
  ],
  "faq": [
    {
      "q": "Which jobs share HR number in the job listing?",
      "a": "AR caller, medical coding and international voice process listings share a phone number most often: 35.6%, 32.4% and 24.5% of their listings. Customer service is at 18.1% and telecaller at 14.7%. Desk roles such as accountant give a phone number in only 3.3% of listings."
    },
    {
      "q": "How many job listings include an HR email?",
      "a": "7,429 listings in the Studojo Jobs Index carry an email address, which is 7.3% of listings with a full description. Pharmacist, video editor, medical billing and accountant listings give an email most often, each between 13% and 14.1%."
    },
    {
      "q": "Where can I get HR contact details for jobs?",
      "a": "Read the full description, because that is where a recruiter puts an email or a phone number. In our index, 13,055 of 123,310 entry-level listings include one. We do not publish contact details, and you should be wary of any list of HR numbers sold or shared online."
    },
    {
      "q": "Is it safe to call a number given in a job listing?",
      "a": "It is safe to call, but never to pay. Check the company name and office address yourself, and end the call if anyone asks for a fee, a deposit, an OTP or bank details. Report fraud on the National Cyber Crime Reporting Portal at cybercrime.gov.in."
    },
    {
      "q": "Should I email or call the HR contact in a job listing?",
      "a": "Do what the listing asks. If it gives a phone number for a calling role, call, because the call is part of the screening. If it gives an email, send three lines with the exact job title, one piece of proof and when you can join."
    },
    {
      "q": "Do jobs with HR contact number pay less?",
      "a": "The stated pay is in line with other entry-level jobs. Among the 60.8% that state pay, the median top of range is ₹3.8 lakh a year, against ₹3.6 lakh in the whole index. It is the top of the range, so ask for the fixed part."
    }
  ],
  "takeaway": {
    "sub": "A contact in a listing is an open door. Walk through it carefully.",
    "items": [
      [
        "Calling roles share numbers",
        "AR caller (35.6%), medical coding (32.4%) and international voice process (24.5%) lead on phone numbers."
      ],
      [
        "Desk roles share emails",
        "Accountant and video editor listings give an email in about 13% to 14% of cases, and a phone number in about 3%."
      ],
      [
        "Never pay a fee",
        "42 listings in this slice mention a registration, training or deposit fee. A real job does not cost money."
      ],
      [
        "Treat the call as round one",
        "Say the role and city, speak clearly, and ask for fixed pay and shift timing."
      ],
      [
        "No contact given? Find the team lead",
        "Most listings give no contact. A short email to the person who runs the team still works."
      ]
    ]
  },
  "related": [
    {
      "slug": "job-title-abbreviations-india-2026",
      "kicker": "Data",
      "title": "Job Title Abbreviations and Full Forms 2026"
    },
    {
      "slug": "most-common-entry-level-jobs-india-2026",
      "kicker": "Data",
      "title": "Most Common Jobs for Freshers 2026"
    },
    {
      "slug": "studojo-jobs-index-december-2026",
      "kicker": "Index",
      "title": "Studojo Jobs Index, December 2026"
    }
  ],
  "dataset": {
    "name": "Studojo Jobs Index, 16 November to 4 December 2026: Jobs With HR Contact Number 2026",
    "description": "13,055 active entry-level and internship listings for India posted 16 November to 4 December 2026 (listings that give an email or phone), with stated pay, locations, skills mentioned and posting days, from the Studojo Jobs Index.",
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
      <StuCta via="report-hr-email-and-phone-in-job-listings-2026" place="report-end" size="card" title={"No HR contact in the listing you want?"} line={"Stu finds who is hiring for the role, usually the hiring manager or the head of the team, with a verified work email, and writes a short, personal email to them from your real work."} />
    </DataReport>
  );
}
