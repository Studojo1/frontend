import { StuCta } from "~/components/site-b2c/StuCta";
import { DataReport, dataReportMeta, type DataReportContent } from "~/components/reports/DataReport";

// SEO-DEC (5 Dec 2026): a data report from the Studojo Jobs Index (India listings posted 16 November to 4 December 2026).
// The numbers come from the index pull of 5 Dec; the words passed the bulk content gate (no invented numbers, no retired claims).
const R: DataReportContent = {
  "slug": "jobs-for-mtech-freshers-2026",
  "title": "Jobs for MTech Freshers 2026: Roles, Skills, Cities and Stated Pay",
  "short": "Jobs for MTech Freshers 2026",
  "description": "Jobs for MTech freshers: 666 listings in the Studojo Jobs Index. Python shows up in 28.5%, 22.1% are internships, and the median stated pay is ₹4.8 lakh.",
  "keywords": "jobs for mtech freshers, jobs after mtech, mtech fresher jobs, mtech graduate jobs",
  "h1": "Jobs for MTech Freshers in India:",
  "h1em": "Inside 666 Listings",
  "sub": "666 listings posted between 16 November and 4 December mention MTech, and 86.3% of them also mention a BTech or BE. AI and machine learning is the biggest role group, with just 30. 113 jobs state pay, with a median of ₹4.8 lakh a year.",
  "published": "2026-12-05",
  "scope": "India · MTech",
  "findings": [
    "**666 listings for MTech freshers** were posted between 16 November and 4 December 2026 by 440 employers. 519 are jobs and 147 are internships (22.1%), well above the 14.3% internship share across the index.",
    "**No single role dominates.** AI and machine learning leads with just 30 listings (4.5%), then software developer and medical coding with 28 each, and electrical and electronics and design engineering with 24 each.",
    "**Python appears in 28.5% of descriptions** and machine learning or generative AI in 17.6%. Across all listings in the index, Python shows up in only 3.1%.",
    "**Stated pay has a median of ₹4.8 lakh a year**, from 113 jobs, which is 21.8% of the jobs. Not one of the 147 internships states a stipend.",
    "**The move that works is a short email to the engineering manager or R&D lead** with one result from your thesis. Stu finds that person and writes the note, sent from your own inbox once you start a campaign."
  ],
  "stats": [
    {
      "num": "666",
      "label": "Listings that mention MTech, 16 Nov to 4 Dec 2026",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "₹4.8 lakh",
      "label": "Median stated pay a year, from the 113 jobs that state it (21.8%)",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "28.5%",
      "label": "Of listings with a full description ask for Python",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    }
  ],
  "sections": [
    {
      "title": "Which jobs mention MTech, and how many are internships?",
      "sub": "Role groups matched on the job title, and the split between jobs and internships.",
      "paras": [
        "Jobs for MTech freshers are spread across many branches. Of the 666 listings that mention MTech, AI and machine learning is the largest role group with 30 (4.5%). Software developer and medical coding have 28 each, and electrical and electronics engineer and design engineer and CAD have 24 each. Civil engineer has 21, mechanical 19, and teaching, graduate engineer trainee and web development 18 each.",
        "The degree line is shared. A listing counts here when its description mentions MTech, and 86.3% of them also mention a BTech, BE or computer science, 34.7% an MSc and 20.6% a BSc. So most read as 'BTech or MTech', not as roles set aside for postgraduates. Your MTech counts, but on paper you sit in the same pile as BTech graduates, and your thesis is what separates you.",
        "Internships are a big share. 147 listings (22.1%) are internships, against 14.3% across the whole index, and 519 are jobs. A pre-placement offer is named in 1.5% of descriptions and a bond or service agreement in 2.0%. If you are in your final semester, an internship with a team you would like to join is a real route in."
      ],
      "chart": {
        "id": "rjfmf293Mix",
        "kind": "doughnut",
        "label": "Full-time entry-level jobs vs internships (Studojo Jobs Index, 16 Nov to 4 Dec 2026, n=666)",
        "labels": [
          "Entry-level jobs",
          "Internships"
        ],
        "values": [
          519,
          147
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
            "AI and machine learning",
            "30",
            "4.5%"
          ],
          [
            "software developer",
            "28",
            "4.2%"
          ],
          [
            "medical coding",
            "28",
            "4.2%"
          ],
          [
            "electrical and electronics engineer",
            "24",
            "3.6%"
          ],
          [
            "design engineer and CAD",
            "24",
            "3.6%"
          ],
          [
            "civil engineer",
            "21",
            "3.2%"
          ],
          [
            "mechanical engineer",
            "19",
            "2.9%"
          ],
          [
            "teaching",
            "18",
            "2.7%"
          ],
          [
            "graduate engineer trainee",
            "18",
            "2.7%"
          ],
          [
            "web-dev",
            "18",
            "2.7%"
          ],
          [
            "HR",
            "17",
            "2.6%"
          ],
          [
            "lab and quality control",
            "17",
            "2.6%"
          ]
        ],
        "note": "Role groups are matched on the job title; a title can match more than one group, and many titles (associate, executive, trainee) match none."
      }
    },
    {
      "title": "What do MTech fresher jobs ask for?",
      "sub": "Share of the 666 descriptions that mention each skill, and the titles employers use.",
      "paras": [
        "Communication skills lead at 59.2%. Python is next at 28.5%, then machine learning or generative AI at 17.6%, English at 14.3%, statistics at 11.6% and SQL at 11.1%. Excel appears in 10.4%, cloud in 10.2%, JavaScript, React or Node in 8.7% and Java in 5.9%. Python here is far above the 3.1% across all listings, which makes it the closest thing to a common language across branches.",
        "Titles barely repeat. The most common is Engineer I-Flexibles with 14 listings (2.1%). Full Stack Engineer and Power Architecture Engineer have 5 each. Assistant Professor, Software Engr I, Assistant Manager and Sales Engineer Intern have 4 each, and Data Scientist has 3. Search by skill and branch, not by one job title, because no title holds more than a sliver of the list.",
        "The terms are worth reading. Freshers are welcome in 33.2% of descriptions, a certificate is named in 16.2% and PF, ESI or health insurance in 14.4%. A portfolio shows up in 7.5% and GitHub in 7.4%. Night, rotational, US or UK shifts appear in 4.5%, so read the shift line before you apply."
      ],
      "chart": {
        "id": "rjfmf293Skills",
        "kind": "hbar",
        "label": "Share of listings that mention each skill (666 listings with a full description)",
        "labels": [
          "communication skills",
          "Python",
          "machine learning or generative AI",
          "English",
          "statistics",
          "SQL",
          "Excel",
          "cloud (AWS, Azure, GCP)",
          "JavaScript, React or Node",
          "Java"
        ],
        "values": [
          59.2,
          28.5,
          17.6,
          14.3,
          11.6,
          11.1,
          10.4,
          10.2,
          8.7,
          5.9
        ],
        "unit": "%"
      }
    },
    {
      "title": "Where are the jobs for MTech freshers?",
      "sub": "The ten cities with the most listings, with their share.",
      "paras": [
        "Bengaluru has the most MTech listings with 117 (17.6%), and Chennai is close behind with 103 (15.5%). Hyderabad has 62 (9.3%). Mumbai and Delhi have 37 each, Pune 35, Noida 24 and Gurugram 21. Coimbatore and Ahmedabad round out the top ten with 17 each. A listing can name more than one city, and 114 name none.",
        "The south carries this list. Chennai holds 15.5% of MTech listings against 6.6% of the whole index, more than double its usual share, and Hyderabad also sits above its index share of 6.1%. Coimbatore makes the top ten as well. If you studied in Tamil Nadu, Telangana or Karnataka, the market closest to your college may be your strongest one.",
        "Remote roles are scarce at 22 listings (3.3%), and work from home appears in 2.3% of descriptions. Core engineering, labs and teaching are on-site work, and hybrid is named in 3.9%. Naukri carried 29.3% of these listings, company career sites and ATS pages 25.2% and LinkedIn 24.0%, so check company pages as well as portals."
      ],
      "table": {
        "head": [
          "City",
          "Listings",
          "Share of listings"
        ],
        "rows": [
          [
            "Bengaluru",
            "117",
            "17.6%"
          ],
          [
            "Chennai",
            "103",
            "15.5%"
          ],
          [
            "Hyderabad",
            "62",
            "9.3%"
          ],
          [
            "Mumbai",
            "37",
            "5.6%"
          ],
          [
            "Delhi",
            "37",
            "5.6%"
          ],
          [
            "Pune",
            "35",
            "5.3%"
          ],
          [
            "Noida",
            "24",
            "3.6%"
          ],
          [
            "Gurugram",
            "21",
            "3.2%"
          ],
          [
            "Coimbatore",
            "17",
            "2.6%"
          ],
          [
            "Ahmedabad",
            "17",
            "2.6%"
          ]
        ],
        "note": "A listing can name more than one city. 22 listings are marked remote and 114 name no city."
      }
    },
    {
      "title": "What do MTech graduate jobs pay?",
      "sub": "Top of the stated range per year, for the 113 jobs that state pay in rupees.",
      "paras": [
        "MTech graduate jobs pay a median of ₹4.8 lakh a year, as the listings state it, taking the top of each range. The middle half runs from ₹3.8 lakh to ₹4.8 lakh. That is from 113 jobs, only 21.8% of the 519 jobs. Close to four in five say nothing about pay, so the median describes a minority of listings.",
        "84 jobs (74.3%) fall in ₹3 to 5 lakh. 9 reach ₹5 to 8 lakh, 6 reach ₹8 to 12 lakh and 4 reach ₹12 to 20 lakh. At the bottom, 6 sit at ₹2 to 3 lakh and 4 are under ₹2 lakh. The median across the whole index is ₹3.6 lakh, so stated MTech pay sits above it, but the top bands are thin.",
        "No internship among the 147 states a stipend, so the listings give no stipend figure at all. Ask about pay, duration and whether the internship can turn into a job before you accept. 2.1% of descriptions say unpaid, a small share, but worth a direct question when the listing is silent."
      ],
      "chart": {
        "id": "rjfmf293Pay",
        "kind": "bar",
        "label": "Stated salary, top of range, per year (113 jobs that state pay in rupees)",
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
          4,
          6,
          84,
          9,
          6,
          4,
          0
        ],
        "unit": "listings"
      },
      "callout": "**Stipend check:** none of the 147 MTech internships states a stipend, so ask before you accept."
    },
    {
      "title": "What jobs can you get after MTech?",
      "sub": "Use your thesis as proof and write to the person who leads the work.",
      "paras": [
        "After MTech, these listings point to AI and machine learning, software, core engineering (electrical, design and CAD, civil, mechanical), graduate trainee programmes and teaching. Choose by what your thesis proves. A model you trained fits AI and data teams. A design or simulation fits core engineering. An average opening draws about 242 applications (The Interview Guys, April 2026, citing Business Insider data), so the proof you bring matters more than the extra degree line.",
        "Email the person who leads the work: the engineering manager or R&D lead at a product company, the design or plant head in core engineering, or the head of department at a college if you want to teach. Send one proof: a two-page thesis summary with one figure, a repository with a clear README, or a simulation result. GitHub shows up in 7.4% of these descriptions, so a public repository helps.",
        "Write three lines: your MTech branch and thesis topic, the link with one result, and a request for a short call. Follow up once, a week later. Stu handles the slow parts: it finds the person who hires, verifies their work email, writes the note from your real work and sends it from your own inbox after you start a campaign."
      ]
    }
  ],
  "method": [
    "This report counts **666 listings** from the Studojo Jobs Index: active listings for India posted between 16 November and 4 December 2026, tagged entry-level or internship, as of our pull on 5 December 2026. A listing counts when its description (200 or more characters) mentions MTech, by keyword match.",
    "Pay: 113 of 519 entry-level listings (21.8%) state a salary in rupees and 0 of 147 internships (0.0%) state a stipend. We use the top of each stated range, per year for jobs and per month for internships, and leave out listings that state no pay or pay in another currency.",
    "Skills and terms are counted on the 666 listings (100.0%) whose description has at least 200 characters, by keyword match, so one listing can count for several skills (cloud and AI mentions that come from one large employer's standard company description are not counted). The listings come from job boards (Naukri, LinkedIn, Shine, Internshala) and company career pages; the same opening posted in two places can appear twice, and listings that closed before 5 December are not counted.",
    "The sources the index reads change from month to month, so compare shares between editions, not counts. Studojo builds this index for Stu, its AI career agent, to match people to jobs and find who is hiring. The report describes listings, not hires, and 19 days of data is not a trend."
  ],
  "faq": [
    {
      "q": "What are the best jobs after MTech for freshers?",
      "a": "AI and machine learning leads the role groups with 30 of 666 listings, then software developer and medical coding (28 each), electrical and electronics and design engineering (24 each), and civil engineer (21). No group passes 5% of the list, so pick by branch and thesis."
    },
    {
      "q": "What is the salary for MTech freshers in India?",
      "a": "The median stated pay is ₹4.8 lakh a year, from 113 jobs that state pay. 74.3% of those sit between ₹3 and 5 lakh. Across the whole index, the median is ₹3.6 lakh."
    },
    {
      "q": "Are MTech fresher jobs mostly internships?",
      "a": "No, but internships are a big share: 147 of 666 listings (22.1%). That is above the 14.3% across the whole index. None of the 147 states a stipend."
    },
    {
      "q": "Which skills do MTech graduate jobs ask for?",
      "a": "Communication skills (59.2%) and Python (28.5%) lead, then machine learning or generative AI (17.6%), statistics (11.6%) and SQL (11.1%). GitHub appears in 7.4% of descriptions."
    },
    {
      "q": "Which city has the most jobs for MTech freshers?",
      "a": "Bengaluru, with 117 listings. Chennai has 103 and Hyderabad 62. Only 22 listings are marked remote."
    },
    {
      "q": "How do MTech freshers get hired without mass applying?",
      "a": "Email the engineering manager or R&D lead with one piece of thesis work, keep it to three lines and follow up once. Online applications convert at roughly 0.1% to 2% each (The Interview Guys, April 2026), so one well-aimed email is a better use of your time."
    }
  ],
  "takeaway": {
    "sub": "What the listings posted between 16 November and 4 December say to an MTech fresher.",
    "items": [
      [
        "Pick by thesis, not title",
        "No role group passes 5% of the list, so lead with what you built."
      ],
      [
        "Learn Python properly",
        "It appears in 28.5% of descriptions, against 3.1% across the index."
      ],
      [
        "Take the internship route",
        "22.1% of listings are internships, but none states a stipend."
      ],
      [
        "Look south",
        "Bengaluru (117), Chennai (103) and Hyderabad (62) lead the cities."
      ],
      [
        "Email the R&D lead",
        "Send one thesis result or repository, then follow up once."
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
    "name": "Studojo Jobs Index, 16 November to 4 December 2026: Jobs for MTech Freshers 2026",
    "description": "666 active entry-level and internship listings for India posted 16 November to 4 December 2026 (MTech), with stated pay, locations, skills mentioned and posting days, from the Studojo Jobs Index.",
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
      <StuCta via="report-jobs-for-mtech-freshers-2026" place="report-end" size="card" title={"Want your MTech thesis in front of the team lead?"} line={"Tell Stu the role, the city and the pay you want. Stu finds who is hiring, writes a short email on why you fit from your real work, and sends from your own inbox only after you start a campaign."} />
    </DataReport>
  );
}
