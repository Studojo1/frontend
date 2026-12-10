import { StuCta } from "~/components/site-b2c/StuCta";
import { DataReport, dataReportMeta, type DataReportContent } from "~/components/reports/DataReport";

// SEO-W4 (11 and 12 Dec 2026): a data report from the Studojo Jobs Index (India listings posted 16 November to 4 December 2026).
// The numbers come from the index pull of 5 Dec; the words passed the bulk content gate (no invented numbers, no retired claims).
const R: DataReportContent = {
  "slug": "internships-haryana-2026",
  "title": "Internships in Haryana 2026: Gurugram, Faridabad, Sonipat and Rohtak",
  "short": "Internships in Haryana 2026",
  "description": "Internships in Haryana: 1,112 listings, 984 in Gurugram, 75 in Faridabad, and just 26 with a stated stipend (median ₹12,500 a month).",
  "keywords": "internships in haryana, internship in haryana for students, paid internship in haryana, haryana internship 2026",
  "h1": "Internships in Haryana:",
  "h1em": "The State Beyond Gurugram",
  "sub": "Haryana had 1,112 internship listings posted between 16 November and 4 December 2026. Gurugram holds 984, Faridabad 75, Sonipat 19 and Rohtak 12. Social media and design skills come up far more than average, and only 26 listings state a stipend.",
  "published": "2026-12-12",
  "scope": "Haryana · internships",
  "findings": [
    "**Internships in Haryana total 1,112 listings** in the Studojo Jobs Index, posted 16 November to 4 December 2026. **984 name Gurugram (88.5%)**, then Faridabad with 75, Sonipat with 19 and Rohtak with 12.",
    "**Haryana is a portfolio state.** Social media is named in 27.8% of descriptions and Adobe tools in 9.3%, against 8.1% and 2.9% across the index, and content writer (33), graphic designer (30), video editor (25) and UI/UX designer (16) all make the top twelve fields.",
    "**Only 26 listings (2.3%) state a stipend.** 13 of those 26 have a ceiling between ₹10,000 and 20,000 a month, and the median is ₹12,500, under the ₹14,000 index median.",
    "**A certificate is named in 32.3% of descriptions**, more than four times the 7.5% index share. **The ten biggest employers post 23.1% of listings**, more than double the 10.5% across the index.",
    "**Write to the team lead who would sign off on your work**, with a small sample made for them. Only 51 descriptions (5.4%) give an email; Stu finds the hiring manager, verifies the work email and sends from your own inbox once you start a campaign."
  ],
  "stats": [
    {
      "num": "1,112",
      "label": "Internships listed in Haryana, 16 Nov to 4 Dec 2026",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "₹12,500",
      "label": "Median stated stipend a month, from the 26 internships that state one",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "27.8%",
      "label": "Of listings with a full description ask for social media",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    }
  ],
  "sections": [
    {
      "title": "Where are internships in Haryana if you are not in Gurugram?",
      "sub": "Cities named in 1,112 listings. One listing can name several.",
      "paras": [
        "Mostly in Gurugram, but not only. Of the 1,112 internships in Haryana we tracked, 984 name Gurugram, 88.5%. Gurugram is covered in a report of its own on the site, so this page looks at the rest of the state: Faridabad with 75 listings (6.7%), Sonipat with 19, Rohtak with 12, and Ambala, Karnal, Panipat, Hisar, Bahadurgarh and Rewari with a handful each.",
        "Faridabad is the real second city. 75 listings is small next to Gurugram, but it is enough to search properly, and the metro runs from Faridabad into Delhi. Sonipat and Rohtak are short lists you can read in one sitting. If you study in Hisar, Karnal or Ambala, the posted list barely exists, so the firms near you that never post are your best bet.",
        "The chart also shows Delhi (109), Noida (62) and Ghaziabad (18). These are listings that name a Haryana city and an NCR city together, one opening with more than one possible base. For you, that means a Gurugram or Faridabad listing may accept a Delhi base, so ask. Remote is flagged on only 15 listings (1.3%), and hybrid is named in 6.3% of descriptions."
      ],
      "chart": {
        "id": "rih22Cities",
        "kind": "hbar",
        "label": "Where the listings are: top cities (Studojo Jobs Index, 16 Nov to 4 Dec 2026, n=1,112)",
        "labels": [
          "Gurugram",
          "Delhi",
          "Faridabad",
          "Noida",
          "Mumbai",
          "Sonipat",
          "Ghaziabad",
          "Bengaluru",
          "Rohtak",
          "Hyderabad"
        ],
        "values": [
          984,
          109,
          75,
          62,
          20,
          19,
          18,
          14,
          12,
          12
        ],
        "unit": "listings"
      },
      "callout": "**Faridabad first:** with 75 listings it is the only Haryana city after Gurugram with a list long enough to work through."
    },
    {
      "title": "Which fields do Haryana internships cover?",
      "sub": "Role groups by job title, and skills named in 936 full descriptions.",
      "paras": [
        "Marketing (general) is the biggest group at 122 listings (11.0%), followed by HR at 85 and social media with 84 (7.6% each), and business development with 63. After those, the list turns creative: content writer has 33, graphic designer 30, video editor 25, digital marketing 24 and UI/UX designer 16. Operations executive has 20, and retail sales and recruiter have 17 each.",
        "The skills chart says the same thing in other words. Communication skills lead at 59.7%, but social media is next at 27.8%, more than three times the 8.1% index share. Excel follows at 27.2% and English at 22.0%. Adobe tools come up in 9.3%, against 2.9% across the index, Canva in 8.2%, SEO in 6.3%, content writing in 5.7% and Figma in 4.4%.",
        "So if you make things, Haryana rewards it. A portfolio is named in 11.3% of descriptions, against 7.2% across the index. Put three pieces on one page: a post series, a short video edit or a redesigned screen, depending on the seat. ChatGPT or AI tools are named in 7.6%; if you use them, say which parts you did by hand."
      ],
      "chart": {
        "id": "rih22Skills",
        "kind": "hbar",
        "label": "Share of listings that mention each skill (936 listings with a full description)",
        "labels": [
          "communication skills",
          "social media",
          "Excel",
          "English",
          "CRM tools (Salesforce, HubSpot or similar)",
          "Adobe tools (Photoshop, Illustrator)",
          "Canva",
          "ChatGPT or AI tools",
          "Hindi",
          "SEO"
        ],
        "values": [
          59.7,
          27.8,
          27.2,
          22.0,
          9.9,
          9.3,
          8.2,
          7.6,
          6.7,
          6.3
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
            "marketing (general)",
            "122",
            "11.0%"
          ],
          [
            "HR",
            "85",
            "7.6%"
          ],
          [
            "social media",
            "84",
            "7.6%"
          ],
          [
            "business development",
            "63",
            "5.7%"
          ],
          [
            "content writer",
            "33",
            "3.0%"
          ],
          [
            "graphic designer",
            "30",
            "2.7%"
          ],
          [
            "video editor",
            "25",
            "2.2%"
          ],
          [
            "digital marketing",
            "24",
            "2.2%"
          ],
          [
            "operations executive",
            "20",
            "1.8%"
          ],
          [
            "retail sales",
            "17",
            "1.5%"
          ],
          [
            "recruiter and talent acquisition",
            "17",
            "1.5%"
          ],
          [
            "UI/UX designer",
            "16",
            "1.4%"
          ]
        ],
        "note": "Role groups are matched on the job title; a title can match more than one group, and many titles (associate, executive, trainee) match none."
      }
    },
    {
      "title": "How much does a paid internship in Haryana pay?",
      "sub": "The rupee ceilings in the 26 listings that state a stipend.",
      "paras": [
        "Few listings commit to a number. Just 26 of the 1,112 Haryana internships give a rupee figure for the stipend (2.3%), which leaves 97.7% for you to ask about. Only 7 descriptions (0.7%) say unpaid, and no description here asks for a registration, training or deposit fee. Silence about pay is the normal case here, not a warning sign on its own.",
        "Half of the 26 sit in one band: 13 have a ceiling between ₹10,000 and 20,000 a month. Above that band, 5 (19.2%) reach ₹20,000 to 40,000; below it, 5 fall between ₹5,000 and 10,000 and 3 under ₹5,000. Nothing tops ₹40,000. The median ceiling is ₹12,500 a month, a little under the ₹14,000 median for stated internship stipends across the index.",
        "With 26 figures from 624 employers, treat ₹10,000 to 20,000 as the range to ask about, not a promise. If you commute from Faridabad, Sonipat or Rohtak, add the travel cost to the sum before you say yes. 13 descriptions (1.4%) mention a cab or transport; if yours does not, ask whether travel is paid back."
      ],
      "chart": {
        "id": "rih22Stipend",
        "kind": "bar",
        "label": "Stated stipend, top of range, per month (26 internships that state pay in rupees)",
        "labels": [
          "under ₹5,000",
          "₹5,000 to 10,000",
          "₹10,000 to 20,000",
          "₹20,000 to 40,000",
          "₹40,000 or more"
        ],
        "values": [
          3,
          5,
          13,
          5,
          0
        ],
        "unit": "listings"
      },
      "callout": "**Do the commute sum:** a ₹10,000 stipend and a long daily trip from Rohtak can leave you with very little. Ask about travel before you accept."
    },
    {
      "title": "What do Haryana internship listings promise, and which titles repeat?",
      "sub": "Terms named in 936 descriptions, and the titles posted most often.",
      "paras": [
        "A certificate is the headline promise, named in 32.3% of descriptions, more than four times the 7.5% index share. Freshers come next at 17.1%, then a portfolio at 11.3%, targets at 10.1% and incentives at 9.3%. A pre-placement offer is named in 33 (3.5%), against 0.5% across the index. A certificate is nice; a stated path to a job is worth more, so ask about both.",
        "144 descriptions (15.4%) mention women candidates, nearly four times the 4.2% index share. Immediate joining appears in 2.2%, and your own laptop in 11 (1.2%), so check whether the firm provides one before day one. Hybrid is named in 6.3%, work from office in 4.6% and work from home in 2.2%, so most seats expect you in the office.",
        "Among titles, Apprentice has 45 listings (4.0%), Business Development (Sales) Internship 25, Sales Intern 19 and Clinical Intern 18, a healthcare thread worth noting if you study nursing, pharmacy or allied health. Social media titles appear three times in the top ten, in three spellings. The ten biggest employers post 23.1% of the list, more than double the 10.5% index share, so spread your emails wide."
      ],
      "chart": {
        "id": "rih22Terms",
        "kind": "hbar",
        "label": "What the listings say about the job: share that mention each term (936 listings with a full description)",
        "labels": [
          "a certificate",
          "freshers",
          "a portfolio",
          "targets",
          "incentives",
          "hybrid",
          "work from office",
          "a pre-placement offer (PPO)",
          "immediate joining",
          "work from home"
        ],
        "values": [
          32.3,
          17.1,
          11.3,
          10.1,
          9.3,
          6.3,
          4.6,
          3.5,
          2.2,
          2.2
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
            "45"
          ],
          [
            "Business Development (Sales) Internship",
            "25"
          ],
          [
            "Sales Intern",
            "19"
          ],
          [
            "Clinical Intern",
            "18"
          ],
          [
            "Human Resources (Hr) Internship",
            "17"
          ],
          [
            "Content And Social Media Marketing Internship",
            "17"
          ],
          [
            "Social Media Marketing Intern",
            "14"
          ],
          [
            "Marketing Intern",
            "14"
          ],
          [
            "Social Media Marketing Internship",
            "13"
          ],
          [
            "Intern",
            "11"
          ]
        ],
        "note": "Titles exactly as employers wrote them. 624 different employers posted these listings, and 1.8% of listings do not name the employer. Titles that name an employer are left out."
      }
    },
    {
      "title": "How do you get an internship in Haryana from Faridabad, Sonipat or Rohtak?",
      "sub": "The person, the sample and the timing.",
      "paras": [
        "Go to the team, not the form. For social media and content seats, write to the marketing or brand manager. For design and UI/UX, the design lead. For HR, the HR manager. For clinical internships, the department head or the hospital's training coordinator. In Faridabad, Sonipat and Rohtak, where firms are smaller, the owner or the plant head is worth writing to directly. Only 51 descriptions (5.4%) include an email address.",
        "Attach one sample that fits the seat. A social media intern sends a week of posts for the firm's own account. A graphic designer sends one redesigned ad. A video editor sends a 30-second cut from footage the firm already published. An HR intern sends a short screening plan for one open role. A recruiter's first look at an application lasts about 6 to 7 seconds (Ladders eye-tracking study, 2018), so the link belongs in your opening line.",
        "Three lines are enough: your name and course, the sample, and your start date with your daily travel plan. Follow up once a few days later. Wednesday carries the most new Haryana listings, 283 (25.4%), so check midweek. Stu can find the person hiring, verify their work email and draft the note from your real work; the email goes out from your own inbox, and only once you start a campaign."
      ]
    }
  ],
  "method": [
    "This report counts **1,112 listings** from the Studojo Jobs Index: active listings for India posted between 16 November and 4 December 2026, tagged entry-level or internship, as of our pull on 5 December 2026. Only internships are counted, and a listing counts for Haryana when it names a city in Haryana (we map cities to states; the cities table shows which).",
    "Pay: 26 of 1,112 internships (2.3%) state a stipend. We use the top of each stated range, per year for jobs and per month for internships, and leave out listings that state no pay or pay in another currency.",
    "Skills and terms are counted on the 936 listings (84.2%) whose description has at least 200 characters, by keyword match, so one listing can count for several skills (cloud and AI mentions that come from one large employer's standard company description are not counted). The listings come from job boards (LinkedIn, Internshala, Naukri, Shine) and company career pages; the same opening posted in two places can appear twice, and listings that closed before 5 December are not counted.",
    "The sources the index reads change from month to month, so compare shares between editions, not counts. Studojo builds this index for Stu, its AI career agent, to match people to jobs and find who is hiring. The report describes listings, not hires, and 19 days of data is not a trend."
  ],
  "faq": [
    {
      "q": "Is there an internship in Haryana for students outside Gurugram?",
      "a": "Yes, but the lists are short. Faridabad has 75 listings, Sonipat 19 and Rohtak 12, and Ambala, Karnal, Panipat and Hisar a handful each. Ask whether a Gurugram seat can be hybrid: 6.3% of descriptions mention it."
    },
    {
      "q": "What does a paid internship in Haryana pay?",
      "a": "Of the 26 listings that state a stipend, 13 cap it between ₹10,000 and 20,000 a month, and the median is ₹12,500. That is 2.3% of listings, so for most you have to ask."
    },
    {
      "q": "Which internships in Haryana suit design and media students?",
      "a": "Social media has 84 listings, content writer 33, graphic designer 30, video editor 25 and UI/UX designer 16. Adobe tools are named in 9.3% of descriptions, against 2.9% across the index."
    },
    {
      "q": "Do Haryana internships give a certificate or a job offer?",
      "a": "A certificate is named in 32.3% of descriptions. A pre-placement offer is rarer, in 33 (3.5%), but still well above the 0.5% index share."
    },
    {
      "q": "Can I live in Delhi and intern in Haryana?",
      "a": "It is worth asking. 109 Haryana listings also name Delhi and 62 also name Noida, which means one opening with more than one possible base. Raise it in your first email."
    },
    {
      "q": "Where are Haryana internship 2026 listings posted?",
      "a": "LinkedIn had 385 (34.6%), Internshala 287 (25.8%), company career sites and ATS pages 268 (24.1%), Naukri 108 and Shine 64. About one in four sits on a company page, so do not skip those."
    }
  ],
  "takeaway": {
    "sub": "Haryana internships, the short read.",
    "items": [
      [
        "Gurugram leads, Faridabad follows",
        "984 and 75 listings; Sonipat and Rohtak are short lists."
      ],
      [
        "Bring a portfolio",
        "Social media and Adobe tools are named far above the index rate."
      ],
      [
        "Pay is rarely written",
        "26 state a stipend; half sit between ₹10,000 and 20,000 a month."
      ],
      [
        "Certificates everywhere",
        "32.3% of descriptions promise one; ask about a job offer too."
      ],
      [
        "Count the commute",
        "Add travel to the stipend sum, and ask about hybrid."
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
      "slug": "internships-karnataka-2026",
      "kicker": "Internships",
      "title": "Internships in Karnataka 2026"
    }
  ],
  "dataset": {
    "name": "Studojo Jobs Index, 16 November to 4 December 2026: Internships in Haryana 2026",
    "description": "1,112 active entry-level and internship listings for India posted 16 November to 4 December 2026 (Haryana), with stated pay, locations, skills mentioned and posting days, from the Studojo Jobs Index.",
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
      <StuCta via="report-internships-haryana-2026" place="report-end" size="card" title={"Looking for an internship in Gurugram, Faridabad or Rohtak?"} line={"Tell Stu the internship and the Haryana city you can reach. Stu finds roles that fit and the person hiring, checks their work email and drafts a note from your real work, sent from your own inbox only when you start a campaign."} />
    </DataReport>
  );
}
