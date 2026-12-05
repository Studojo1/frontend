import { StuCta } from "~/components/site-b2c/StuCta";
import { DataReport, dataReportMeta, type DataReportContent } from "~/components/reports/DataReport";

// SEO-DEC (5 Dec 2026): a data report from the Studojo Jobs Index (India listings posted 16 November to 4 December 2026).
// The numbers come from the index pull of 5 Dec; the words passed the bulk content gate (no invented numbers, no retired claims).
const R: DataReportContent = {
  "slug": "jobs-for-msc-freshers-2026",
  "title": "Jobs for MSc Freshers 2026: Lab, QC and Pharma Roles, Cities and Pay",
  "short": "Jobs for MSc Freshers 2026",
  "description": "Jobs for MSc freshers: 888 listings in the Studojo Jobs Index, led by lab and quality control (124) and medical coding (94). Median stated pay: ₹4.2 lakh.",
  "keywords": "jobs for msc freshers, jobs after msc, msc fresher jobs, msc graduate jobs",
  "h1": "Jobs for MSc Freshers in India:",
  "h1em": "Where 888 Listings Point",
  "sub": "888 listings posted between 16 November and 4 December mention MSc. Lab and quality control leads with 124, medical coding follows with 94, and Chennai has the most listings at 179. 250 jobs state pay, with a median of ₹4.2 lakh a year.",
  "published": "2026-12-05",
  "scope": "India · MSc",
  "findings": [
    "**888 listings for MSc freshers** were posted between 16 November and 4 December 2026 by 556 employers: 762 jobs and 126 internships. They count because the description mentions MSc, and 59.9% of them also mention BSc.",
    "**Lab and quality control is the biggest role group** with 124 listings (14.0%), ahead of medical coding with 94 (10.6%), nursing with 45 and teaching with 42. Clinical research and pharmacovigilance adds 37.",
    "**Chennai leads with 179 listings (20.2%)**, well ahead of Bengaluru with 104. Coimbatore makes the top ten with 43, so Tamil Nadu shows up twice on the city list.",
    "**Stated pay has a median of ₹4.2 lakh a year**, above the ₹3.6 lakh across the index, and 194 of the 250 jobs that state pay (77.6%) fall between ₹3 and 5 lakh. Only 32.8% of jobs state pay.",
    "**The move that works is a short email to the lab head or QC manager** with one piece of proof from your MSc, such as a method you ran or a dataset you analysed. Stu finds that person, writes the note and sends it from your own inbox once you start a campaign."
  ],
  "stats": [
    {
      "num": "888",
      "label": "Listings that mention MSc, 16 Nov to 4 Dec 2026",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "₹4.2 lakh",
      "label": "Median stated pay a year, from the 250 jobs that state it (32.8%)",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "12.2%",
      "label": "Of listings with a full description ask for Excel",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    }
  ],
  "sections": [
    {
      "title": "Which jobs mention MSc in the description?",
      "sub": "Role groups matched on the job title, and the split between jobs and internships.",
      "paras": [
        "Jobs for MSc freshers lean towards labs and healthcare. Out of 888 listings that mention MSc, lab and quality control is the largest role group with 124 (14.0%). Medical coding follows with 94 (10.6%), then nursing with 45, teaching with 42 and clinical research and pharmacovigilance with 37. Tech roles are smaller: QA and software testing has 24, software developer 23 and web development 17.",
        "A mention is not a requirement. Most listings name several degrees: 59.9% of these also mention BSc, 41.7% a BTech, BE or computer science, and 26.0% an MTech. A diploma shows up in 12.6%. So an MSc often sits in a list next to a BSc. It gets you considered, and your project work is what sets you apart from the BSc applicants in the same pile.",
        "762 of the listings are jobs and 126 are internships, an internship share of 14.2%, close to the 14.3% across the whole index. Freshers are welcome in 39.3% of descriptions, higher than the 27.0% across all listings. That suits a first job after a master's, where most employers know you have lab hours but no full-time experience yet."
      ],
      "chart": {
        "id": "rjfmf292Mix",
        "kind": "doughnut",
        "label": "Full-time entry-level jobs vs internships (Studojo Jobs Index, 16 Nov to 4 Dec 2026, n=888)",
        "labels": [
          "Entry-level jobs",
          "Internships"
        ],
        "values": [
          762,
          126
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
            "lab and quality control",
            "124",
            "14.0%"
          ],
          [
            "medical coding",
            "94",
            "10.6%"
          ],
          [
            "nursing",
            "45",
            "5.1%"
          ],
          [
            "teaching",
            "42",
            "4.7%"
          ],
          [
            "clinical research and pharmacovigilance",
            "37",
            "4.2%"
          ],
          [
            "QA and software testing",
            "24",
            "2.7%"
          ],
          [
            "software developer",
            "23",
            "2.6%"
          ],
          [
            "HR",
            "21",
            "2.4%"
          ],
          [
            "web-dev",
            "17",
            "1.9%"
          ],
          [
            "lab technician",
            "17",
            "1.9%"
          ],
          [
            "business development",
            "16",
            "1.8%"
          ],
          [
            "project coordinator",
            "14",
            "1.6%"
          ]
        ],
        "note": "Role groups are matched on the job title; a title can match more than one group, and many titles (associate, executive, trainee) match none."
      }
    },
    {
      "title": "What are MSc fresher jobs called, and which skills matter?",
      "sub": "Titles as posted, and the share of descriptions naming each skill.",
      "paras": [
        "Titles are spread thin. The most common is a pharmacovigilance associate title for freshers, with just 9 listings (1.0%). Quality control titles follow: Officer, Quality Control Testing and Senior Officer, Quality Control have 5 each. Research Associate, Dietician, Trainee Test Engineer and a STEM content analyst title in chemistry have 4 each. With so little repetition, search by the work, such as QC, pharmacovigilance or medical coding, not by one exact title.",
        "Communication skills lead the skills list at 52.9%. English follows at 15.4%, then Excel at 12.2%, Python at 11.8% and statistics at 10.9%. Machine learning or generative AI shows up in 8.1%, SQL in 7.8% and cloud in 7.5%. The list splits two ways: lab and health roles want clear written reporting, and data roles want Python and statistics.",
        "If your MSc is in maths, statistics, physics or computer science, Python and SQL open the data side. If it is in chemistry, microbiology, biotechnology or life sciences, the QC, coding and pharmacovigilance titles are the closer fit. A certificate is named in 15.1% of descriptions and a portfolio in 6.6%, so one documented project travels further than a list of courses."
      ],
      "chart": {
        "id": "rjfmf292Skills",
        "kind": "hbar",
        "label": "Share of listings that mention each skill (888 listings with a full description)",
        "labels": [
          "communication skills",
          "English",
          "Excel",
          "Python",
          "statistics",
          "machine learning or generative AI",
          "SQL",
          "cloud (AWS, Azure, GCP)",
          "JavaScript, React or Node",
          "Hindi"
        ],
        "values": [
          52.9,
          15.4,
          12.2,
          11.8,
          10.9,
          8.1,
          7.8,
          7.5,
          5.2,
          4.4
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
            "Associate Pharmacovigilance - Freshers",
            "9"
          ],
          [
            "Officer, Quality Control Testing",
            "5"
          ],
          [
            "Full Stack Engineer",
            "5"
          ],
          [
            "Senior Officer, Quality Control",
            "5"
          ],
          [
            "Research Associate",
            "4"
          ],
          [
            "Dietician",
            "4"
          ],
          [
            "Business Development Executive",
            "4"
          ],
          [
            "Associate Stem Content Analyst - Chemistry",
            "4"
          ],
          [
            "Trainee Test Engineer",
            "4"
          ],
          [
            "Opening For Biomedical Engineer And Biotechnology Engineer",
            "3"
          ]
        ],
        "note": "Titles exactly as employers wrote them. 556 different employers posted these listings, and 0.0% of listings do not name the employer."
      }
    },
    {
      "title": "Where are the jobs for MSc freshers?",
      "sub": "The ten cities with the most listings that mention MSc.",
      "paras": [
        "Chennai has the most MSc listings with 179 (20.2%). Bengaluru follows with 104 (11.7%), then Mumbai with 74, Hyderabad with 65 and Ahmedabad with 48. Coimbatore has 43, Pune 34, Gurugram 32, Delhi 29 and Noida 27. A listing can name more than one city, and 134 name no city at all.",
        "Chennai's lead is the surprise. It holds 6.6% of the whole index but 20.2% of MSc listings, about three times its usual share. Coimbatore in sixth place points the same way, and Tamil appears in 4.6% of these descriptions, slightly more often than Hindi at 4.4%. If you studied in Tamil Nadu, the jobs may be closer to home than you think.",
        "Remote work is modest at 48 listings (5.4%), and 4.2% of descriptions mention work from home. Lab, QC and clinical roles need you on site, so pick your city first and search inside it. Naukri carried 36.0% of these listings, company career sites and ATS pages 21.4% and LinkedIn 21.1%."
      ],
      "chart": {
        "id": "rjfmf292Cities",
        "kind": "hbar",
        "label": "Where the listings are: top cities (Studojo Jobs Index, 16 Nov to 4 Dec 2026, n=888)",
        "labels": [
          "Chennai",
          "Bengaluru",
          "Mumbai",
          "Hyderabad",
          "Ahmedabad",
          "Coimbatore",
          "Pune",
          "Gurugram",
          "Delhi",
          "Noida"
        ],
        "values": [
          179,
          104,
          74,
          65,
          48,
          43,
          34,
          32,
          29,
          27
        ],
        "unit": "listings"
      }
    },
    {
      "title": "What do MSc graduate jobs pay?",
      "sub": "Top of the stated range per year, for the 250 jobs that state pay in rupees.",
      "paras": [
        "MSc graduate jobs pay a median of ₹4.2 lakh a year, as stated, taking the top of each range. The middle half runs from ₹3 lakh to ₹4.8 lakh. That median is above the ₹3.6 lakh across the whole index. It comes from 250 jobs, which is 32.8% of the 762 jobs, so about two in three say nothing about pay.",
        "Pay is tightly bunched. 194 jobs (77.6%) fall between ₹3 and 5 lakh. 23 (9.2%) reach ₹5 to 8 lakh, 20 (8.0%) sit at ₹2 to 3 lakh and 8 are under ₹2 lakh. Only 4 reach ₹8 to 12 lakh and one goes higher. Plan around ₹3 to 5 lakh for a first offer and treat anything above it as the exception.",
        "Internship stipends are almost never stated: only 4 of 126 internships name one, too few to call any figure typical. 16.0% of descriptions mention incentives and 10.0% mention PF, ESI or health insurance. If a lab or research internship is silent on pay, ask before you accept, and ask whether it can lead to a job."
      ],
      "chart": {
        "id": "rjfmf292Pay",
        "kind": "bar",
        "label": "Stated salary, top of range, per year (250 jobs that state pay in rupees)",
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
          8,
          20,
          194,
          23,
          4,
          1,
          0
        ],
        "unit": "listings"
      }
    },
    {
      "title": "What jobs can you get after MSc?",
      "sub": "Choose lab, health or data, then show one piece of work.",
      "paras": [
        "After MSc, these listings point to three lanes: lab and quality control, health roles such as medical coding and pharmacovigilance, and data roles that use Python and statistics. Pick the one your subject fits best. Then skip the mass applications. Online applications convert at roughly 0.1% to 2% each (The Interview Guys, April 2026), and a degree line alone rarely moves a shortlist.",
        "Email the person who runs the work. For lab and QC, that is the QC manager or lab head at the plant. For pharmacovigilance or clinical research, the team lead or operations manager. For data roles, the analytics lead. 13.2% of these listings include an email address in the description, so check there before you hunt. Send one proof: a method write-up from your dissertation, a control chart from sample data, or a short analysis notebook.",
        "Write three lines: your MSc subject and the lane you want, the link to your proof with one result it shows, and a request for a short call. Follow up once after a week. Stu takes the slow parts off you: it finds the person who hires, verifies the work email, drafts the note from your real work and sends it from your own inbox after you start a campaign."
      ]
    }
  ],
  "method": [
    "This report counts **888 listings** from the Studojo Jobs Index: active listings for India posted between 16 November and 4 December 2026, tagged entry-level or internship, as of our pull on 5 December 2026. A listing counts when its description (200 or more characters) mentions MSc, by keyword match.",
    "Pay: 250 of 762 entry-level listings (32.8%) state a salary in rupees and 4 of 126 internships (3.2%) state a stipend. We use the top of each stated range, per year for jobs and per month for internships, and leave out listings that state no pay or pay in another currency.",
    "Skills and terms are counted on the 888 listings (100.0%) whose description has at least 200 characters, by keyword match, so one listing can count for several skills (cloud and AI mentions that come from one large employer's standard company description are not counted). The listings come from job boards (Naukri, LinkedIn, Shine, Internshala) and company career pages; the same opening posted in two places can appear twice, and listings that closed before 5 December are not counted.",
    "The sources the index reads change from month to month, so compare shares between editions, not counts. Studojo builds this index for Stu, its AI career agent, to match people to jobs and find who is hiring. The report describes listings, not hires, and 19 days of data is not a trend."
  ],
  "faq": [
    {
      "q": "What are the best jobs after MSc for freshers?",
      "a": "Lab and quality control leads with 124 of 888 listings, then medical coding (94), nursing (45), teaching (42) and clinical research and pharmacovigilance (37). Listings are not hires, so choose the work you want to do every day."
    },
    {
      "q": "Are there MSc fresher jobs in IT?",
      "a": "Yes, but they are a smaller slice. QA and software testing has 24 listings, software developer 23 and web development 17. Python appears in 11.8% of descriptions and SQL in 7.8%."
    },
    {
      "q": "What is the salary for MSc freshers in India?",
      "a": "The median stated pay is ₹4.2 lakh a year, from 250 jobs that state pay. 77.6% of those fall between ₹3 and 5 lakh. Only 32.8% of jobs state pay at all."
    },
    {
      "q": "Which city has the most jobs for MSc freshers?",
      "a": "Chennai, with 179 listings (20.2%). Bengaluru has 104, Mumbai 74 and Hyderabad 65. Coimbatore has 43, and 48 listings are marked remote."
    },
    {
      "q": "Do MSc graduate jobs ask for an MSc only?",
      "a": "Rarely. A listing counts here when it mentions MSc, and 59.9% also mention BSc while 41.7% mention a BTech, BE or computer science. The MSc is usually one accepted degree among several."
    },
    {
      "q": "How do MSc freshers get hired without mass applying?",
      "a": "Email the lab head, QC manager or team lead with one piece of real work from your MSc. Keep it to three lines and follow up once. An average opening draws about 242 applications (The Interview Guys, April 2026, citing Business Insider data), so reaching the person who decides is worth the extra effort."
    }
  ],
  "takeaway": {
    "sub": "What the listings posted between 16 November and 4 December say to an MSc fresher.",
    "items": [
      [
        "Start with labs and QC",
        "Lab and quality control is the biggest role group with 124 listings."
      ],
      [
        "Look at health roles",
        "Medical coding (94) and clinical research and pharmacovigilance (37) take science graduates."
      ],
      [
        "Check Chennai",
        "It has 179 listings, 20.2% of the total, against 6.6% of the whole index."
      ],
      [
        "Add Python or statistics",
        "They appear in 11.8% and 10.9% of descriptions and open the data lane."
      ],
      [
        "Email the lab head",
        "Send one method write-up or analysis, then follow up once."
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
    "name": "Studojo Jobs Index, 16 November to 4 December 2026: Jobs for MSc Freshers 2026",
    "description": "888 active entry-level and internship listings for India posted 16 November to 4 December 2026 (MSc), with stated pay, locations, skills mentioned and posting days, from the Studojo Jobs Index.",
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
      <StuCta via="report-jobs-for-msc-freshers-2026" place="report-end" size="card" title={"Want the QC manager to see your MSc work, not a portal?"} line={"Tell Stu the role, the city and the pay you want. Stu finds the person hiring, writes a short email on why you fit from your real work, and sends from your own inbox only once you start a campaign."} />
    </DataReport>
  );
}
