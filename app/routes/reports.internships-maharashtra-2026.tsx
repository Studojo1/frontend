import { StuCta } from "~/components/site-b2c/StuCta";
import { DataReport, dataReportMeta, type DataReportContent } from "~/components/reports/DataReport";

// SEO-W3 (10 Dec 2026): a data report from the Studojo Jobs Index (India listings posted 16 November to 4 December 2026).
// The numbers come from the index pull of 5 Dec; the words passed the bulk content gate (no invented numbers, no retired claims).
const R: DataReportContent = {
  "slug": "internships-maharashtra-2026",
  "title": "Internships in Maharashtra 2026: 2,934 Listings and Where They Are",
  "short": "Internships in Maharashtra 2026",
  "description": "Internships in Maharashtra: 2,934 listings, 1,703 in Mumbai and 988 in Pune. Only 75 state a stipend. Which cities to target and who to email.",
  "keywords": "internships in maharashtra, internship in maharashtra for students, paid internship in maharashtra, maharashtra internship 2026",
  "h1": "Internships in Maharashtra:",
  "h1em": "Mumbai, Pune and the Rest",
  "sub": "We counted 2,934 internships in Maharashtra posted between 16 November and 4 December 2026. 1,703 name Mumbai and 988 name Pune. Only 75 (2.6%) state a stipend, with a median top of ₹13,000 a month, so ask for the figure before you accept.",
  "published": "2026-12-10",
  "scope": "Maharashtra · internships",
  "findings": [
    "**Internships in Maharashtra come to 2,934 listings** in the Studojo Jobs Index, posted 16 November to 4 December 2026, from 1,788 different employers. The pool is wide: **the ten biggest posters hold only 8.1%** of it.",
    "**Mumbai is named on 1,703 listings (58.0%) and Pune on 988 (33.7%).** Nagpur follows with 120 and Nashik with 51, so outside the two big cities you are working from a short list, not a feed.",
    "**Only 75 of 2,934 listings (2.6%) state a stipend in rupees.** Among those 75, the median top is ₹13,000 a month and 25 top out between ₹20,000 and 40,000.",
    "**Certificates are the common promise: 34.4% of described listings offer one**, while 2.4% mention a pre-placement offer and 2.5% say unpaid. **Not one asks you to pay a registration, training or deposit fee.**",
    "**The move that works is a short email to the person who runs the team**, with one small piece of real work attached. Stu tracks that person down with a verified work email, then sends your note from your own inbox when you start a campaign."
  ],
  "stats": [
    {
      "num": "2,934",
      "label": "Internships listed in Maharashtra, 16 Nov to 4 Dec 2026",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "₹13,000",
      "label": "Median stated stipend a month, from the 75 internships that state one",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "26.1%",
      "label": "Of listings with a full description ask for Excel",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    }
  ],
  "sections": [
    {
      "title": "Where in Maharashtra are the internships?",
      "sub": "Two cities carry the state; the rest is a short list",
      "paras": [
        "Internships in Maharashtra sit mostly in two cities. Of the 2,934 listings we track, posted between 16 November and 4 December 2026, 1,703 name Mumbai (58.0%) and 988 name Pune (33.7%). Nagpur is a distant third with 120 (4.1%) and Nashik fourth with 51 (1.7%). If you live elsewhere in the state, the plain reading is that most listed internships expect you in one of the two big cities.",
        "The Mumbai region shows up beyond the city name. Kalyan has 33 listings, Panvel 26 and Dombivli 25, all places many students already commute from, so count them if you live on that side of the region. Bengaluru (43), Delhi (40) and Hyderabad (27) appear because a listing can name more than one city: these are mostly multi-city posts that include a Maharashtra city as one option.",
        "Remote work barely registers. Only 30 listings (1.0%) are marked remote, against 5.1% across every listing in the index. Mumbai, Pune and Nagpur each have a city report of their own on this site, so treat this page as the view across the whole state and use it to decide which city deserves your time before you go deeper."
      ],
      "chart": {
        "id": "rim28Cities",
        "kind": "hbar",
        "label": "Where the listings are: top cities (Studojo Jobs Index, 16 Nov to 4 Dec 2026, n=2,934)",
        "labels": [
          "Mumbai",
          "Pune",
          "Nagpur",
          "Nashik",
          "Bengaluru",
          "Delhi",
          "Kalyan",
          "Hyderabad",
          "Panvel",
          "Dombivli"
        ],
        "values": [
          1703,
          988,
          120,
          51,
          43,
          40,
          33,
          27,
          26,
          25
        ],
        "unit": "listings"
      },
      "callout": "**Lead:** Outside Mumbai and Pune, Nagpur and Nashik are short lists of people to write to, not feeds to refresh."
    },
    {
      "title": "Which internships are on offer, and what skills do they ask for?",
      "sub": "Role groups by title, skills by description",
      "paras": [
        "Marketing (general) is the biggest group, with 364 listings (12.4%), and HR is close behind at 325 (11.1%). Then come social media at 189 (6.4%), business development at 164 (5.6%) and digital marketing at 106 (3.6%). Graphic designer (78), operations executive (65), recruiter and talent acquisition (64) and video editor (52) are smaller but real groups. Most of what carries a clear label is people, marketing and sales work.",
        "Tech is thinner than you might expect in a state with Pune in it. Web development has 47 listings (1.6%), content writer 43 and accountant 41. Many titles, such as associate, executive or trainee, match no group at all, so read the table as a floor rather than a full count. If you study engineering, search by skill as well as by title.",
        "The skills chart covers the 2,599 listings with a full description. Communication skills lead at 56.4%, then Excel at 26.1%, social media at 24.8% and English at 22.2%. Canva (8.6%), CRM tools (7.8%), Adobe tools (7.8%) and SEO (7.2%) follow, with ChatGPT or AI tools at 7.0% and Python at 5.6%. Marathi is mentioned in 60 listings (2.3%) and Hindi in 122 (4.7%), which matters most for calling and field roles."
      ],
      "chart": {
        "id": "rim28Skills",
        "kind": "hbar",
        "label": "Share of listings that mention each skill (2,599 listings with a full description)",
        "labels": [
          "communication skills",
          "Excel",
          "social media",
          "English",
          "Canva",
          "CRM tools (Salesforce, HubSpot or similar)",
          "Adobe tools (Photoshop, Illustrator)",
          "SEO",
          "ChatGPT or AI tools",
          "machine learning or generative AI"
        ],
        "values": [
          56.4,
          26.1,
          24.8,
          22.2,
          8.6,
          7.8,
          7.8,
          7.2,
          7.0,
          6.1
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
            "364",
            "12.4%"
          ],
          [
            "HR",
            "325",
            "11.1%"
          ],
          [
            "social media",
            "189",
            "6.4%"
          ],
          [
            "business development",
            "164",
            "5.6%"
          ],
          [
            "digital marketing",
            "106",
            "3.6%"
          ],
          [
            "graphic designer",
            "78",
            "2.7%"
          ],
          [
            "operations executive",
            "65",
            "2.2%"
          ],
          [
            "recruiter and talent acquisition",
            "64",
            "2.2%"
          ],
          [
            "video editor",
            "52",
            "1.8%"
          ],
          [
            "web-dev",
            "47",
            "1.6%"
          ],
          [
            "content writer",
            "43",
            "1.5%"
          ],
          [
            "accountant",
            "41",
            "1.4%"
          ]
        ],
        "note": "Role groups are matched on the job title; a title can match more than one group, and many titles (associate, executive, trainee) match none."
      }
    },
    {
      "title": "Is there a paid internship in Maharashtra? What does it pay?",
      "sub": "75 listings state a stipend; this is how they spread",
      "paras": [
        "Paid internships in Maharashtra exist, but very few listings say how much. Only 75 of 2,934 (2.6%) state a stipend in rupees, so 97.4% leave it out. Across every internship in the index, 2.3% state one, with a median top of ₹14,000 a month. Maharashtra's median among its 75 is ₹13,000. That is a small sample, so read it as a rough guide, not as what most interns here earn.",
        "The spread is wider than the median suggests. 25 listings (33.3%) top out between ₹20,000 and 40,000 a month and 24 (32.0%) between ₹10,000 and 20,000. 19 (25.3%) sit between ₹5,000 and 10,000, 4 are under ₹5,000 and 3 reach ₹40,000 or more. Each figure is the top of the stated range, the most a listing says it can pay, not what every intern receives.",
        "So what do you do with a listing that says nothing? Ask. Silence on pay is not the same as no pay: only 64 listings (2.5%) of those with a description call themselves unpaid. Get the stipend in writing before you agree to a start date, and if the role is in Mumbai and you commute from Kalyan or Panvel, ask whether travel is covered too."
      ],
      "chart": {
        "id": "rim28Stipend",
        "kind": "bar",
        "label": "Stated stipend, top of range, per month (75 internships that state pay in rupees)",
        "labels": [
          "under ₹5,000",
          "₹5,000 to 10,000",
          "₹10,000 to 20,000",
          "₹20,000 to 40,000",
          "₹40,000 or more"
        ],
        "values": [
          4,
          19,
          24,
          25,
          3
        ],
        "unit": "listings"
      },
      "callout": "**Lead:** Ask for the stipend in writing before you accept. The listing almost never tells you."
    },
    {
      "title": "What do Maharashtra internship titles and terms tell you?",
      "sub": "Repeated titles, certificates and the rare PPO",
      "paras": [
        "The most common single title is Business Development (Sales) Internship, on 68 listings (2.3%). Digital Marketing Internship has 53, Sales Intern 48 and Content And Social Media Marketing Internship 44. HR shows up under three spellings: Human Resources (HR) Internship with 43, Human Resources Intern with 41 and Human Resource Intern with 33. Two trainee titles that carry one employer's name add 33 and 30 listings, all of them in Pune.",
        "No title holds more than 2.3% of the state, and the ten biggest employers post only 8.1% of listings, while 5.9% hide the employer's name. That spread works in your favour. It means most listings come from small teams that each want one or two interns, and a small team usually has one person who decides. That person is who you write to.",
        "The terms chart shows what the descriptions promise and ask. A certificate is mentioned in 34.4%, freshers in 19.8% and a portfolio in 11.0%. Incentives (9.2%) and targets (8.0%) travel with the sales titles. Hybrid appears in 4.6% and work from office in 4.5%, while work from home appears in only 48 listings (1.8%). A pre-placement offer is mentioned in 63 listings (2.4%), your own laptop in 34, and a fee in none."
      ],
      "chart": {
        "id": "rim28Terms",
        "kind": "hbar",
        "label": "What the listings say about the job: share that mention each term (2,599 listings with a full description)",
        "labels": [
          "a certificate",
          "freshers",
          "a portfolio",
          "incentives",
          "targets",
          "hybrid",
          "work from office",
          "unpaid",
          "a pre-placement offer (PPO)",
          "immediate joining"
        ],
        "values": [
          34.4,
          19.8,
          11.0,
          9.2,
          8.0,
          4.6,
          4.5,
          2.5,
          2.4,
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
            "Business Development (Sales) Internship",
            "68"
          ],
          [
            "Digital Marketing Internship",
            "53"
          ],
          [
            "Sales Intern",
            "48"
          ],
          [
            "Content And Social Media Marketing Internship",
            "44"
          ],
          [
            "Human Resources (Hr) Internship",
            "43"
          ],
          [
            "Social Media Marketing Internship",
            "41"
          ],
          [
            "Human Resources Intern",
            "41"
          ],
          [
            "Human Resource Intern",
            "33"
          ],
          [
            "Trainee Dana Tm4",
            "33"
          ],
          [
            "Trainee Dana India",
            "30"
          ]
        ],
        "note": "Titles exactly as employers wrote them. 1,788 different employers posted these listings, and 5.9% of listings do not name the employer."
      }
    },
    {
      "title": "How do you get an internship in Maharashtra?",
      "sub": "Pick a city, pick a team, write to one person",
      "paras": [
        "Pick your city first. With 1,703 listings naming Mumbai and 988 naming Pune, most of your effort belongs there. If you live in Nagpur or Nashik, the local list is short, which cuts both ways: fewer openings, but also fewer students writing to those employers directly, so a good note stands out. Decide whether you will commute or relocate before you write, because any employer will want to know when you can start.",
        "Then write to the person who runs the team, not a careers inbox. For marketing and social media internships, that is the marketing manager, or the founder at a small brand or agency. For HR, the HR manager or talent acquisition lead. For business development, the sales head. Only 205 listings (7.9%) give an email address, so most of the time you will have to find the person yourself.",
        "Send one small piece of real work: a week of post ideas for a local brand's Instagram, a one-page plan to book five sales meetings, or a tidy Excel tracker built from a messy list. The email is three lines: who you are and where you study, what you made for them, and one question about a start date. Follow up once after a few days, then move on to the next team.",
        "Why not just apply through the portals? An average opening draws about 242 applications (The Interview Guys, April 2026, citing Business Insider data), and your form is one of that pile. A direct note to the right manager is not. The slow parts are where Stu helps: finding who is hiring, checking the work email, writing a personal note from your real work and, once you start a campaign, sending it from your own inbox."
      ]
    }
  ],
  "method": [
    "This report counts **2,934 listings** from the Studojo Jobs Index: active listings for India posted between 16 November and 4 December 2026, tagged entry-level or internship, as of our pull on 5 December 2026. Only internships are counted, and a listing counts for Maharashtra when it names a city in Maharashtra (we map cities to states; the cities table shows which).",
    "Pay: 75 of 2,934 internships (2.6%) state a stipend. We use the top of each stated range, per year for jobs and per month for internships, and leave out listings that state no pay or pay in another currency.",
    "Skills and terms are counted on the 2,599 listings (88.6%) whose description has at least 200 characters, by keyword match, so one listing can count for several skills (cloud and AI mentions that come from one large employer's standard company description are not counted). The listings come from job boards (LinkedIn, Internshala, Naukri, Shine) and company career pages; the same opening posted in two places can appear twice, and listings that closed before 5 December are not counted.",
    "The sources the index reads change from month to month, so compare shares between editions, not counts. Studojo builds this index for Stu, its AI career agent, to match people to jobs and find who is hiring. The report describes listings, not hires, and 19 days of data is not a trend."
  ],
  "faq": [
    {
      "q": "How many internships are there in Maharashtra right now?",
      "a": "The Studojo Jobs Index has 2,934 internship listings in Maharashtra posted between 16 November and 4 December 2026, from 1,788 employers. Listings are postings, not hires, so treat the number as the size of the menu, not the number of seats."
    },
    {
      "q": "Which city in Maharashtra has the most internships?",
      "a": "Mumbai, with 1,703 listings (58.0%). Pune follows with 988 (33.7%), then Nagpur with 120 and Nashik with 51. Kalyan, Panvel and Dombivli add a few dozen each around Mumbai."
    },
    {
      "q": "Can you find an internship in Maharashtra for students still in college?",
      "a": "Yes. Every listing counted here is an internship, and the biggest groups are marketing, HR, social media and business development. Degrees come up rarely: BTech, BE or computer science in 11.3% of described listings, MBA or PGDM in 7.0% and BCom in 4.2%. Expect to be at the office, since hybrid is mentioned in only 4.6%."
    },
    {
      "q": "How much does a paid internship in Maharashtra pay?",
      "a": "Among the 75 listings that state a stipend, the median top of the range is ₹13,000 a month, and a third top out between ₹20,000 and 40,000. That is only 2.6% of listings, so ask every employer for the figure in writing."
    },
    {
      "q": "Are there remote internships in Maharashtra?",
      "a": "Very few. 30 listings (1.0%) are marked remote and work from home is mentioned in 48 (1.8%). Plan to be in the city the listing names."
    },
    {
      "q": "Where can you find a Maharashtra internship in 2026?",
      "a": "In the listings we track, LinkedIn carried 875 (29.8%), Internshala 846 (28.8%), company career sites and ATS pages 527 (18.0%), Naukri 410 (14.0%) and Shine 276 (9.4%). Wherever you find one, our view is that a short email to the manager who runs the team does more than the form alone."
    }
  ],
  "takeaway": {
    "sub": "What to do with the Maharashtra numbers",
    "items": [
      [
        "Start with Mumbai and Pune",
        "1,703 listings name Mumbai and 988 name Pune. Begin there unless you live near Nagpur or Nashik."
      ],
      [
        "Ask about the stipend",
        "Only 75 of 2,934 listings state one. Get the figure in writing before you agree to start."
      ],
      [
        "Read the terms",
        "A certificate is mentioned in 34.4% of described listings, a pre-placement offer in 2.4% and a fee in none."
      ],
      [
        "Write to small teams",
        "The ten biggest employers post only 8.1% of listings. Most internships sit with small teams where one person decides."
      ],
      [
        "One email, one follow-up",
        "Send the manager three lines and one piece of real work, follow up once, then move on."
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
      "slug": "internships-surat-2026",
      "kicker": "Internships",
      "title": "Internships in Surat 2026"
    }
  ],
  "dataset": {
    "name": "Studojo Jobs Index, 16 November to 4 December 2026: Internships in Maharashtra 2026",
    "description": "2,934 active entry-level and internship listings for India posted 16 November to 4 December 2026 (Maharashtra), with stated pay, locations, skills mentioned and posting days, from the Studojo Jobs Index.",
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
      <StuCta via="report-internships-maharashtra-2026" place="report-end" size="card" title={"Want to reach the person hiring interns in Mumbai or Pune?"} line={"Tell Stu the internship, the city and the stipend you want. Stu finds teams that fit, the person who can hire you and a verified work email, and sends from your own inbox only once you start a campaign."} />
    </DataReport>
  );
}
