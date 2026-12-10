import { StuCta } from "~/components/site-b2c/StuCta";
import { DataReport, dataReportMeta, type DataReportContent } from "~/components/reports/DataReport";

// SEO-W3 (10 Dec 2026): a data report from the Studojo Jobs Index (India listings posted 16 November to 4 December 2026).
// The numbers come from the index pull of 5 Dec; the words passed the bulk content gate (no invented numbers, no retired claims).
const R: DataReportContent = {
  "slug": "apprenticeship-jobs-india-2026",
  "title": "Apprenticeship for Freshers 2026: 1,085 Listings, Fields and Pay",
  "short": "Apprenticeship for Freshers 2026",
  "description": "Apprenticeship for freshers in India: 1,085 listings say apprentice in the title, 738 of them internships. Only 47 jobs state pay, median ₹2.4 lakh a year.",
  "keywords": "apprenticeship for freshers, apprenticeship jobs in india, graduate apprenticeship, apprentice jobs 2026",
  "h1": "Apprenticeship for Freshers in India:",
  "h1em": "1,085 Listings, Mapped",
  "sub": "1,085 listings posted between 16 November and 4 December have apprentice or apprenticeship in the title. 738 (68.0%) are internships, Mumbai and Bengaluru have the most, and employers' own career sites carry 45.3%. Only 47 jobs and 11 internships state pay.",
  "published": "2026-12-10",
  "scope": "India · apprenticeship listings",
  "findings": [
    "Apprenticeship for freshers shows up in **1,085 listings** in the Studojo Jobs Index, and 738 of them (68.0%) are internships. These are listings, not seats in any government scheme.",
    "**The plain title Apprentice leads** with 228 listings (21.0%). Crew member titles, which usually mean restaurant or store floor work, add 138 for Apprentice Trainee Crew Member and 16 for Apprentice Crew Member.",
    "**BTech and diploma holders are named most.** Among 751 listings with a full description, 18.8% mention BTech, BE or computer science and 17.7% a diploma; BCom is in 9.3% and ITI in 9.2%.",
    "**Pay is rarely stated.** Only 47 jobs (13.5%) give a rupee figure, with a median of ₹2.4 lakh a year, and just 11 internships (1.5%) state a stipend, too few to call any figure typical.",
    "**Employers post 45.3% of these on their own career sites**, so the move that works is writing to the person who runs the programme or the team. Only 24 listings give an email; Stu finds who hires and writes a note you send from your own inbox."
  ],
  "stats": [
    {
      "num": "1,085",
      "label": "Apprenticeship listings, 16 Nov to 4 Dec 2026",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "₹2.4 lakh",
      "label": "Median stated pay a year, from the 47 jobs that state it (13.5%)",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "27.3%",
      "label": "Of listings with a full description ask for Excel",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    }
  ],
  "sections": [
    {
      "title": "What are apprenticeship jobs in India called?",
      "sub": "The ten most common titles, as posted",
      "paras": [
        "Apprenticeship for freshers in India mostly comes as a training role filed as an internship, not as a permanent job. We counted 1,085 listings in the Studojo Jobs Index, posted between 16 November and 4 December, whose title says apprentice or apprenticeship. 738 are filed as internships and 347 as entry-level jobs. The plain title Apprentice leads with 228 listings, and 298 different employers posted the full set.",
        "The titles split into two kinds. One is restaurant and store work: Apprentice Trainee Crew Member has 138 listings and Apprentice Crew Member 16. The other is plant and office work: the graduate, diploma and trade apprentice title, and the operations and production apprentice titles, have 14 listings each. Some titles in the table carry an employer's name or a programme tag, so the role groups in the next section are the cleaner guide.",
        "The terms show what you are signing up for. Among the 751 listings with a full description, 17.7% mention a portfolio, 16.4% say freshers and 10.8% mention a certificate. Hybrid work is in 8.4% and night or rotational shifts in 5.1%. A pre-placement offer is named in just 5 listings and a bond in 1. Ask whether a certificate is issued at the end and whether the apprenticeship can turn into a job."
      ],
      "chart": {
        "id": "raji222Terms",
        "kind": "hbar",
        "label": "What the listings say about the job: share that mention each term (751 listings with a full description)",
        "labels": [
          "a portfolio",
          "freshers",
          "a certificate",
          "hybrid",
          "targets",
          "night, rotational, US or UK shifts",
          "PF, ESI or health insurance",
          "incentives",
          "cab or transport",
          "a walk-in"
        ],
        "values": [
          17.7,
          16.4,
          10.8,
          8.4,
          5.6,
          5.1,
          4.4,
          3.6,
          2.8,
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
            "Apprentice",
            "228"
          ],
          [
            "Apprentice Trainee Crew Member",
            "138"
          ],
          [
            "Apprentice - Naps",
            "19"
          ],
          [
            "Eic Apprentice",
            "17"
          ],
          [
            "Apprentice Crew Member",
            "16"
          ],
          [
            "Graduate, Diploma & Trade Apprentice",
            "14"
          ],
          [
            "Apprentice - Operations",
            "14"
          ],
          [
            "Apprentice - Production",
            "14"
          ],
          [
            "Sales Apprentice(Nats)",
            "14"
          ],
          [
            "Apprentice Hiring For 2026- 2027",
            "11"
          ]
        ],
        "note": "Titles exactly as employers wrote them. 298 different employers posted these listings, and 5.6% of listings do not name the employer. Titles that name an employer are left out."
      },
      "callout": "**Lead:** Before you accept, ask two things: is a certificate issued, and how many apprentices were kept on last year?"
    },
    {
      "title": "Which fields offer a graduate apprenticeship?",
      "sub": "Role groups matched on the job title",
      "paras": [
        "Engineering leads. Graduate engineer trainee is the biggest role group with 42 listings (3.9%), and mechanical and electrical and electronics engineer add 7 each. HR has 29 (2.7%) and software developer 20 (1.8%). Customer service has 13, hotel and hospitality and technical support 12 each, and supply chain and logistics 11. Many titles say only Apprentice and match no group, so read the description for the function.",
        "The degrees named tell you who these are for. BTech, BE or computer science is mentioned in 18.8% of listings with a description and a diploma in 17.7%. BCom is in 9.3%, ITI in 9.2%, BSc in 6.4%, BA in 5.5% and BBA in 4.4%. 10th pass shows up in 4.4% and 12th pass in 4.0%. A graduate apprenticeship is open to commerce and science graduates too, not only engineers.",
        "Excel matters more here than across the whole index. It appears in 27.3% of these listings against 14.9% overall. Communication skills are in 55.9%, Python in 7.1%, English in 6.5%, SAP in 6.4% and SQL in 5.9%. If you can show clean Excel work, such as a tracker with formulas and checks, you already meet the most common hard skill in this set."
      ],
      "chart": {
        "id": "raji222Skills",
        "kind": "hbar",
        "label": "Share of listings that mention each skill (751 listings with a full description)",
        "labels": [
          "communication skills",
          "Excel",
          "Python",
          "English",
          "SAP",
          "SQL",
          "machine learning or generative AI",
          "cloud (AWS, Azure, GCP)",
          "negotiation",
          "ChatGPT or AI tools"
        ],
        "values": [
          55.9,
          27.3,
          7.1,
          6.5,
          6.4,
          5.9,
          4.9,
          4.5,
          4.3,
          3.6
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
            "graduate engineer trainee",
            "42",
            "3.9%"
          ],
          [
            "HR",
            "29",
            "2.7%"
          ],
          [
            "software developer",
            "20",
            "1.8%"
          ],
          [
            "customer service",
            "13",
            "1.2%"
          ],
          [
            "hotel and hospitality",
            "12",
            "1.1%"
          ],
          [
            "technical support",
            "12",
            "1.1%"
          ],
          [
            "supply chain and logistics",
            "11",
            "1.0%"
          ],
          [
            "lab and quality control",
            "8",
            "0.7%"
          ],
          [
            "accountant",
            "7",
            "0.6%"
          ],
          [
            "mechanical engineer",
            "7",
            "0.6%"
          ],
          [
            "electrical and electronics engineer",
            "7",
            "0.6%"
          ],
          [
            "recruiter and talent acquisition",
            "5",
            "0.5%"
          ]
        ],
        "note": "Role groups are matched on the job title; a title can match more than one group, and many titles (associate, executive, trainee) match none."
      }
    },
    {
      "title": "Where are apprentice jobs in 2026?",
      "sub": "Top cities named in the listings",
      "paras": [
        "Mumbai has the most with 183 listings (16.9%), then Bengaluru with 147 (13.5%). Chennai has 102 (9.4%) and Gurugram 101 (9.3%), almost level. Pune has 79 (7.3%), Hyderabad 67 (6.2%) and Ahmedabad 37 (3.4%). Noida has 22, Kochi 13 and Delhi 11. 154 listings name no city, and a listing can name more than one.",
        "Delhi is the surprise. It is third across the whole index with 8,702 listings, but only 11 apprentice listings name it, while Gurugram next door has 101. Chennai and Pune rank a little higher here than they do overall, which may reflect the plant and engineering work in the role groups. If you live near a manufacturing belt, look there before you look at a metro.",
        "This is on-site work. Only 5 listings (0.5%) are marked remote. Where we found them: company career sites and ATS pages carried 45.3%, Naukri 28.8%, LinkedIn 21.8% and Shine 4.0%. That is where they were posted, not a ranking, but it means an employer's own careers page is often where an apprenticeship appears first. Most were posted midweek: Wednesday had 231 and Thursday 228."
      ],
      "chart": {
        "id": "raji222Cities",
        "kind": "hbar",
        "label": "Where the listings are: top cities (Studojo Jobs Index, 16 Nov to 4 Dec 2026, n=1,085)",
        "labels": [
          "Mumbai",
          "Bengaluru",
          "Chennai",
          "Gurugram",
          "Pune",
          "Hyderabad",
          "Ahmedabad",
          "Noida",
          "Kochi",
          "Delhi"
        ],
        "values": [
          183,
          147,
          102,
          101,
          79,
          67,
          37,
          22,
          13,
          11
        ],
        "unit": "listings"
      }
    },
    {
      "title": "How much does an apprenticeship pay?",
      "sub": "47 jobs and 11 internships state pay",
      "paras": [
        "Few listings say. Only 47 of the 347 jobs (13.5%) state pay in rupees, far below the 30.5% across the whole index. Among those 47, the median is ₹2.4 lakh a year and the middle half runs from ₹2 lakh to ₹3.8 lakh, taking the top of each stated range. ₹2 to 3 lakh holds 22 jobs, ₹3 to 5 lakh holds 15 and under ₹2 lakh holds 10. None states more than ₹5 lakh.",
        "Internships say even less. Just 11 of the 738 internships (1.5%) state a stipend. Five sit between ₹10,000 and ₹20,000 a month, five between ₹20,000 and ₹40,000, and one above ₹40,000. That is too few to call any figure typical, so do not use it to judge an offer you get.",
        "Ask for the monthly stipend, whether it is paid every month, and whether PF or ESI is covered: 33 listings (4.4%) mention PF, ESI or health insurance. Get the answers in writing before you join. Never pay a fee to join an apprenticeship. A real one pays you, however little, and says so in the offer letter."
      ],
      "chart": {
        "id": "raji222Pay",
        "kind": "bar",
        "label": "Stated salary, top of range, per year (47 jobs that state pay in rupees)",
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
          10,
          22,
          15,
          0,
          0,
          0,
          0
        ],
        "unit": "listings"
      },
      "callout": "**Lead:** If the listing gives no stipend, ask before the interview, not after the offer."
    },
    {
      "title": "How do you get an apprenticeship as a fresher?",
      "sub": "Who to write to and what to send",
      "paras": [
        "Write to the person who runs the apprentices, not a general inbox. In a plant, that is the training or L&D head, or the production or maintenance manager. In a bank, store or office, it is the branch manager or the head of the function, such as operations or accounts. Only 24 listings (3.2% of those with a description) include an email, so you will usually need to find the name yourself.",
        "Send one small proof of work that fits the role. An engineering or diploma student sends a one-page note on a lab or workshop project, with two photos. A commerce student sends an Excel sheet that reconciles a sample bank statement. The email is three lines: your course and city, what you attached, and when you can start. Follow up once after four or five days, then stop.",
        "Mass applying throws away the edge you have here: apprenticeships are local, the batches are small and a named person decides. If you want the slow parts done, Stu finds roles that fit you and the person who can hire you, with a verified work email, and writes a short note that goes from your own inbox once you start a campaign. It does not mass apply."
      ]
    }
  ],
  "method": [
    "This report counts **1,085 listings** from the Studojo Jobs Index: active listings for India posted between 16 November and 4 December 2026, tagged entry-level or internship, as of our pull on 5 December 2026. A listing counts when its job title mentions apprentice or apprenticeship.",
    "Pay: 47 of 347 entry-level listings (13.5%) state a salary in rupees and 11 of 738 internships (1.5%) state a stipend. We use the top of each stated range, per year for jobs and per month for internships, and leave out listings that state no pay or pay in another currency.",
    "Skills and terms are counted on the 751 listings (69.2%) whose description has at least 200 characters, by keyword match, so one listing can count for several skills (cloud and AI mentions that come from one large employer's standard company description are not counted). The listings come from job boards (Naukri, LinkedIn, Shine, Internshala) and company career pages; the same opening posted in two places can appear twice, and listings that closed before 5 December are not counted.",
    "The sources the index reads change from month to month, so compare shares between editions, not counts. Studojo builds this index for Stu, its AI career agent, to match people to jobs and find who is hiring. The report describes listings, not hires, and 19 days of data is not a trend."
  ],
  "faq": [
    {
      "q": "What is an apprenticeship for freshers?",
      "a": "It is a training role, usually filed as an internship, where you learn on the job. In this data, 738 of the 1,085 apprentice listings (68.0%) are internships and 347 are entry-level jobs. Ask each employer about the contract, the stipend and the certificate."
    },
    {
      "q": "How many apprenticeship jobs are there in India?",
      "a": "We counted 1,085 listings with apprentice or apprenticeship in the title, posted between 16 November and 4 December 2026. Mumbai (183), Bengaluru (147), Chennai (102) and Gurugram (101) have the most. These are listings, not a count of seats."
    },
    {
      "q": "What is a graduate apprenticeship?",
      "a": "It is an apprenticeship open to degree holders. Graduate engineer trainee is the biggest role group here, with 42 listings, and BTech or BE is mentioned in 18.8% of listings with a description. BCom (9.3%) and BSc (6.4%) are named too."
    },
    {
      "q": "Can I do an apprenticeship after a diploma or ITI?",
      "a": "Yes. A diploma is mentioned in 17.7% of apprentice listings with a description and ITI in 9.2%. 14 listings use a graduate, diploma and trade apprentice title, and many plain Apprentice titles are open to both."
    },
    {
      "q": "What is the stipend for an apprenticeship?",
      "a": "Most listings do not say. Only 11 of the 738 internships state a stipend, too few to call any figure typical, and 47 jobs state pay with a median of ₹2.4 lakh a year. Ask for the monthly amount in writing."
    },
    {
      "q": "Where can I find apprentice jobs in 2026?",
      "a": "Start with employers' own careers pages: 45.3% of these listings were found on company career sites and ATS pages. Naukri carried 28.8% and LinkedIn 21.8%. Then write to the person who runs the programme."
    }
  ],
  "takeaway": {
    "sub": "Five things to do with this data",
    "items": [
      [
        "Check the title type",
        "Crew member titles mean store or restaurant work; operations and production titles mean plant or office work."
      ],
      [
        "Ask for the stipend",
        "Only 11 internships state one, so ask before the interview."
      ],
      [
        "Show Excel",
        "It is named in 27.3% of these listings, nearly double the 14.9% across the index."
      ],
      [
        "Look near plants",
        "Chennai, Pune and Gurugram rank high here, while Delhi has only 11 listings."
      ],
      [
        "Write to the programme owner",
        "Send one proof of work in three lines and follow up once."
      ]
    ]
  },
  "related": [
    {
      "slug": "freelance-jobs-for-freshers-india-2026",
      "kicker": "Data",
      "title": "Freelance Jobs for Freshers 2026"
    },
    {
      "slug": "trainee-jobs-for-freshers-india-2026",
      "kicker": "Data",
      "title": "Trainee Jobs for Freshers 2026"
    },
    {
      "slug": "studojo-jobs-index-december-2026",
      "kicker": "Index",
      "title": "Studojo Jobs Index, December 2026"
    }
  ],
  "dataset": {
    "name": "Studojo Jobs Index, 16 November to 4 December 2026: Apprenticeship for Freshers 2026",
    "description": "1,085 active entry-level and internship listings for India posted 16 November to 4 December 2026 (apprenticeship listings), with stated pay, locations, skills mentioned and posting days, from the Studojo Jobs Index.",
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
      <StuCta via="report-apprenticeship-jobs-india-2026" place="report-end" size="card" title={"Looking for an apprenticeship that teaches you something real?"} line={"Tell Stu the field, the city and the stipend you want. Stu finds roles that fit and the person who hires, then writes a short email you send from your own inbox."} />
    </DataReport>
  );
}
