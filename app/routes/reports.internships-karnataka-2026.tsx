import { StuCta } from "~/components/site-b2c/StuCta";
import { DataReport, dataReportMeta, type DataReportContent } from "~/components/reports/DataReport";

// SEO-W4 (11 and 12 Dec 2026): a data report from the Studojo Jobs Index (India listings posted 16 November to 4 December 2026).
// The numbers come from the index pull of 5 Dec; the words passed the bulk content gate (no invented numbers, no retired claims).
const R: DataReportContent = {
  "slug": "internships-karnataka-2026",
  "title": "Internships in Karnataka 2026: 97% Bengaluru, Then Mysuru and Mangaluru",
  "short": "Internships in Karnataka 2026",
  "description": "Internships in Karnataka: 2,021 listings, 1,964 in Bengaluru. Only 47 state a stipend (median ₹15,000 a month). Cities, fields, skills and terms.",
  "keywords": "internships in karnataka, internship in karnataka for students, paid internship in karnataka, karnataka internship 2026",
  "h1": "Internships in Karnataka:",
  "h1em": "Bengaluru, Then a Short Tail",
  "sub": "We tracked 2,021 internships in Karnataka posted between 16 November and 4 December 2026, and 1,964 of them name Bengaluru. Mangaluru (21) and Mysuru (19) are the next Karnataka cities. Only 47 listings state a stipend, with a median of ₹15,000 a month.",
  "published": "2026-12-11",
  "scope": "Karnataka · internships",
  "findings": [
    "**Internships in Karnataka add up to 2,021 listings** in the Studojo Jobs Index, posted 16 November to 4 December 2026, and **1,964 of them (97.2%) name Bengaluru**. Outside the capital, Mangaluru has 21 and Mysuru 19.",
    "**Only 47 listings (2.3%) state a stipend**, but those that do pay a little more than average: a median top of ₹15,000 a month against ₹14,000 across all internships we track, and 17 reach ₹20,000 to 40,000.",
    "**The titles say sales, the descriptions say tech.** Business development and marketing lead with 202 listings each, yet Python appears in 9.8% of descriptions and cloud in 8.5%, roughly three times the index shares of 3.1% and 3.4%.",
    "**A pre-placement offer is mentioned in 69 descriptions (3.8%)**, against 0.5% across the index, and **Kannada in 93 (5.2%)**. A certificate is the most common promise, named in 27.1%.",
    "**Skip the apply button and write to your future manager**, attaching one piece of proof made for their team. 156 descriptions (8.7%) include an email address. Where none is given, Stu finds the hiring manager, verifies their work email and sends from your own inbox once you start a campaign."
  ],
  "stats": [
    {
      "num": "2,021",
      "label": "Internships listed in Karnataka, 16 Nov to 4 Dec 2026",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "₹15,000",
      "label": "Median stated stipend a month, from the 47 internships that state one",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "21.7%",
      "label": "Of listings with a full description ask for social media",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    }
  ],
  "sections": [
    {
      "title": "Is every internship in Karnataka in Bengaluru?",
      "sub": "Cities named in 2,021 listings. One listing can name more than one city.",
      "paras": [
        "Almost. Of the 2,021 internships in Karnataka that we tracked, 1,964 name Bengaluru, which is 97.2%. Bengaluru gets a separate internship report on the site. This page is the state view: it is for you if you study in Mysuru, Mangaluru, Hubli or Kalaburagi and want to know what is open closer to home, or what the whole state looks like before you decide to move.",
        "The other Karnataka cities are short lists. Mangaluru has 21 listings (1.0%) and Mysuru 19 (0.9%), while Hubli, Udupi, Kalaburagi and Belagavi have a handful each. You can read every one of them in an evening. The bigger bars after Bengaluru, Hyderabad (44), Mumbai (36), Delhi (32), Chennai (31) and Pune (23), are not Karnataka cities: they come from multi-city listings that also name a Karnataka city, usually Bengaluru.",
        "Remote is rare here. Only 26 listings (1.3%) carry a remote flag, against 5.1% across everything in the index, and 51 descriptions (2.8%) mention work from home. Hybrid is more common at 6.2%. If you live outside Bengaluru, plan for a move or ask for a hybrid arrangement in writing, rather than counting on a fully remote internship."
      ],
      "chart": {
        "id": "rik20Cities",
        "kind": "hbar",
        "label": "Where the listings are: top cities (Studojo Jobs Index, 16 Nov to 4 Dec 2026, n=2,021)",
        "labels": [
          "Bengaluru",
          "Hyderabad",
          "Mumbai",
          "Delhi",
          "Chennai",
          "Pune",
          "Mangaluru",
          "Mysuru",
          "Kolkata",
          "Gurugram"
        ],
        "values": [
          1964,
          44,
          36,
          32,
          31,
          23,
          21,
          19,
          16,
          14
        ],
        "unit": "listings"
      },
      "callout": "**Outside Bengaluru:** 21 listings in Mangaluru and 19 in Mysuru make a short list. Read all of them, then write to the firms in your city that posted nothing."
    },
    {
      "title": "Internship in Karnataka for students: what are the roles called?",
      "sub": "Top titles as posted, and skills in 1,794 full descriptions.",
      "paras": [
        "Sales titles fill the top of the list. Business Development (Sales) Internship is the most posted title with 56 listings (2.8%), Business Development Intern has 32 and Sales Intern 26. Sales and Marketing Intern has 18 and Sales and Marketing Internship 17, the same job spelled two ways. Apprentice Trainee Crew Member, a batch title repeated 37 times, and plain Intern, with 31, sit in between.",
        "The skills chart tells a different story. Communication skills lead at 64.1%, then social media (21.7%), Excel (21.6%) and English (20.6%). Further down, Python appears in 9.8% of descriptions, cloud in 8.5%, ChatGPT or AI tools in 8.0% and machine learning or generative AI in 7.1%. Across the whole index those shares are 3.1%, 3.4%, 2.5% and 2.4%, so Karnataka descriptions run roughly three times more technical.",
        "What that means for you: even a sales or marketing seat in Karnataka often sits next to a technical product. If you can explain a software tool in plain words, keep notes in a CRM and build a clean Excel sheet, you stand out among the 202 business development listings. If you code, IT Intern has 30 listings and GitHub is named in 55 descriptions (3.1%)."
      ],
      "chart": {
        "id": "rik20Skills",
        "kind": "hbar",
        "label": "Share of listings that mention each skill (1,794 listings with a full description)",
        "labels": [
          "communication skills",
          "social media",
          "Excel",
          "English",
          "CRM tools (Salesforce, HubSpot or similar)",
          "Python",
          "cloud (AWS, Azure, GCP)",
          "ChatGPT or AI tools",
          "Canva",
          "machine learning or generative AI"
        ],
        "values": [
          64.1,
          21.7,
          21.6,
          20.6,
          12.3,
          9.8,
          8.5,
          8.0,
          7.5,
          7.1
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
            "Business Development (Sales) Internship",
            "56"
          ],
          [
            "Apprentice Trainee Crew Member",
            "37"
          ],
          [
            "Business Development Intern",
            "32"
          ],
          [
            "Intern",
            "31"
          ],
          [
            "It Intern",
            "30"
          ],
          [
            "Sales Intern",
            "26"
          ],
          [
            "Sales And Marketing Intern",
            "18"
          ],
          [
            "Content And Social Media Marketing Internship",
            "17"
          ],
          [
            "Sales And Marketing Internship",
            "17"
          ],
          [
            "Apprentice",
            "17"
          ]
        ],
        "note": "Titles exactly as employers wrote them. 1,173 different employers posted these listings, and 1.9% of listings do not name the employer."
      }
    },
    {
      "title": "What does a paid internship in Karnataka pay?",
      "sub": "Monthly stipend ceilings in the 47 listings that name a rupee figure.",
      "paras": [
        "Few listings say. Only 47 of the 2,021 internships in Karnataka put a rupee figure on the stipend, 2.3%, which matches the rate for internships across the index. For the other 97.7%, the amount is a question you have to ask. Oddly, exactly as many descriptions, 47, use the word unpaid, so a listing that says nothing about money can go either way.",
        "Among the 47, the middle stipend ceiling is ₹15,000 a month; for every internship in the index that names one, it is ₹14,000. 23 of them (48.9%) top out between ₹10,000 and 20,000, and 17 (36.2%) reach ₹20,000 to 40,000, a bigger upper band than the 25.9% across the index. 2 go above ₹40,000, 2 sit between ₹5,000 and 10,000, and 3 are under ₹5,000.",
        "Treat this as a hint, not a rate card. 47 figures from 1,173 employers cannot set a going rate, and the top of a range is a ceiling, not a promise. Before you accept, get three things in writing: the monthly figure, your weekly hours, and whether the stipend changes after the first month. Watch for fees too: 11 descriptions (0.6%) mention a registration, training or deposit fee. An internship that charges you to join is not an internship."
      ],
      "chart": {
        "id": "rik20Stipend",
        "kind": "bar",
        "label": "Stated stipend, top of range, per month (47 internships that state pay in rupees)",
        "labels": [
          "under ₹5,000",
          "₹5,000 to 10,000",
          "₹10,000 to 20,000",
          "₹20,000 to 40,000",
          "₹40,000 or more"
        ],
        "values": [
          3,
          2,
          23,
          17,
          2
        ],
        "unit": "listings"
      },
      "callout": "**Ask early:** put the stipend question in your first reply, not after the offer. If the answer is zero, you save a week."
    },
    {
      "title": "Which fields have the most openings, and what do the listings promise?",
      "sub": "Role groups matched on job titles, and terms named in 1,794 descriptions.",
      "paras": [
        "Business development and marketing (general) tie at 202 listings each, 10.0% apiece, and HR follows with 178 (8.8%). That HR count is high for an internship list, and recruiter and talent acquisition adds 58 more. Social media has 89, digital marketing and operations executive have 45 each, video editor 41, software developer 36, content writer 34, graphic designer 29 and graduate engineer trainee 27.",
        "On terms, a certificate leads at 27.1% of descriptions, nearly four times the 7.5% index share. 18.5% ask for freshers, a portfolio in 13.2% and targets in 11.8%, with incentives at 9.7%. Targets and incentives mark the sales seats, so ask how much of the stipend is fixed. BTech, BE or computer science is named in 14.9%, about double the 7.3% index share, and women candidates in 10.6%.",
        "Two terms stand out for Karnataka. A pre-placement offer is mentioned in 69 descriptions (3.8%), against 0.5% index-wide, so an internship here more often comes with a stated path to a job. And Kannada is named in 93 descriptions (5.2%), far above the 1.4% index share. If you speak Kannada, put it in your first line: in customer-facing seats it is a genuine advantage."
      ],
      "chart": {
        "id": "rik20Terms",
        "kind": "hbar",
        "label": "What the listings say about the job: share that mention each term (1,794 listings with a full description)",
        "labels": [
          "a certificate",
          "freshers",
          "a portfolio",
          "targets",
          "incentives",
          "hybrid",
          "work from office",
          "a pre-placement offer (PPO)",
          "GitHub",
          "work from home"
        ],
        "values": [
          27.1,
          18.5,
          13.2,
          11.8,
          9.7,
          6.2,
          4.8,
          3.8,
          3.1,
          2.8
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
            "business development",
            "202",
            "10.0%"
          ],
          [
            "marketing (general)",
            "202",
            "10.0%"
          ],
          [
            "HR",
            "178",
            "8.8%"
          ],
          [
            "social media",
            "89",
            "4.4%"
          ],
          [
            "recruiter and talent acquisition",
            "58",
            "2.9%"
          ],
          [
            "digital marketing",
            "45",
            "2.2%"
          ],
          [
            "operations executive",
            "45",
            "2.2%"
          ],
          [
            "video editor",
            "41",
            "2.0%"
          ],
          [
            "software developer",
            "36",
            "1.8%"
          ],
          [
            "content writer",
            "34",
            "1.7%"
          ],
          [
            "graphic designer",
            "29",
            "1.4%"
          ],
          [
            "graduate engineer trainee",
            "27",
            "1.3%"
          ]
        ],
        "note": "Role groups are matched on the job title; a title can match more than one group, and many titles (associate, executive, trainee) match none."
      }
    },
    {
      "title": "How do you get an internship in Karnataka, in Bengaluru or closer to home?",
      "sub": "The inbox, the proof and the timing.",
      "paras": [
        "Pick the person, not the portal. For business development and sales internships, write to the sales or growth lead. For HR and recruiting, the talent acquisition lead. For marketing and social media, the marketing manager or brand lead. For tech interns, the engineering manager. In Mysuru, Mangaluru or Hubli, where teams are smaller, the founder or the office head is usually the right inbox. By one estimate, a single online application works roughly 0.1% to 2% of the time (The Interview Guys, April 2026).",
        "Send one piece of proof that fits the seat. For business development, a list of 20 likely customers for their product with one line on each. For HR, a screening checklist for one of their open roles. For social media, a week of post ideas for their account with one finished caption. For a tech internship, a GitHub link to one small project that touches their stack. One item is enough; nobody reads a folder.",
        "Keep the email to three lines. Line one: your name, college and year. Line two: the thing you built for them. Line three: your start date and the days a week you can give. Follow up once after four or five days, then move on. Thursday (416 listings) and Friday (429) carry the most new posts, so check late in the week. If you would rather skip the hunt for names, Stu finds the person hiring, verifies their work email and drafts the note from your real work; nothing goes out until you start a campaign."
      ]
    }
  ],
  "method": [
    "This report counts **2,021 listings** from the Studojo Jobs Index: active listings for India posted between 16 November and 4 December 2026, tagged entry-level or internship, as of our pull on 5 December 2026. Only internships are counted, and a listing counts for Karnataka when it names a city in Karnataka (we map cities to states; the cities table shows which).",
    "Pay: 47 of 2,021 internships (2.3%) state a stipend. We use the top of each stated range, per year for jobs and per month for internships, and leave out listings that state no pay or pay in another currency.",
    "Skills and terms are counted on the 1,794 listings (88.8%) whose description has at least 200 characters, by keyword match, so one listing can count for several skills (cloud and AI mentions that come from one large employer's standard company description are not counted). The listings come from job boards (LinkedIn, Internshala, Naukri, Shine) and company career pages; the same opening posted in two places can appear twice, and listings that closed before 5 December are not counted.",
    "The sources the index reads change from month to month, so compare shares between editions, not counts. Studojo builds this index for Stu, its AI career agent, to match people to jobs and find who is hiring. The report describes listings, not hires, and 19 days of data is not a trend."
  ],
  "faq": [
    {
      "q": "How many internships in Karnataka does the index track?",
      "a": "We tracked 2,021 internship listings naming a Karnataka city, posted between 16 November and 4 December 2026, from 1,173 employers. 1,964 of them name Bengaluru. Listings are not hires, and one internship can be posted more than once."
    },
    {
      "q": "Is a paid internship in Karnataka easy to find?",
      "a": "Not from the listing alone. Only 47 of 2,021 (2.3%) name a rupee stipend, and their middle ceiling is ₹15,000 a month, and 17 of those reach ₹20,000 to 40,000. Ask for the amount before you accept."
    },
    {
      "q": "Is there an internship in Karnataka for students outside Bengaluru?",
      "a": "Yes, but the lists are short: Mangaluru has 21 listings and Mysuru 19, with a handful in Hubli, Udupi, Kalaburagi and Belagavi. Hybrid is mentioned in 6.2% of descriptions and 26 listings are flagged remote, so ask about a hybrid week if you cannot move."
    },
    {
      "q": "Do Karnataka internships ask for Kannada?",
      "a": "Some do. 93 descriptions (5.2%) name Kannada, against 1.4% across the index, while English is named in 20.6% and Hindi in 6.4%. Kannada matters most in sales and support seats where you talk to customers."
    },
    {
      "q": "Do internships in Karnataka turn into jobs?",
      "a": "Some say they can. 69 descriptions (3.8%) mention a pre-placement offer, against 0.5% across the index. Ask how and when the offer decision is made, and get the answer in writing."
    },
    {
      "q": "Where are Karnataka internship 2026 listings posted?",
      "a": "LinkedIn carried 851 (42.1%), company career sites and ATS pages 472 (23.4%), Internshala 427 (21.1%), Naukri 145 and Shine 126. Nearly a quarter sit on company pages, so check those as well as the portals."
    }
  ],
  "takeaway": {
    "sub": "Karnataka internships in five lines.",
    "items": [
      [
        "Bengaluru is the list",
        "1,964 of 2,021 listings name it; Mangaluru (21) and Mysuru (19) come next."
      ],
      [
        "Stated pay is rare but decent",
        "47 listings state a stipend, with a median of ₹15,000 a month."
      ],
      [
        "Sales titles, technical skills",
        "Python, cloud and AI tools show up at about three times the index rate."
      ],
      [
        "Offers are on the table",
        "69 descriptions mention a pre-placement offer."
      ],
      [
        "Write to one person",
        "Send the team lead one piece of proof, and follow up once."
      ]
    ]
  },
  "related": [
    {
      "slug": "internship-stipend-india-2026",
      "kicker": "Data",
      "title": "Internship Stipend in India 2026"
    },
    {
      "slug": "studojo-jobs-index-december-2026",
      "kicker": "Index",
      "title": "Studojo Jobs Index, December 2026"
    },
    {
      "slug": "internships-telangana-2026",
      "kicker": "Internships",
      "title": "Internships in Telangana 2026"
    }
  ],
  "dataset": {
    "name": "Studojo Jobs Index, 16 November to 4 December 2026: Internships in Karnataka 2026",
    "description": "2,021 active entry-level and internship listings for India posted 16 November to 4 December 2026 (Karnataka), with stated pay, locations, skills mentioned and posting days, from the Studojo Jobs Index.",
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
      <StuCta via="report-internships-karnataka-2026" place="report-end" size="card" title={"Want an internship in Bengaluru, Mysuru or Mangaluru?"} line={"Tell Stu the internship, the Karnataka city and the stipend you want. Stu finds roles that fit and who is hiring, then writes a short note from your real work, sent from your own inbox once you start a campaign."} />
    </DataReport>
  );
}
