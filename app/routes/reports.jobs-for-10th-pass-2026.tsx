import { StuCta } from "~/components/site-b2c/StuCta";
import { DataReport, dataReportMeta, type DataReportContent } from "~/components/reports/DataReport";

// SEO-DEC (5 Dec 2026): a data report from the Studojo Jobs Index (India listings posted 16 November to 4 December 2026).
// The numbers come from the index pull of 5 Dec; the words passed the bulk content gate (no invented numbers, no retired claims).
const R: DataReportContent = {
  "slug": "jobs-for-10th-pass-2026",
  "title": "Jobs for 10th Pass 2026: 2,848 Listings, Roles, Pay and Red Flags",
  "short": "Jobs for 10th Pass 2026",
  "description": "Jobs for 10th pass: 2,848 listings mention it, led by picker and packer, security and delivery roles. 2,089 state pay. See cities, pay and fee red flags.",
  "keywords": "jobs for 10th pass, 10th pass job, 10th pass jobs for freshers, sslc pass jobs",
  "h1": "Jobs for 10th Pass in India:",
  "h1em": "What 2,848 Listings Show",
  "sub": "2,848 listings posted between 16 November and 4 December mention 10th pass. Picker and packer, security, delivery and data entry titles lead, and 2,089 jobs state pay. A handful of employers post more than half of them, and a fee to get hired is a red flag.",
  "published": "2026-12-05",
  "scope": "India · 10th pass",
  "findings": [
    "Jobs for 10th pass show up in **2,848 listings** in the Studojo Jobs Index, and 2,813 of them are full-time jobs. Picker / Packer alone accounts for 378 listings (13.3%).",
    "**Warehouse work leads by far.** The warehouse group has 411 listings (14.4%), data entry 197 (6.9%) and customer service 127 (4.5%), with security at 89 and delivery at 75.",
    "**A handful of employers post most of these.** 948 employers posted listings, but the ten biggest hold 52.5% of them, so a few large hirers shape the titles and pay you see.",
    "**Most jobs state pay, and benefits are common.** 2,089 jobs (74.3%) give a rupee figure, and 1,502 listings (52.7%) mention PF, ESI or health insurance.",
    "**Never pay to get hired, and go to the person who runs the site.** 23 listings mention a registration, training or deposit fee. Stu finds the manager who hires and writes a short note you send from your own inbox."
  ],
  "stats": [
    {
      "num": "2,848",
      "label": "Listings that mention 10th pass, 16 Nov to 4 Dec 2026",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "₹5 lakh",
      "label": "Median stated pay a year, from the 2,089 jobs that state it (74.3%)",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "1.2%",
      "label": "Of these listings are internships",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    }
  ],
  "sections": [
    {
      "title": "Which jobs mention 10th pass?",
      "sub": "Role groups matched on the job title",
      "paras": [
        "Jobs for 10th pass are mostly hands-on, full-time work. We counted 2,848 listings posted between 16 November and 4 December whose description mentions 10th pass. That is a mention, not always the minimum: many listings name several qualifications, and 472 of these also mention a diploma, 128 mention 12th pass and 89 mention ITI. Only 35 are internships (1.2%), so this slice is almost all jobs.",
        "The warehouse group is the biggest with 411 listings (14.4%). Data entry has 197 (6.9%), customer service 127 (4.5%), travel and visa 110 (3.9%) and telecaller 101 (3.5%). Security has 89, hotel and hospitality 76 and delivery 75. Field sales has 66, loans 54, gold loan 43 and chef and kitchen 35. Most of this is physical, on-site or phone work.",
        "The terms in these listings are unusually clear. Freshers are mentioned in 62.4%, work from office in 53.5% and PF, ESI or health insurance in 52.7%, far above the 7.1% across the whole index. Targets appear in 22.1%, night or rotational shifts in 19.5% and incentives in 19.2%. A two-wheeler or driving licence is mentioned in 141 listings (5.0%), which matters for delivery and field roles."
      ],
      "chart": {
        "id": "rjf1p287Terms",
        "kind": "hbar",
        "label": "What the listings say about the job: share that mention each term (2,848 listings with a full description)",
        "labels": [
          "freshers",
          "work from office",
          "PF, ESI or health insurance",
          "targets",
          "night, rotational, US or UK shifts",
          "incentives",
          "a certificate",
          "immediate joining",
          "work from home",
          "a two-wheeler or driving licence"
        ],
        "values": [
          62.4,
          53.5,
          52.7,
          22.1,
          19.5,
          19.2,
          15.2,
          10.0,
          10.0,
          5.0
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
            "warehouse",
            "411",
            "14.4%"
          ],
          [
            "data entry",
            "197",
            "6.9%"
          ],
          [
            "customer service",
            "127",
            "4.5%"
          ],
          [
            "travel and visa",
            "110",
            "3.9%"
          ],
          [
            "telecaller",
            "101",
            "3.5%"
          ],
          [
            "security",
            "89",
            "3.1%"
          ],
          [
            "hotel and hospitality",
            "76",
            "2.7%"
          ],
          [
            "delivery",
            "75",
            "2.6%"
          ],
          [
            "field sales",
            "66",
            "2.3%"
          ],
          [
            "loans",
            "54",
            "1.9%"
          ],
          [
            "gold loan",
            "43",
            "1.5%"
          ],
          [
            "chef and kitchen",
            "35",
            "1.2%"
          ]
        ],
        "note": "Role groups are matched on the job title; a title can match more than one group, and many titles (associate, executive, trainee) match none."
      },
      "callout": "**Lead:** PF and ESI are mentioned in more than half of these listings. Ask for them in writing before you join."
    },
    {
      "title": "What are the most common 10th pass job titles?",
      "sub": "Titles exactly as employers wrote them",
      "paras": [
        "Picker / Packer is the top title with 378 listings (13.3%). Security Guard has 66, Lady Guard 42, Delivery Boy Biker 41 and Gold Loan Officer 31. Field Sales Executive has 16. Three of the top ten are data entry titles that put 10th pass in the title itself, with 17, 16 and 15 listings, and a graduate, diploma and trade apprentice title has 14.",
        "A handful of employers post most of this slice. 948 employers posted listings, but the ten biggest hold 52.5% of them, against 10.5% across the whole index. When the same title shows up again and again, read the description closely and check who is actually hiring before you share any documents or your phone number widely.",
        "The skills asked for are basic. Communication skills appear in 67.2% of listings, English in 9.9%, Hindi in 5.1% and Excel in 4.0%. Calling or telecalling is in 3.5%. Speaking clearly matters more here than any certificate, so practise a short introduction of yourself out loud before you call or walk in."
      ],
      "chart": {
        "id": "rjf1p287Skills",
        "kind": "hbar",
        "label": "Share of listings that mention each skill (2,848 listings with a full description)",
        "labels": [
          "communication skills",
          "English",
          "Hindi",
          "Excel",
          "calling or telecalling",
          "CRM tools (Salesforce, HubSpot or similar)",
          "negotiation",
          "SAP",
          "cloud (AWS, Azure, GCP)",
          "social media"
        ],
        "values": [
          67.2,
          9.9,
          5.1,
          4.0,
          3.5,
          2.3,
          1.8,
          1.0,
          0.9,
          0.6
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
            "Picker / Packer",
            "378"
          ],
          [
            "Security Guard",
            "66"
          ],
          [
            "Lady Guard",
            "42"
          ],
          [
            "Delivery Boy Biker",
            "41"
          ],
          [
            "Gold Loan Officer",
            "31"
          ],
          [
            "10Th Pass Freshers For Data Entry Operator",
            "17"
          ],
          [
            "Hiring Fresher / Data Entry Operator / 10Th Pass",
            "16"
          ],
          [
            "Field Sales Executive",
            "16"
          ],
          [
            "Interview For Data Entry Operator // 10Th Pass - Freshers",
            "15"
          ],
          [
            "Graduate, Diploma & Trade Apprentice",
            "14"
          ]
        ],
        "note": "Titles exactly as employers wrote them. 948 different employers posted these listings, and 0.0% of listings do not name the employer."
      }
    },
    {
      "title": "Where are the 10th pass jobs for freshers?",
      "sub": "Top cities in the slice",
      "paras": [
        "Mumbai has the most listings with 354 (12.4%), then Bengaluru with 228 (8.0%). Kolkata has 138 and Delhi 136, 4.8% each. Chennai has 80, Hyderabad and Patna 70 each, Ahmedabad 59, and Pune and Bhubaneswar 52 each. A listing can name more than one city, and 151 name none. Mumbai alone has more than Kolkata and Delhi together.",
        "Patna and Bhubaneswar in the top ten is the surprise. Neither makes the top ten across the whole index, and Kolkata ranks third here against ninth overall. If you live in Bihar, Odisha or Bengal, look at what is posted near home before you plan a move to a metro.",
        "268 listings (9.4%) are marked remote and 286 (10.0%) mention work from home. Treat home-based offers with extra care: ask for the employer's name, an address and a written offer. Where we found them: company career sites and ATS pages carried 81.3%, Shine 9.3%, Naukri 5.8% and LinkedIn 3.3%. That is not a ranking, but it means most of these jobs sit on employers' own pages."
      ],
      "chart": {
        "id": "rjf1p287Cities",
        "kind": "hbar",
        "label": "Where the listings are: top cities (Studojo Jobs Index, 16 Nov to 4 Dec 2026, n=2,848)",
        "labels": [
          "Mumbai",
          "Bengaluru",
          "Kolkata",
          "Delhi",
          "Chennai",
          "Hyderabad",
          "Patna",
          "Ahmedabad",
          "Pune",
          "Bhubaneswar"
        ],
        "values": [
          354,
          228,
          138,
          136,
          80,
          70,
          70,
          59,
          52,
          52
        ],
        "unit": "listings"
      }
    },
    {
      "title": "What is the salary for a 10th pass job?",
      "sub": "2,089 jobs state pay in rupees",
      "paras": [
        "The median stated salary is ₹5 lakh a year, with a middle half from ₹2.5 lakh to ₹7 lakh. That is the top of each stated range for the 2,089 jobs (74.3%) that give a rupee figure. Do not read the median as typical take-home pay. A handful of employers post more than half these listings, so their pay ranges weigh heavily on it.",
        "The bands split in two. ₹5 to 8 lakh has 857 jobs (41.0%) and ₹2 to 3 lakh has 567 (27.1%). ₹3 to 5 lakh has 264 (12.6%), under ₹2 lakh has 204 (9.8%) and ₹8 to 12 lakh has 168 (8.0%). Only 23 jobs state ₹12 to 20 lakh and 6 state more.",
        "Targets are mentioned in 22.1% of listings and incentives in 19.2%, so part of a stated figure can depend on hitting numbers. Ask three things before you join: the fixed amount each month, whether PF and ESI are deducted and paid, and the shift timing. A bond or service agreement is mentioned in 49 listings (1.7%), so read anything you sign."
      ],
      "chart": {
        "id": "rjf1p287Pay",
        "kind": "bar",
        "label": "Stated salary, top of range, per year (2,089 jobs that state pay in rupees)",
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
          204,
          567,
          264,
          857,
          168,
          23,
          6
        ],
        "unit": "listings"
      },
      "callout": "**Lead:** Ask for the fixed monthly amount in writing. The top of a range is not your salary."
    },
    {
      "title": "What jobs can you get after 10th pass?",
      "sub": "Who to talk to and what to show",
      "paras": [
        "Go to the person who runs the work, not a middleman. For warehouse jobs, that is the warehouse or shift supervisor. For security, the site supervisor or the agency's branch manager. For delivery, the hub or store manager. For data entry or calling, the team lead. Only 17 listings (0.6%) put an email in the description, so call the branch or walk in: 90 listings mention a walk-in.",
        "Bring or send one simple proof. For delivery, a photo of your driving licence and a list of the areas you know well. For data entry, a typed page with your typing speed noted honestly. For calling or sales, a short voice note introducing yourself. If you write, keep it to three lines: your name and area, the job you want, and when you can start.",
        "Never pay to get hired. 23 listings mention a registration, training or deposit fee, and that is a red flag: a real employer pays you, not the other way round. Follow up once, then move on. If you have an email address, Stu can do the slow part: it finds who is hiring, verifies their work email and writes a short note you send from your own inbox."
      ]
    }
  ],
  "method": [
    "This report counts **2,848 listings** from the Studojo Jobs Index: active listings for India posted between 16 November and 4 December 2026, tagged entry-level or internship, as of our pull on 5 December 2026. A listing counts when its description (200 or more characters) mentions 10th pass, by keyword match.",
    "Pay: 2,089 of 2,813 entry-level listings (74.3%) state a salary in rupees and 6 of 35 internships (17.1%) state a stipend. We use the top of each stated range, per year for jobs and per month for internships, and leave out listings that state no pay or pay in another currency.",
    "Skills and terms are counted on the 2,848 listings (100.0%) whose description has at least 200 characters, by keyword match, so one listing can count for several skills (cloud and AI mentions that come from one large employer's standard company description are not counted). The listings come from job boards (Shine, Naukri, LinkedIn, Internshala) and company career pages; the same opening posted in two places can appear twice, and listings that closed before 5 December are not counted.",
    "The sources the index reads change from month to month, so compare shares between editions, not counts. Studojo builds this index for Stu, its AI career agent, to match people to jobs and find who is hiring. The report describes listings, not hires, and 19 days of data is not a trend."
  ],
  "faq": [
    {
      "q": "Which 10th pass job is posted most often?",
      "a": "Picker / Packer, with 378 listings (13.3%). Security Guard has 66, Lady Guard 42, Delivery Boy Biker 41 and Gold Loan Officer 31. By role group, warehouse leads with 411, then data entry with 197."
    },
    {
      "q": "Are there 10th pass jobs for freshers?",
      "a": "Yes. 1,777 listings (62.4%) mention freshers, far more than the 27.0% across the whole index. Almost all are full-time: only 35 of the 2,848 listings are internships."
    },
    {
      "q": "How much does a 10th pass job pay?",
      "a": "Among 2,089 jobs that state pay, the median is ₹5 lakh a year and the middle half runs from ₹2.5 lakh to ₹7 lakh. That is the top of each stated range, and a few employers post most of these listings, so ask for the fixed monthly amount."
    },
    {
      "q": "Are SSLC pass jobs the same as 10th pass jobs?",
      "a": "Yes. SSLC is the 10th standard certificate in states such as Karnataka, Kerala and Tamil Nadu, so a job that asks for 10th pass is open to you. We counted 2,848 listings that mention 10th pass."
    },
    {
      "q": "Should I pay a fee to get a 10th pass job?",
      "a": "No. 23 listings mention a registration, training or deposit fee, and that is a red flag. Do not pay, and do not hand over original documents, until you have a written offer from a named employer."
    },
    {
      "q": "Which city has the most jobs for 10th pass?",
      "a": "Mumbai has 354 listings and Bengaluru 228. Kolkata has 138 and Delhi 136, and Patna and Bhubaneswar both make the top ten. 268 listings are marked remote."
    }
  ],
  "takeaway": {
    "sub": "What to remember about jobs for 10th pass",
    "items": [
      [
        "Warehouse work leads",
        "411 listings in the warehouse group, and Picker / Packer is the top title with 378."
      ],
      [
        "A few employers dominate",
        "The ten biggest post 52.5% of these listings."
      ],
      [
        "Pay is usually stated",
        "2,089 jobs (74.3%) give a figure. Ask for the fixed monthly part."
      ],
      [
        "Benefits are common",
        "52.7% mention PF, ESI or health insurance. Get it in writing."
      ],
      [
        "Never pay to be hired",
        "23 listings mention a fee or deposit. Walk away from those."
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
    "name": "Studojo Jobs Index, 16 November to 4 December 2026: Jobs for 10th Pass 2026",
    "description": "2,848 active entry-level and internship listings for India posted 16 November to 4 December 2026 (10th pass), with stated pay, locations, skills mentioned and posting days, from the Studojo Jobs Index.",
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
      <StuCta via="report-jobs-for-10th-pass-2026" place="report-end" size="card" title={"Want to reach the person hiring for 10th pass jobs?"} line={"Tell Stu the job, the city and the pay you want. Stu finds who is hiring, verifies their work email and writes a short note. Nothing goes out until you start a campaign."} />
    </DataReport>
  );
}
