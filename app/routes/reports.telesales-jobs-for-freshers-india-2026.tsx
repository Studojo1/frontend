import { StuCta } from "~/components/site-b2c/StuCta";
import { DataReport, dataReportMeta, type DataReportContent } from "~/components/reports/DataReport";

// SEO-W2 (9 Dec 2026): a data report from the Studojo Jobs Index (India listings posted 16 November to 4 December 2026).
// The numbers come from the index pull of 5 Dec; the words passed the bulk content gate (no invented numbers, no retired claims).
const R: DataReportContent = {
  "slug": "telesales-jobs-for-freshers-india-2026",
  "title": "Telesales Jobs for Freshers in India 2026: 1,292 Listings, Read Closely",
  "short": "Telesales Jobs for Freshers 2026",
  "description": "Telesales jobs for freshers in India: 1,292 listings, 441 titled Telesales Executive, and 60.2% of descriptions mention targets. 723 jobs state pay.",
  "keywords": "telesales jobs for freshers, telesales executive jobs, telesales jobs in india, tele sales jobs",
  "h1": "Telesales Jobs for Freshers in India:",
  "h1em": "Targets in 6 of 10",
  "sub": "Telesales jobs for freshers are easy to find and openly target-driven. We track 1,292 listings posted between 16 November and 4 December 2026, 441 of them titled Telesales Executive. 60.2% of descriptions mention targets. 723 of 1,263 jobs state pay, most with a top of range of ₹3 to 5 lakh a year.",
  "published": "2026-12-09",
  "scope": "India · telesales · freshers and interns",
  "findings": [
    "**Telesales jobs for freshers mostly carry one title**: Telesales Executive has 441 of 1,292 listings (34.1%) and Tele Sales Executive another 105 (8.1%).",
    "**Five cities hold most of the work**: Mumbai has 171 listings (13.2%), Noida 167, Delhi 150, Bengaluru 124 and Gurugram 115.",
    "**More than half state pay**: 723 of 1,263 jobs (57.2%) give a figure, and 417 of those 723 have a top of range in the ₹3 to 5 lakh band.",
    "**Targets are the norm**: 60.2% of descriptions mention targets, against 20.5% across the index, while 45.0% say freshers and 20.5% say 12th pass.",
    "**Email the telesales team leader or sales manager** with a recorded mock sales call. We built Stu to find that person and send your note from your own inbox once you start a campaign."
  ],
  "stats": [
    {
      "num": "1,292",
      "label": "Telesales listings in India, 16 Nov to 4 Dec 2026",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "₹3.4 lakh",
      "label": "Median stated pay a year, from the 723 jobs that state it (57.2%)",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "53.6%",
      "label": "Of listings with a full description ask for calling or telecalling",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    }
  ],
  "sections": [
    {
      "title": "What is a telesales executive job?",
      "sub": "You sell on the phone. The title rarely says more than that.",
      "paras": [
        "Telesales jobs for freshers in India are phone sales jobs: you call people, explain a product and try to close the sale on the call. The Studojo Jobs Index has 1,292 telesales listings posted between 16 November and 4 December 2026: 1,263 jobs and 29 internships. Telesales Executive is the title on 441 of them (34.1%). Tele Sales Executive, the same job with a space, has 105 (8.1%), plain Telesales 31 and Telesales Advisor 25.",
        "The rest of the table is the same job under other names: representative, specialist, associate and an intern title. International Telesales Executive has 22 listings, which means calling customers abroad. Beyond the table, some titles put telesales next to life insurance or bancassurance, so the product is a policy, and those titles name an insurer or bank, so we leave them out. The title alone will not tell you the product in most listings. Ask on the first call what you would be selling and to whom.",
        "Many employers post these roles. 711 employers appear across the 1,292 listings, the ten busiest hold 21.0% and 11.8% of listings do not name the employer. 42.5% were found on Naukri, 34.0% on company career sites and ATS pages, 16.2% on Shine and 5.8% on LinkedIn. Some names are staffing firms hiring for a client, so check whose payroll you would be on.",
        "The terms chart is blunt. Of the 1,098 listings with a full description, 60.2% mention targets, about three times the 20.5% across the whole index. 45.0% say freshers, 31.7% mention incentives and 14.1% PF, ESI or health insurance. 12.8% say work from office and 9.9% mention night, rotational, US or UK shifts. 1 listing mentions a registration, training or deposit fee. Do not pay anyone for a job."
      ],
      "chart": {
        "id": "rtjffi25Terms",
        "kind": "hbar",
        "label": "What the listings say about the job: share that mention each term (1,098 listings with a full description)",
        "labels": [
          "targets",
          "freshers",
          "incentives",
          "PF, ESI or health insurance",
          "work from office",
          "night, rotational, US or UK shifts",
          "immediate joining",
          "a walk-in",
          "typing speed",
          "work from home"
        ],
        "values": [
          60.2,
          45.0,
          31.7,
          14.1,
          12.8,
          9.9,
          8.5,
          4.7,
          1.8,
          1.6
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
            "Telesales Executive",
            "441"
          ],
          [
            "Tele Sales Executive",
            "105"
          ],
          [
            "Telesales",
            "31"
          ],
          [
            "Telesales Advisor",
            "25"
          ],
          [
            "International Telesales Executive",
            "22"
          ],
          [
            "Telesales Intern",
            "18"
          ],
          [
            "Telesales Representative",
            "17"
          ],
          [
            "Telesales Specialist",
            "13"
          ],
          [
            "Telesales Associate",
            "13"
          ],
          [
            "Hiring For Tele Sales Salary Upto 40K",
            "12"
          ]
        ],
        "note": "Titles exactly as employers wrote them. 711 different employers posted these listings, and 11.8% of listings do not name the employer. Titles that name an employer are left out."
      }
    },
    {
      "title": "Where are telesales jobs in India?",
      "sub": "Mumbai and Delhi NCR, then Bengaluru.",
      "paras": [
        "Telesales jobs in India cluster in Mumbai and around Delhi. Mumbai has 171 listings (13.2%), Noida 167 (12.9%), Delhi 150 (11.6%), Bengaluru 124 (9.6%) and Gurugram 115 (8.9%). After that the numbers drop: Chennai has 70, Pune 64, Kolkata 59, Hyderabad 54 and Ahmedabad 53. A listing can name more than one city.",
        "Noida, Delhi and Gurugram all sit in the top five, and each holds a bigger share here than in the whole index, where they have 5.0%, 7.1% and 5.0%. Bengaluru is the reverse: 11.7% of the index but 9.6% of telesales. Hyderabad and Pune, each at 6.1% of the index, hold 4.2% and 5.0% here.",
        "Do not expect to do this from home. 26 listings (2.0%) are marked remote, against 5.1% across the index, and only 1.6% of descriptions mention work from home. 33 listings name no city. 4.7% mention a walk-in, so some employers would rather meet you than read a resume. If one is near you, go."
      ],
      "chart": {
        "id": "rtjffi25Cities",
        "kind": "hbar",
        "label": "Where the listings are: top cities (Studojo Jobs Index, 16 Nov to 4 Dec 2026, n=1,292)",
        "labels": [
          "Mumbai",
          "Noida",
          "Delhi",
          "Bengaluru",
          "Gurugram",
          "Chennai",
          "Pune",
          "Kolkata",
          "Hyderabad",
          "Ahmedabad"
        ],
        "values": [
          171,
          167,
          150,
          124,
          115,
          70,
          64,
          59,
          54,
          53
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
            "Mumbai",
            "171",
            "13.2%"
          ],
          [
            "Noida",
            "167",
            "12.9%"
          ],
          [
            "Delhi",
            "150",
            "11.6%"
          ],
          [
            "Bengaluru",
            "124",
            "9.6%"
          ],
          [
            "Gurugram",
            "115",
            "8.9%"
          ],
          [
            "Chennai",
            "70",
            "5.4%"
          ],
          [
            "Pune",
            "64",
            "5.0%"
          ],
          [
            "Kolkata",
            "59",
            "4.6%"
          ],
          [
            "Hyderabad",
            "54",
            "4.2%"
          ],
          [
            "Ahmedabad",
            "53",
            "4.1%"
          ]
        ],
        "note": "A listing can name more than one city. 26 listings are marked remote and 33 name no city."
      }
    },
    {
      "title": "What do tele sales jobs pay a fresher?",
      "sub": "723 of 1,263 jobs state pay. Most ceilings sit at ₹3 to 5 lakh.",
      "paras": [
        "723 of the 1,263 jobs (57.2%) state pay in rupees, against 30.5% across the whole index. The rest give no figure. Among the 723, 417 (57.7%) have a top of range in the ₹3 to 5 lakh band and 163 (22.5%) sit in ₹2 to 3 lakh. 67 are under ₹2 lakh and another 67 reach ₹5 to 8 lakh. Only 9 go above ₹8 lakh.",
        "The middle of those stated tops is ₹3.4 lakh a year, with half of them between ₹2.6 lakh and ₹4 lakh. The whole index has a middle of ₹3.6 lakh. Please do not read ₹3.4 lakh as a fresher's salary. It is the midpoint of the highest number each listing prints, and a first offer usually lands lower in the range.",
        "In telesales the printed figure often includes incentives you only earn if you hit the target. 31.7% of descriptions mention incentives. Ask three things: the fixed monthly salary, the monthly target, and what a new joiner earned in incentives last month. Of the 29 internships, only 2 state a stipend, so there is nothing useful to say about intern pay."
      ],
      "chart": {
        "id": "rtjffi25Pay",
        "kind": "bar",
        "label": "Stated salary, top of range, per year (723 jobs that state pay in rupees)",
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
          163,
          417,
          67,
          7,
          2,
          0
        ],
        "unit": "listings"
      },
      "callout": "**Ask for the split:** fixed salary, monthly target and last month's incentive for a new joiner."
    },
    {
      "title": "What do telesales executive jobs ask for?",
      "sub": "A clear voice in two languages. A degree is optional in many.",
      "paras": [
        "Telesales executive jobs ask for communication first. Of the 1,098 listings with a full description, 75.1% mention communication skills, against 58.1% across the index. Calling or telecalling appears in 53.6%, English in 41.6% and Hindi in 29.7%, four times its 7.3% across the index. These are keyword mentions in the description, not confirmed requirements.",
        "Language can be your edge. Beyond English and Hindi, Marathi appears in 5.5% of descriptions, Tamil in 5.0%, Kannada in 3.9% and Bengali in 3.2%. If you speak the language of the city you want to work in, say so in the first line of anything you send.",
        "Sales tools show up more than you might expect. CRM tools appear in 25.1% of descriptions, against 9.6% across the index, negotiation in 20.8% and Excel in 10.8%. On education, 20.5% say 12th pass and 6.1% any graduate, so many of these roles are open before you finish a degree. 5.3% mention women candidates and 1.8% typing speed."
      ],
      "chart": {
        "id": "rtjffi25Skills",
        "kind": "hbar",
        "label": "Share of listings that mention each skill (1,098 listings with a full description)",
        "labels": [
          "communication skills",
          "calling or telecalling",
          "English",
          "Hindi",
          "CRM tools (Salesforce, HubSpot or similar)",
          "negotiation",
          "Excel",
          "social media",
          "paid ads (Google, Meta, PPC)",
          "cloud (AWS, Azure, GCP)"
        ],
        "values": [
          75.1,
          53.6,
          41.6,
          29.7,
          25.1,
          20.8,
          10.8,
          1.5,
          0.5,
          0.5
        ],
        "unit": "%"
      }
    },
    {
      "title": "How do you get a telesales job as a fresher?",
      "sub": "Let them hear you sell before they read about you.",
      "paras": [
        "Write to the person who runs the calling floor. In most companies that is the telesales team leader or the sales manager. At a small company it may be the founder or the head of sales. At a staffing firm it is the recruiter for that process, and you should still ask which company the calls are for. Only 3.5% of descriptions include an email address, so you will usually have to find the person.",
        "Your proof is your voice. Record a short mock call: open politely, pitch one real product, such as a course or a broadband plan, handle one objection like 'it is too expensive', and ask for the sale. Record it once in English and once in Hindi or your regional language. A team leader can judge that in the time it takes to play it.",
        "The email is three lines: who you are and the languages you sell in, what the recording shows, and a request for a short call or a walk-in slot. Follow up once. Online applications are a long shot, cited at roughly 0.1% to 2% per application (The Interview Guys, April 2026). Stu does the slow parts: it finds who is hiring with a verified work email, writes the note from your real work and sends it from your own inbox after you start a campaign."
      ]
    }
  ],
  "method": [
    "This report counts **1,292 listings** from the Studojo Jobs Index: active listings for India posted between 16 November and 4 December 2026, tagged entry-level or internship, as of our pull on 5 December 2026. A listing counts as telesales when its job title matches that role (the most common titles here: \"Telesales Executive\", \"Tele Sales Executive\", \"Telesales\").",
    "Pay: 723 of 1,263 entry-level listings (57.2%) state a salary in rupees and 2 of 29 internships (6.9%) state a stipend. We use the top of each stated range, per year for jobs and per month for internships, and leave out listings that state no pay or pay in another currency.",
    "Skills and terms are counted on the 1,098 listings (85.0%) whose description has at least 200 characters, by keyword match, so one listing can count for several skills (cloud and AI mentions that come from one large employer's standard company description are not counted). The listings come from job boards (Naukri, Shine, LinkedIn, Internshala) and company career pages; the same opening posted in two places can appear twice, and listings that closed before 5 December are not counted.",
    "The sources the index reads change from month to month, so compare shares between editions, not counts. Studojo builds this index for Stu, its AI career agent, to match people to jobs and find who is hiring. The report describes listings, not hires, and 19 days of data is not a trend."
  ],
  "faq": [
    {
      "q": "Are telesales jobs good for freshers?",
      "a": "They are open to freshers, and they are target jobs. 45.0% of descriptions say freshers and 20.5% say 12th pass, but 60.2% mention targets. It suits you if you like talking to strangers and can take a no without losing your mood."
    },
    {
      "q": "How many telesales jobs in India are open to freshers?",
      "a": "The Studojo Jobs Index has 1,292 telesales listings posted between 16 November and 4 December 2026: 1,263 jobs and 29 internships, from 711 employers. These are listings we track, not a count of all openings or hires."
    },
    {
      "q": "What is the salary for telesales executive jobs?",
      "a": "723 of 1,263 jobs state pay, and 417 of those have a top of range between ₹3 lakh and ₹5 lakh a year. Another 163 sit in ₹2 to 3 lakh. These are ceilings, often with incentives included, so ask for the fixed amount."
    },
    {
      "q": "Are tele sales jobs and telecaller jobs the same?",
      "a": "Not quite. A telecaller may only inform or remind, while telesales means closing a sale on the call. The descriptions overlap, though: 53.6% of telesales descriptions mention calling or telecalling and 60.2% mention targets."
    },
    {
      "q": "Which city has the most telesales jobs?",
      "a": "Mumbai, with 171 listings, narrowly ahead of Noida with 167 and Delhi with 150. Bengaluru has 124 and Gurugram 115."
    },
    {
      "q": "Can I get a telesales job after 12th?",
      "a": "Many listings allow it. 20.5% of descriptions say 12th pass, against 5.6% across the whole index, and 2.0% say 10th pass. Communication skills (75.1%) and Hindi (29.7%) come up far more often than any degree."
    }
  ],
  "takeaway": {
    "sub": "Keep these in mind before your first call.",
    "items": [
      [
        "Find out the product",
        "The title Telesales Executive covers 441 listings and tells you nothing about what you sell."
      ],
      [
        "Assume there is a target",
        "60.2% of descriptions mention targets and 31.7% incentives."
      ],
      [
        "Ask for the fixed salary",
        "The stated figure is the top of a range, and 42.8% of jobs state nothing."
      ],
      [
        "Use your languages",
        "Hindi appears in 29.7% of descriptions, Marathi in 5.5% and Tamil in 5.0%."
      ],
      [
        "Send a recorded call",
        "Only 3.5% of descriptions give an email, so find the team leader and let them hear you."
      ]
    ]
  },
  "related": [
    {
      "slug": "inside-sales-jobs-for-freshers-india-2026",
      "kicker": "Role",
      "title": "Inside Sales Jobs for Freshers 2026"
    },
    {
      "slug": "studojo-jobs-index-december-2026",
      "kicker": "Index",
      "title": "Studojo Jobs Index, December 2026"
    },
    {
      "slug": "insurance-jobs-for-freshers-india-2026",
      "kicker": "Role",
      "title": "Insurance Jobs for Freshers 2026"
    }
  ],
  "dataset": {
    "name": "Studojo Jobs Index, 16 November to 4 December 2026: Telesales Jobs for Freshers 2026",
    "description": "1,292 active entry-level and internship listings for India posted 16 November to 4 December 2026 (telesales), with stated pay, locations, skills mentioned and posting days, from the Studojo Jobs Index.",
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
      <StuCta via="report-telesales-jobs-for-freshers-india-2026" place="report-end" size="card" title={"Want your pitch heard by the person who hires?"} line={"Tell Stu the role, city and pay you want. Stu finds telesales jobs that fit and who is hiring, with a verified work email, and writes a short personal email. Nothing goes out until you start a campaign."} />
    </DataReport>
  );
}
