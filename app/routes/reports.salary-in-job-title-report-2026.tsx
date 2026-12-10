import { StuCta } from "~/components/site-b2c/StuCta";
import { DataReport, dataReportMeta, type DataReportContent } from "~/components/reports/DataReport";

// SEO-W4 (11 and 12 Dec 2026): a data report from the Studojo Jobs Index (India listings posted 16 November to 4 December 2026).
// The numbers come from the index pull of 5 Dec; the words passed the bulk content gate (no invented numbers, no retired claims).
const R: DataReportContent = {
  "slug": "salary-in-job-title-report-2026",
  "title": "Jobs That Show Salary in the Title 2026: What 3,390 Listings Promise",
  "short": "Salary in the Job Title 2026",
  "description": "Jobs that show salary in the title: 3,390 listings put pay up front. 2,247 state it in rupees, with a median of ₹4.5 lakh a year at the top of the range.",
  "keywords": "jobs that show salary in the title, salary mentioned in job title, job title with salary upto, salary upto 30K jobs",
  "h1": "Jobs That Show Salary in the Title:",
  "h1em": "What 3,390 Listings Promise",
  "sub": "3,390 listings posted between 16 November and 4 December put pay in the job title, mostly customer service, chat and voice roles. 2,247 state pay in rupees, with a median of ₹4.5 lakh a year. That is the top of each range, so read the title figure as a ceiling, not an offer.",
  "published": "2026-12-11",
  "scope": "India · listings that put pay in the title",
  "findings": [
    "Jobs that show salary in the title add up to **3,390 listings** in the Studojo Jobs Index: 3,365 jobs and 25 internships. Customer service leads with 1,127 (33.2%), then chat process with 304 and academic counsellor with 246.",
    "**The number in the title is a ceiling.** 2,247 of these jobs state pay in rupees, and the median top of range is ₹4.5 lakh a year, against ₹3.6 lakh across the whole index. Only 95 sit at ₹2 to 3 lakh and 5 below that.",
    "**Incentives and shifts come with the headline figure.** 42.1% of the described listings mention incentives and 30.3% mention night, rotational, US or UK shifts, against 11.2% and 8.7% across the index.",
    "**A handful of posters write most of these titles.** 219 employers posted them and the ten biggest hold 66.0%. 70.2% went up on a Wednesday, and Faridabad, with 507 listings, tops the city list.",
    "**The move that works is emailing the person who runs the team.** Only 53 listings (2.0%) give an email. Stu finds the hiring manager or team lead, verifies their work email and writes a short note you send from your own inbox."
  ],
  "stats": [
    {
      "num": "3,390",
      "label": "Listings that put pay in the title, 16 Nov to 4 Dec 2026",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "₹4.5 lakh",
      "label": "Median stated pay a year, from the 2,247 jobs that state it (66.8%)",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "35.5%",
      "label": "Of listings with a full description ask for calling or telecalling",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    }
  ],
  "sections": [
    {
      "title": "What pay do jobs with salary in the title actually state?",
      "sub": "Stated pay by role group, top of each range",
      "paras": [
        "Jobs that show salary in the title mostly state ₹4 lakh to ₹5.5 lakh a year. We counted 3,390 listings posted between 16 November and 4 December whose job title itself names pay: a salary, CTC, LPA or a rupee figure such as 30K. 2,247 of them (66.8%) state pay in rupees in a form we can count, against 30.5% across the whole index. The median top of range is ₹4.5 lakh a year, and the middle half runs from ₹4 lakh to ₹5.5 lakh.",
        "Customer service has the most jobs stating pay, 757, with a median of ₹4 lakh. Chat process (235 jobs) and international voice process (190) also sit at ₹4 lakh, as do HR and recruiter roles. Academic counsellor roles state more: ₹5 lakh across 201 jobs, with a tight middle half of ₹4.8 lakh to ₹5.5 lakh. Trust and safety has the top median, ₹6 lakh, but only 47 jobs state it and the middle half stretches to ₹11 lakh.",
        "The bands lean high, and that is by design. ₹3 to 5 lakh holds 1,181 jobs (52.6%) and ₹5 to 8 lakh holds 900 (40.1%). Only 95 jobs sit at ₹2 to 3 lakh and 5 below ₹2 lakh. Above that, 58 jobs state ₹8 to 12 lakh and 8 state more. A title that names pay is written to get the click, so it rarely names a small number."
      ],
      "chart": {
        "id": "rsijtr213Pay",
        "kind": "bar",
        "label": "Stated salary, top of range, per year (2,247 jobs that state pay in rupees)",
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
          5,
          95,
          1181,
          900,
          58,
          6,
          2
        ],
        "unit": "listings"
      },
      "table": {
        "head": [
          "Role group",
          "Jobs stating pay",
          "Median, per year",
          "Middle half"
        ],
        "rows": [
          [
            "customer service",
            "757",
            "4 lakh",
            "3.5 lakh to 5 lakh"
          ],
          [
            "chat process",
            "235",
            "4 lakh",
            "3.5 lakh to 4 lakh"
          ],
          [
            "academic counsellor",
            "201",
            "5 lakh",
            "4.8 lakh to 5.5 lakh"
          ],
          [
            "international voice process",
            "190",
            "4 lakh",
            "4 lakh to 5 lakh"
          ],
          [
            "HR",
            "58",
            "4 lakh",
            "3 lakh to 5 lakh"
          ],
          [
            "recruiter and talent acquisition",
            "49",
            "4 lakh",
            "3 lakh to 5 lakh"
          ],
          [
            "trust and safety",
            "47",
            "6 lakh",
            "6 lakh to 11 lakh"
          ],
          [
            "telecaller",
            "40",
            "3.8 lakh",
            "3.8 lakh to 5 lakh"
          ]
        ],
        "note": "Top of each stated salary range, annualised, rupees only. Middle half = 25th to 75th percentile."
      },
      "callout": "**Lead:** Treat the title figure as the most the job could pay, then ask what a fresher gets fixed each month."
    },
    {
      "title": "What does a job title with salary upto really mean?",
      "sub": "The words around the number, and what the descriptions add",
      "paras": [
        "Upto in a job title means the top of the range, not your offer. It is the most the employer says it will pay, which can assume experience or count incentives in. The titles here repeat a few patterns: a day shift process with salary upto 40 K in hand (24 listings), a chat process with salary upto 30 K in hand (24), a bilingual French and English role at upto 7.5 LPA (24), and day shifts at upto 5.5 LPA with unlimited incentives (24).",
        "Read the unit next. In hand means take-home pay after deductions. CTC and LPA mean cost to company, which also counts PF and other parts that never reach your account each month. So upto 30 K in hand and upto 3.6 LPA are not the same offer, even though the yearly totals match. Some titles mix both, so ask which one the number is before you plan your rent around it.",
        "The descriptions add the conditions. Incentives appear in 42.1% of them, almost four times the 11.2% across the index. Night, rotational, US or UK shifts appear in 30.3%, against 8.7%, and targets in 12.6%. When a title promises unlimited incentives, part of the headline depends on your numbers each month. PF, ESI or health insurance is mentioned in only 10.2%, and immediate joining in 20.6%."
      ],
      "chart": {
        "id": "rsijtr213Terms",
        "kind": "hbar",
        "label": "What the listings say about the job: share that mention each term (2,620 listings with a full description)",
        "labels": [
          "freshers",
          "incentives",
          "night, rotational, US or UK shifts",
          "immediate joining",
          "targets",
          "PF, ESI or health insurance",
          "work from office",
          "typing speed",
          "cab or transport",
          "a walk-in"
        ],
        "values": [
          67.1,
          42.1,
          30.3,
          20.6,
          12.6,
          10.2,
          7.1,
          6.4,
          6.1,
          2.8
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
            "Hiring For Day Shift Process Salary Upto 40 K In Hand",
            "24"
          ],
          [
            "Hiring For Bilingual French + English Salary Upto 7.5 Lpa",
            "24"
          ],
          [
            "Hiring For Chat Process Salary Upto 30 K In Hand",
            "24"
          ],
          [
            "Hiring For Day Shifts Sal Upto 5.5 Lpa / Unlimited Incentives",
            "24"
          ],
          [
            "Service Desk In Top Bpo Salary Upto 7 Lks Bangalore Location",
            "21"
          ],
          [
            "Hiring For Hr Recruiter Salary Upto 30K Freshers Can Apply",
            "14"
          ],
          [
            "Hiring For Top Mnc'S Sal Upto 45K In Hand",
            "14"
          ],
          [
            "Hiring For Voice Process Sal Upto 40 K In Hand",
            "13"
          ],
          [
            "Openings For Nonvoice Day Shift Salary 28K Whitefield Location",
            "12"
          ],
          [
            "Hiring For Day Shift Salary Upto 4.2 +Inc",
            "12"
          ]
        ],
        "note": "Titles exactly as employers wrote them. 219 different employers posted these listings, and 19.0% of listings do not name the employer. Titles that name an employer are left out."
      },
      "callout": "**Lead:** Ask one question before anything else: is this figure in hand or CTC, and how much of it is fixed?"
    },
    {
      "title": "Which cities post jobs with salary mentioned in the job title?",
      "sub": "Listings by city, and stated pay where 30 or more jobs give it",
      "paras": [
        "Faridabad tops this slice with 507 listings (15.0%), a city that does not make the top ten across the whole index. Bengaluru follows with 498, Mumbai 426, Hyderabad 345 and Delhi 317. Chennai, Ahmedabad, Pune, Gurugram and Chandigarh each have between 214 and 243. With ten employers posting two thirds of these listings, one busy poster can lift a city to the top of the chart.",
        "Faridabad is missing from the pay table, which means fewer than 30 of its 507 listings state pay in rupees in a form we can count, even though every title mentions pay. Gurugram has the highest median, ₹7 lakh a year across 170 jobs. Bengaluru and Delhi sit at ₹5 lakh (300 and 210 jobs). Hyderabad, Chennai, Ahmedabad and Pune are at ₹4.5 lakh, Chandigarh at ₹4.2 lakh and Mumbai at ₹4 lakh across 270 jobs.",
        "Only 29 listings (0.9%) are marked remote, and 35 name no city. These are office jobs, often on shifts, and cab or transport comes up in 6.1% of descriptions. If you live far from these cities, ask about the commute and the shift timing before you weigh the pay, because a late shift with no cab costs more than it looks."
      ],
      "chart": {
        "id": "rsijtr213Cities",
        "kind": "hbar",
        "label": "Where the listings are: top cities (Studojo Jobs Index, 16 Nov to 4 Dec 2026, n=3,390)",
        "labels": [
          "Faridabad",
          "Bengaluru",
          "Mumbai",
          "Hyderabad",
          "Delhi",
          "Chennai",
          "Ahmedabad",
          "Pune",
          "Gurugram",
          "Chandigarh"
        ],
        "values": [
          507,
          498,
          426,
          345,
          317,
          243,
          221,
          220,
          214,
          214
        ],
        "unit": "listings"
      },
      "table": {
        "head": [
          "City",
          "Jobs stating pay",
          "Median, per year"
        ],
        "rows": [
          [
            "Bengaluru",
            "300",
            "5 lakh"
          ],
          [
            "Mumbai",
            "270",
            "4 lakh"
          ],
          [
            "Hyderabad",
            "243",
            "4.5 lakh"
          ],
          [
            "Delhi",
            "210",
            "5 lakh"
          ],
          [
            "Chennai",
            "170",
            "4.5 lakh"
          ],
          [
            "Ahmedabad",
            "142",
            "4.5 lakh"
          ],
          [
            "Pune",
            "149",
            "4.5 lakh"
          ],
          [
            "Gurugram",
            "170",
            "7 lakh"
          ],
          [
            "Chandigarh",
            "159",
            "4.2 lakh"
          ]
        ]
      }
    },
    {
      "title": "Who posts salary upto 30K jobs, and how often?",
      "sub": "Role groups, posting days and where these listings were found",
      "paras": [
        "Salary upto 30K jobs and their cousins come from a small group of posters. 219 different employers posted the 3,390 listings, and the ten biggest hold 66.0% of them. 19.0% do not name the employer at all. The same few titles repeat across cities: several of the top titles appear 24 times each, so one job can look like many on a portal.",
        "Customer service is a third of the slice, 1,127 listings (33.2%). Chat process has 304, academic counsellor 246 and international voice process 241. HR has 106, recruiter and talent acquisition 79, telecaller 57 and trust and safety 56. Technical support, hotel and hospitality, operations executive and business development are small, each under 50 listings. Almost all of it is customer-facing desk work.",
        "The posting pattern is lopsided. 2,380 listings (70.2%) went up on a Wednesday, and only 55 on a Sunday. Naukri carried 91.2% of them, then LinkedIn (3.6%), Shine (3.5%) and company career sites and ATS pages (1.7%). That is only where we found them, not a ranking. A burst of near-identical titles on one weekday looks like bulk posting, which is another reason to reach a real person."
      ],
      "chart": {
        "id": "rsijtr213Days",
        "kind": "bar",
        "label": "Day of the week the listings were posted (Studojo Jobs Index, 16 Nov to 4 Dec 2026, n=3,390)",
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
          179,
          217,
          2380,
          252,
          194,
          113,
          55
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
            "1,127",
            "33.2%"
          ],
          [
            "chat process",
            "304",
            "9.0%"
          ],
          [
            "academic counsellor",
            "246",
            "7.3%"
          ],
          [
            "international voice process",
            "241",
            "7.1%"
          ],
          [
            "HR",
            "106",
            "3.1%"
          ],
          [
            "recruiter and talent acquisition",
            "79",
            "2.3%"
          ],
          [
            "telecaller",
            "57",
            "1.7%"
          ],
          [
            "trust and safety",
            "56",
            "1.7%"
          ],
          [
            "technical support",
            "46",
            "1.4%"
          ],
          [
            "hotel and hospitality",
            "40",
            "1.2%"
          ],
          [
            "operations executive",
            "28",
            "0.8%"
          ],
          [
            "business development",
            "27",
            "0.8%"
          ]
        ],
        "note": "Role groups are matched on the job title; a title can match more than one group, and many titles (associate, executive, trainee) match none."
      }
    },
    {
      "title": "How do you get hired from a job with salary in the title?",
      "sub": "Check the offer, then email the person who runs the team",
      "paras": [
        "Start by checking the offer, not the title. Ask three things: the fixed monthly amount for a fresher, whether it is in hand or CTC, and the shift timing. Never pay to get a job. Only 1 listing in this slice mentions a registration, training or deposit fee, but any request for money before you join is a reason to walk away, whatever the title promises.",
        "Then go past the portal. Most of these are customer service, chat and voice roles, so email the process manager, the team lead or the operations head for that process. Attach one small piece of real work: a short recorded answer to a common customer question in English and one more language, or a written chat reply to an angry customer. The email is three lines: who you are and your city, what you attached, and when you can join.",
        "Follow up once after a few days, then stop. A typical opening draws about 242 applications (The Interview Guys, April 2026, citing Business Insider data), so a direct note to the right person stands out more than one more click. Stu does the slow parts: it finds who is hiring, verifies their work email and writes a personal note that goes from your own inbox once you start a campaign."
      ]
    }
  ],
  "method": [
    "This report counts **3,390 listings** from the Studojo Jobs Index: active listings for India posted between 16 November and 4 December 2026, tagged entry-level or internship, as of our pull on 5 December 2026. A listing counts when its job title itself mentions pay (a salary, CTC, LPA or a rupee figure such as 25k).",
    "Pay: 2,247 of 3,365 entry-level listings (66.8%) state a salary in rupees and 1 of 25 internships (4.0%) state a stipend. We use the top of each stated range, per year for jobs and per month for internships, and leave out listings that state no pay or pay in another currency.",
    "Skills and terms are counted on the 2,620 listings (77.3%) whose description has at least 200 characters, by keyword match, so one listing can count for several skills (cloud and AI mentions that come from one large employer's standard company description are not counted). The listings come from job boards (Naukri, LinkedIn, Shine, Internshala) and company career pages; the same opening posted in two places can appear twice, and listings that closed before 5 December are not counted.",
    "The sources the index reads change from month to month, so compare shares between editions, not counts. Studojo builds this index for Stu, its AI career agent, to match people to jobs and find who is hiring. The report describes listings, not hires, and 19 days of data is not a trend."
  ],
  "faq": [
    {
      "q": "Are jobs that show salary in the title genuine?",
      "a": "Many are, but the figure is the top of the range. Of 3,390 such listings, 2,247 state pay in rupees, with a median of ₹4.5 lakh a year. Ask for the fixed monthly amount, and never pay a fee to apply."
    },
    {
      "q": "What does salary upto mean in a job title?",
      "a": "Upto is the most the employer says it will pay, not the starting offer. It can include incentives, which 42.1% of these descriptions mention. Ask what a fresher gets fixed each month."
    },
    {
      "q": "Is the salary mentioned in a job title in hand or CTC?",
      "a": "It depends on the title, so check the words next to the number. In hand means take-home pay; CTC and LPA include parts such as PF that you do not receive each month. Only 10.2% of these descriptions mention PF, ESI or health insurance."
    },
    {
      "q": "Are salary upto 30K jobs good for freshers?",
      "a": "They can be a fair start. 30K a month in hand works out to ₹3.6 lakh a year, the median stated pay across the whole index. Most of these roles are customer service or chat process, and 30.3% of descriptions mention night, rotational, US or UK shifts."
    },
    {
      "q": "Which roles put the salary in the job title most often?",
      "a": "Customer service, with 1,127 of the 3,390 listings (33.2%). Chat process (304), academic counsellor (246) and international voice process (241) come next. Academic counsellor roles have the higher median, ₹5 lakh a year."
    },
    {
      "q": "Why do some job titles say unlimited incentives?",
      "a": "Because part of the pay depends on targets. 42.1% of these descriptions mention incentives and 12.6% mention targets. Ask what the fixed pay is and how many people on the team actually reach the incentive."
    }
  ],
  "takeaway": {
    "sub": "What to remember before you click a title with pay in it",
    "items": [
      [
        "The title is a ceiling",
        "Upto is the top of the range; the median stated pay here is ₹4.5 lakh a year."
      ],
      [
        "Ask in hand or CTC",
        "The same yearly total can mean less money in your account each month."
      ],
      [
        "Incentives fill the gap",
        "42.1% of descriptions mention incentives, against 11.2% across the index."
      ],
      [
        "Few posters, many titles",
        "Ten employers post 66.0% of these listings, so one job can look like many."
      ],
      [
        "Email the process manager",
        "Send one small piece of work and follow up once."
      ]
    ]
  },
  "related": [
    {
      "slug": "urgent-hiring-job-titles-2026",
      "kicker": "Data",
      "title": "Urgent Hiring Jobs for Freshers 2026"
    },
    {
      "slug": "manager-in-fresher-job-titles-2026",
      "kicker": "Data",
      "title": "Manager Jobs for Freshers 2026"
    },
    {
      "slug": "studojo-jobs-index-december-2026",
      "kicker": "Index",
      "title": "Studojo Jobs Index, December 2026"
    }
  ],
  "dataset": {
    "name": "Studojo Jobs Index, 16 November to 4 December 2026: Salary in the Job Title 2026",
    "description": "3,390 active entry-level and internship listings for India posted 16 November to 4 December 2026 (listings that put pay in the title), with stated pay, locations, skills mentioned and posting days, from the Studojo Jobs Index.",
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
      <StuCta via="report-salary-in-job-title-report-2026" place="report-end" size="card" title={"Want the process manager, not the portal, to read your note?"} line={"Tell Stu the role, the city and the pay you want. Stu finds who is hiring, verifies their work email and writes a personal note. Nothing goes out until you start a campaign."} />
    </DataReport>
  );
}
