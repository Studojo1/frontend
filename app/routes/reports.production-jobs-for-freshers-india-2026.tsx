import { StuCta } from "~/components/site-b2c/StuCta";
import { DataReport, dataReportMeta, type DataReportContent } from "~/components/reports/DataReport";

// SEO-DEC (5 Dec 2026): a data report from the Studojo Jobs Index (India listings posted 16 November to 4 December 2026).
// The numbers come from the index pull of 5 Dec; the words passed the bulk content gate (no invented numbers, no retired claims).
const R: DataReportContent = {
  "slug": "production-jobs-for-freshers-india-2026",
  "title": "Production Engineer Jobs for Freshers in India 2026: 409 Listings",
  "short": "Production Engineer Jobs for Freshers 2026",
  "description": "Production engineer jobs for freshers in India: 409 listings, led by Chennai and Pune. 31.2% state pay, with a median top of range of ₹3.6 lakh a year.",
  "keywords": "production engineer jobs for freshers, production supervisor jobs for freshers, manufacturing jobs for freshers",
  "h1": "Production Engineer Jobs for Freshers in India:",
  "h1em": "Where the Plants Are Hiring",
  "sub": "Production engineer jobs for freshers are plant jobs: 409 listings in the Studojo Jobs Index, led by Chennai (47) and Pune (46). 117 of 375 jobs (31.2%) state pay, with a median top of range of ₹3.6 lakh a year, and 30.6% of descriptions mention a diploma.",
  "published": "2026-12-05",
  "scope": "India · production and manufacturing · freshers and interns",
  "findings": [
    "**Production engineer jobs for freshers lead this group**: Production Engineer is the title on 50 of 409 listings (12.2%), with Production Supervisor on 30 and Production Trainee on 14.",
    "**Chennai, Pune and Gujarat lead**: Chennai has 47 listings and Pune 46, while Ahmedabad (39) and Vadodara (13) put two Gujarat cities in the top ten.",
    "**117 jobs (31.2%) state pay**, with a median top of range of ₹3.6 lakh a year and 58.1% in the ₹3 to 5 lakh band. None of the 34 internships states a stipend.",
    "**A diploma is named more often than a degree**: 30.6% of descriptions mention a diploma, 21.6% BTech or BE and 12.8% ITI, and 24.2% mention targets.",
    "**Email the production manager with a shop-floor fix**: one page from your project, sent to the person who runs the line, says more than a CV. Stu finds that person and sends your note from your own inbox."
  ],
  "stats": [
    {
      "num": "409",
      "label": "Production and manufacturing listings in India, 16 Nov to 4 Dec 2026",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "₹3.6 lakh",
      "label": "Median stated pay a year, from the 117 jobs that state it (31.2%)",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "14.6%",
      "label": "Of listings with a full description ask for Excel",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    }
  ],
  "sections": [
    {
      "title": "What do production engineer jobs for freshers involve?",
      "sub": "Production Engineer, Supervisor and Trainee lead the titles.",
      "paras": [
        "Production engineer jobs for freshers put you on the factory floor. Your job is to help a line or a section hit its daily output with the right quality and safely: you plan the shift, track machine stoppages, sort out the operators' issues, fill production reports and work with maintenance and quality to fix what slows the line. Production Engineer is the title on 50 of 409 listings (12.2%) in this index.",
        "Production Supervisor has 30 listings (7.3%), the role that runs a shift and its operators. Production Trainee has 14 and Production Executive 12, and Manufacturing Engineer has 10, which leans more toward improving the process than running it. Smaller titles show the range of plants: a pilot plant trainee (4), Plant Operator (3), an instrumentation role in plant engineering (3) and a CAD and technical drawings intern (2).",
        "301 different employers posted these listings and the ten busiest hold 11.2%, so this is many plants hiring a few people each. 11.0% do not name the employer. 34 listings (8.3%) are internships, and none states a stipend. Trainee titles are a common first step for a fresh diploma or BTech graduate, often with time in several sections before you get a line of your own."
      ],
      "chart": {
        "id": "rpjffi269Mix",
        "kind": "doughnut",
        "label": "Full-time entry-level jobs vs internships (Studojo Jobs Index, 16 Nov to 4 Dec 2026, n=409)",
        "labels": [
          "Entry-level jobs",
          "Internships"
        ],
        "values": [
          375,
          34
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
            "Production Engineer",
            "50"
          ],
          [
            "Production Supervisor",
            "30"
          ],
          [
            "Production Trainee",
            "14"
          ],
          [
            "Production Executive",
            "12"
          ],
          [
            "Manufacturing Engineer",
            "10"
          ],
          [
            "Trainee - Pilot Plant",
            "4"
          ],
          [
            "Plant Operator",
            "3"
          ],
          [
            "Executive N - Plant Engineering (Instrumentation)",
            "3"
          ],
          [
            "Helper - Utility Hand Plant Operations",
            "3"
          ],
          [
            "Cad, Technical Drawings & Manufacturing Intern",
            "2"
          ]
        ],
        "note": "Titles exactly as employers wrote them. 301 different employers posted these listings, and 11.0% of listings do not name the employer."
      }
    },
    {
      "title": "Where are manufacturing jobs for freshers in India?",
      "sub": "Chennai and Pune lead, and Gujarat follows.",
      "paras": [
        "Chennai has 47 listings (11.5%) and Pune 46 (11.2%), almost level. Ahmedabad is third with 39 (9.5%), ahead of Mumbai with 30 and Bengaluru with 26. Hyderabad has 19, Delhi 16, Vadodara 13, Nagpur 8 and Kolkata 7. That order looks nothing like the whole index, where Bengaluru and Mumbai lead.",
        "Chennai and Pune are large auto and engineering manufacturing centres, and Ahmedabad and Vadodara sit in Gujarat's industrial belt. Vadodara and Nagpur are not among the index's ten biggest cities at all, yet both make this list. Many plants sit in industrial areas outside the city itself, so the city in a listing can mean a long daily commute.",
        "28 listings name no city and 4 are marked remote, but production work is done on site. 3.2% of descriptions say work from office, and 2.0% ask for a two-wheeler or driving licence, which matters when a plant is far from a bus route. Ask whether the company runs a staff bus before you accept."
      ],
      "chart": {
        "id": "rpjffi269Cities",
        "kind": "hbar",
        "label": "Where the listings are: top cities (Studojo Jobs Index, 16 Nov to 4 Dec 2026, n=409)",
        "labels": [
          "Chennai",
          "Pune",
          "Ahmedabad",
          "Mumbai",
          "Bengaluru",
          "Hyderabad",
          "Delhi",
          "Vadodara",
          "Nagpur",
          "Kolkata"
        ],
        "values": [
          47,
          46,
          39,
          30,
          26,
          19,
          16,
          13,
          8,
          7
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
            "Chennai",
            "47",
            "11.5%"
          ],
          [
            "Pune",
            "46",
            "11.2%"
          ],
          [
            "Ahmedabad",
            "39",
            "9.5%"
          ],
          [
            "Mumbai",
            "30",
            "7.3%"
          ],
          [
            "Bengaluru",
            "26",
            "6.4%"
          ],
          [
            "Hyderabad",
            "19",
            "4.6%"
          ],
          [
            "Delhi",
            "16",
            "3.9%"
          ],
          [
            "Vadodara",
            "13",
            "3.2%"
          ],
          [
            "Nagpur",
            "8",
            "2.0%"
          ],
          [
            "Kolkata",
            "7",
            "1.7%"
          ]
        ],
        "note": "A listing can name more than one city. 4 listings are marked remote and 28 name no city."
      }
    },
    {
      "title": "What is the production engineer salary for freshers?",
      "sub": "A median top of ₹3.6 lakh a year, from 117 jobs.",
      "paras": [
        "117 of 375 jobs state pay in rupees (31.2%), close to the 30.5% across the whole index. The median top of range is ₹3.6 lakh a year, the same as the index median, and the middle half runs from ₹3 lakh to ₹4.2 lakh. 68 jobs (58.1%) sit in the ₹3 to 5 lakh band, so most stated offers cluster in the middle.",
        "Below that, 19 jobs (16.2%) top out at ₹2 to 3 lakh and 7 (6.0%) under ₹2 lakh. Above it, 20 jobs (17.1%) reach ₹5 to 8 lakh, one reaches ₹8 to 12 lakh and 2 reach ₹12 to 20 lakh. If an offer sits well below ₹3 lakh, ask what the role leaves out, such as PF or a shift allowance.",
        "None of the 34 internships states a stipend, and 68.8% of jobs give no figure. 8.2% of descriptions mention PF, ESI or health insurance and 7.0% mention night, rotational, US or UK shifts, which in a plant usually means rotating shifts. Ask about shift allowance, canteen and transport, since they change what you take home."
      ],
      "chart": {
        "id": "rpjffi269Pay",
        "kind": "bar",
        "label": "Stated salary, top of range, per year (117 jobs that state pay in rupees)",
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
          7,
          19,
          68,
          20,
          1,
          2,
          0
        ],
        "unit": "listings"
      },
      "callout": "**Ask this:** is there a shift allowance or overtime on top of the stated pay?"
    },
    {
      "title": "What do production engineer listings ask for?",
      "sub": "Output targets, shifts and a diploma or degree.",
      "paras": [
        "Of the 343 listings with a full description, 24.2% mention targets and 23.9% say freshers. In a plant, targets mean output, quality and safety numbers for your line, not sales. PF, ESI or health insurance appears in 8.2%, shifts in 7.0%, a certificate and women candidates in 4.1% each, and a walk-in in 2.9%.",
        "Degrees appear as mentions, and many listings name several. 30.6% mention a diploma, 21.6% BTech, BE or computer science and 12.8% ITI, with BSc in 5.2% and MSc in 3.2%. In this group a diploma is named more often than an engineering degree, so if you hold one, apply with confidence and lead with your branch.",
        "Software is a small part of the ask. Communication skills are in 33.8% of descriptions, Excel in 14.6%, English in 6.7% and SAP in 5.5%. Tamil appears in 4.7%, which fits Chennai's lead. One listing mentions a registration, training or deposit fee: a real employer should not charge you to join, so walk away from any that does."
      ],
      "chart": {
        "id": "rpjffi269Terms",
        "kind": "hbar",
        "label": "What the listings say about the job: share that mention each term (343 listings with a full description)",
        "labels": [
          "targets",
          "freshers",
          "PF, ESI or health insurance",
          "night, rotational, US or UK shifts",
          "a certificate",
          "work from office",
          "a walk-in",
          "immediate joining",
          "a portfolio",
          "a two-wheeler or driving licence"
        ],
        "values": [
          24.2,
          23.9,
          8.2,
          7.0,
          4.1,
          3.2,
          2.9,
          2.3,
          2.3,
          2.0
        ],
        "unit": "%"
      }
    },
    {
      "title": "How do you get a production engineer job as a fresher?",
      "sub": "Show the production manager you can improve a line.",
      "paras": [
        "An average opening draws about 242 applications (Business Insider data, cited by The Interview Guys, April 2026). In a plant, the person who feels an empty seat first is the production manager or plant head, not the portal. With 301 employers each hiring a few people, a direct note to that person is worth more than one more click.",
        "Who to email: the production manager, the plant head or the shift in-charge for the section named in the title, with the plant HR head as a second contact. Proof: one page from your final-year project, internship or a plant visit, such as a cycle-time study, a simple line-balancing sheet or a root-cause write-up with one photo or sketch.",
        "The email, in three lines: your diploma or degree and branch, the one-page fix attached, and that you are ready for shifts and can join soon. Follow up once after a week. Stu does the slow parts: it finds the production or plant head with a verified work email, writes the note from your real work and sends it from your own inbox once you start a campaign."
      ]
    }
  ],
  "method": [
    "This report counts **409 listings** from the Studojo Jobs Index: active listings for India posted between 16 November and 4 December 2026, tagged entry-level or internship, as of our pull on 5 December 2026. A listing counts as production and manufacturing when its job title matches that role (the most common titles here: \"Production Engineer\", \"Production Supervisor\", \"Production Trainee\").",
    "Pay: 117 of 375 entry-level listings (31.2%) state a salary in rupees and 0 of 34 internships (0.0%) state a stipend. We use the top of each stated range, per year for jobs and per month for internships, and leave out listings that state no pay or pay in another currency.",
    "Skills and terms are counted on the 343 listings (83.9%) whose description has at least 200 characters, by keyword match, so one listing can count for several skills (cloud and AI mentions that come from one large employer's standard company description are not counted). The listings come from job boards (Naukri, Shine, LinkedIn, Internshala) and company career pages; the same opening posted in two places can appear twice, and listings that closed before 5 December are not counted.",
    "The sources the index reads change from month to month, so compare shares between editions, not counts. Studojo builds this index for Stu, its AI career agent, to match people to jobs and find who is hiring. The report describes listings, not hires, and 19 days of data is not a trend."
  ],
  "faq": [
    {
      "q": "How many production engineer jobs for freshers are there in India?",
      "a": "The Studojo Jobs Index has 409 production and manufacturing listings posted between 16 November and 4 December 2026: 375 jobs and 34 internships, from 301 employers. Production Engineer is the title on 50 of them."
    },
    {
      "q": "What is the salary of a production engineer fresher?",
      "a": "Among the 117 jobs that state pay, the median top of range is ₹3.6 lakh a year, and the middle half runs from ₹3 lakh to ₹4.2 lakh. 58.1% of those jobs sit in ₹3 to 5 lakh."
    },
    {
      "q": "Are there production supervisor jobs for freshers?",
      "a": "Yes. Production Supervisor is the second most common title with 30 listings (7.3%), and 23.9% of descriptions say freshers. A diploma is mentioned in 30.6% of descriptions and ITI in 12.8%."
    },
    {
      "q": "Can a diploma holder get a manufacturing job?",
      "a": "Yes. A diploma is mentioned in 30.6% of descriptions, more than BTech or BE at 21.6%, and ITI in 12.8%. Production Trainee, with 14 listings, is a common way in."
    },
    {
      "q": "Which city has the most manufacturing jobs for freshers?",
      "a": "Chennai, with 47 listings (11.5%), just ahead of Pune with 46 (11.2%). Ahmedabad is third with 39, and Vadodara (13) and Nagpur (8) also make the top ten."
    },
    {
      "q": "Do production jobs have night shifts?",
      "a": "Some do. 7.0% of descriptions mention night, rotational, US or UK shifts, which in a plant usually means rotating shifts. Ask about shift allowance before you accept."
    }
  ],
  "takeaway": {
    "sub": "Before you walk onto the shop floor.",
    "items": [
      [
        "Lead with your branch",
        "A diploma is in 30.6% of descriptions and BTech in 21.6%."
      ],
      [
        "Talk in output",
        "24.2% mention targets, so say what you improved and by how much."
      ],
      [
        "Look at Chennai, Pune and Gujarat",
        "They hold the top three spots, and Vadodara adds 13."
      ],
      [
        "Learn Excel and SAP basics",
        "Excel is in 14.6% of descriptions and SAP in 5.5%."
      ],
      [
        "Never pay to join",
        "One listing here mentions a fee. Walk away from any that asks."
      ]
    ]
  },
  "related": [
    {
      "slug": "quality-engineer-jobs-for-freshers-india-2026",
      "kicker": "Role",
      "title": "Quality Engineer Jobs for Freshers 2026"
    },
    {
      "slug": "draftsman-jobs-for-freshers-india-2026",
      "kicker": "Role",
      "title": "Draughtsman Jobs for Freshers 2026"
    },
    {
      "slug": "studojo-jobs-index-december-2026",
      "kicker": "Index",
      "title": "Studojo Jobs Index, December 2026"
    }
  ],
  "dataset": {
    "name": "Studojo Jobs Index, 16 November to 4 December 2026: Production Engineer Jobs for Freshers 2026",
    "description": "409 active entry-level and internship listings for India posted 16 November to 4 December 2026 (production and manufacturing), with stated pay, locations, skills mentioned and posting days, from the Studojo Jobs Index.",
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
      <StuCta via="report-production-jobs-for-freshers-india-2026" place="report-end" size="card" title={"Want the plant head's email, not one more portal form?"} line={"Tell Stu the role, the city and the pay you want. Stu finds who is hiring, verifies their work email and writes a short note from your real work. It sends from your own inbox only after you start a campaign."} />
    </DataReport>
  );
}
