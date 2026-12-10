import { StuCta } from "~/components/site-b2c/StuCta";
import { DataReport, dataReportMeta, type DataReportContent } from "~/components/reports/DataReport";

// SEO-W3 (10 Dec 2026): a data report from the Studojo Jobs Index (India listings posted 16 November to 4 December 2026).
// The numbers come from the index pull of 5 Dec; the words passed the bulk content gate (no invented numbers, no retired claims).
const R: DataReportContent = {
  "slug": "internships-west-bengal-2026",
  "title": "Internships in West Bengal 2026: 353 Listings, Nearly All in Kolkata",
  "short": "Internships in West Bengal 2026",
  "description": "Internships in West Bengal: 353 listings, 337 naming Kolkata. One batch makes up 77 of them and only 6 state a stipend. What is left and who to email.",
  "keywords": "internships in west bengal, internship in west bengal for students, paid internship in west bengal, west bengal internship 2026",
  "h1": "Internships in West Bengal:",
  "h1em": "Kolkata and One Big Batch",
  "sub": "337 of the 353 West Bengal internship listings posted between 16 November and 4 December 2026 name Kolkata. One sales support title accounts for 77 of them (21.8%), and only 6 listings state a stipend, so the real menu is smaller than the total.",
  "published": "2026-12-10",
  "scope": "West Bengal · internships",
  "findings": [
    "**Nearly every one of the 353 internships in West Bengal names Kolkata**: 337 listings (95.5%) in the Studojo Jobs Index, posted 16 November to 4 December 2026.",
    "**One sales support internship title, posted by a single employer, makes up 77 listings (21.8%)**, and the ten biggest employers hold 32.3% of the state.",
    "**Friday carried 134 listings (38.0%)**, with that one batch behind most of them. Read the spike as one upload, not as the day Kolkata hires.",
    "**Only 6 listings (1.7%) state a stipend.** A certificate is mentioned in 34.0% of described listings, incentives in 13.3% and a fee in none.",
    "**Outside the big batch, your best move is a direct note to the manager who needs an intern.** Stu finds that manager and a verified work email, and sends your note from your own inbox only after you start a campaign."
  ],
  "stats": [
    {
      "num": "353",
      "label": "Internships listed in West Bengal, 16 Nov to 4 Dec 2026",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "1.7%",
      "label": "Of these internships state their pay in rupees",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "23.7%",
      "label": "Of listings with a full description ask for social media",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    }
  ],
  "sections": [
    {
      "title": "How much of West Bengal's internship list is Kolkata?",
      "sub": "Kolkata, then a thin scatter",
      "paras": [
        "Internships in West Bengal are almost entirely in Kolkata. 337 of the 353 listings we track name Kolkata, 95.5% of the state, for the period 16 November to 4 December 2026. The only other West Bengal city in the top ten is Durgapur, with 11 listings (3.1%). Siliguri, Asansol and Howrah turn up only a handful of times between them, so for most of the state the listed market is Kolkata or nothing.",
        "The rest of the chart is other states. Hyderabad (21), Mumbai (18), Delhi (16), Bengaluru (15), Pune (12), Chennai (11), Gurugram (10) and Noida (10) show up because a listing can name more than one city. These are multi-city posts that include Kolkata as one option. Before you say yes to one of them, ask which office you would actually work from.",
        "Durgapur's few listings look different from Kolkata's: they include hospital roles such as nursing assistant and ward attendant internships. Remote work is thin: 4 listings (1.1%) carry the remote flag, and 11 (3.3%) mention work from home. Kolkata has an internship report of its own on this site; this page is the state view, for students outside the city deciding whether to look there."
      ],
      "chart": {
        "id": "riwb214Cities",
        "kind": "hbar",
        "label": "Where the listings are: top cities (Studojo Jobs Index, 16 Nov to 4 Dec 2026, n=353)",
        "labels": [
          "Kolkata",
          "Hyderabad",
          "Mumbai",
          "Delhi",
          "Bengaluru",
          "Pune",
          "Chennai",
          "Durgapur",
          "Gurugram",
          "Noida"
        ],
        "values": [
          337,
          21,
          18,
          16,
          15,
          12,
          11,
          11,
          10,
          10
        ],
        "unit": "listings"
      },
      "callout": "**Lead:** In Siliguri, Durgapur or Asansol, the listings will not come to you. Write to local employers directly."
    },
    {
      "title": "Why does one title dominate West Bengal's internship list?",
      "sub": "A single batch, and the Friday it landed",
      "paras": [
        "The most common title, left out of the table because it names its employer, is a sales support internship with 77 listings, 21.8% of the state, every one of them in Kolkata. No other title comes close. Business Development (Sales) Internship has 21 (5.9%), Social Media Marketing Intern 7, Marketing Internship 6 and Marketing Intern 5. HR, content and digital marketing titles have 3 or 4 each.",
        "Repeated listings like that are one employer posting the same role many times, not 77 separate teams. 224 employers posted the 353 listings, and the ten biggest hold 32.3%, so about a third of what you see comes from a few posters. If sales support is what you want, that batch is a real opening. If not, judge West Bengal by the rest of the list, which is much smaller than the headline.",
        "The day chart shows the batch landing. Friday carried 134 listings (38.0%), while no other day passed Tuesday's 54. Thursday had 51, Monday and Wednesday 44 each, Saturday 19 and Sunday 7. Take the batch out and Friday looks like any other weekday. So do not plan around Fridays: check for new Kolkata listings every few days instead."
      ],
      "chart": {
        "id": "riwb214Days",
        "kind": "bar",
        "label": "Day of the week the listings were posted (Studojo Jobs Index, 16 Nov to 4 Dec 2026, n=353)",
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
          44,
          54,
          44,
          51,
          134,
          19,
          7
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
            "Business Development (Sales) Internship",
            "21"
          ],
          [
            "Social Media Marketing Intern",
            "7"
          ],
          [
            "Marketing Internship",
            "6"
          ],
          [
            "Marketing Intern",
            "5"
          ],
          [
            "Social Media Marketing Internship",
            "4"
          ],
          [
            "Human Resources (Hr) Internship",
            "4"
          ],
          [
            "Human Resource Intern",
            "4"
          ],
          [
            "Content And Social Media Marketing Internship",
            "4"
          ],
          [
            "Digital Marketing Internship",
            "3"
          ],
          [
            "Oil And Gas Sales Trainee Kolkata",
            "3"
          ]
        ],
        "note": "Titles exactly as employers wrote them. 224 different employers posted these listings, and 2.0% of listings do not name the employer. Titles that name an employer are left out."
      }
    },
    {
      "title": "Can you find a paid internship in West Bengal from the listings alone?",
      "sub": "Six stipends, and what 338 descriptions mention",
      "paras": [
        "Just 6 of 353 West Bengal listings (1.7%) put a stipend in rupees on the page. Six numbers make no average, so this page does not offer one. Two of the six top out between ₹5,000 and 10,000 a month and two between ₹10,000 and 20,000; one is under ₹5,000 and one between ₹20,000 and 40,000. Across every internship in the index, 2.3% state a stipend.",
        "The terms chart shows what the 338 described listings talk about instead. A certificate is mentioned in 115 (34.0%) and women candidates in 19.5%. Freshers come up in 14.8%. Incentives (13.3%) and targets (10.9%) are fairly common, which fits the sales-heavy title list. MBA or PGDM is named in 6.2% and a portfolio in 5.3%.",
        "A pre-placement offer is mentioned in 10 listings (3.0%) and work from home in 11 (3.3%). A two-wheeler or driving licence comes up in 6, a sign of field work. Unpaid is mentioned in only 4 and a registration, training or deposit fee in none. Ask for the stipend in writing, and for a field role, ask whether travel costs are covered as well."
      ],
      "chart": {
        "id": "riwb214Terms",
        "kind": "hbar",
        "label": "What the listings say about the job: share that mention each term (338 listings with a full description)",
        "labels": [
          "a certificate",
          "freshers",
          "incentives",
          "targets",
          "a portfolio",
          "work from office",
          "work from home",
          "a pre-placement offer (PPO)",
          "hybrid",
          "a two-wheeler or driving licence"
        ],
        "values": [
          34.0,
          14.8,
          13.3,
          10.9,
          5.3,
          4.1,
          3.3,
          3.0,
          2.4,
          1.8
        ],
        "unit": "%"
      },
      "callout": "**Lead:** For a field sales internship, ask about travel costs as well as the stipend. Both decide what you take home."
    },
    {
      "title": "Which fields hire interns in West Bengal, and what skills do they want?",
      "sub": "Sales leads the fields, and selling skills lead the list",
      "paras": [
        "Marketing (general) is the biggest role group with 41 listings (11.6%), then business development with 33 (9.3%), social media with 25 (7.1%) and HR with 24 (6.8%). Graphic designer has 8, digital marketing and field sales 6 each, and telecaller 5. Content writer, video editor, events and recruiter have 4 each. Outside sales and marketing, every group is small enough to count on your fingers.",
        "Nearly every West Bengal listing, 95.8%, has a full description, 338 in all. Communication skills show up in 47.0% of them, social media in 23.7%, Excel in 20.7% and English in 20.1%. CRM tools come up in 9.2%, negotiation in 7.1%, Adobe tools in 5.9% and Canva in 5.6%. Calling or telecalling is at 4.4% and SEO at 4.1%, so the skill list leans towards selling and social media more than tech.",
        "Language is worth a line. Hindi is mentioned in 28 listings (8.3%) and Bengali in 19 (5.6%), against 0.6% for Bengali across every listing in the index. For customer-facing and field roles in Kolkata, say in your first line that you speak Bengali, Hindi and English, if you do. It is a small edge, but it is the kind a sales manager notices."
      ],
      "chart": {
        "id": "riwb214Skills",
        "kind": "hbar",
        "label": "Share of listings that mention each skill (338 listings with a full description)",
        "labels": [
          "communication skills",
          "social media",
          "Excel",
          "English",
          "CRM tools (Salesforce, HubSpot or similar)",
          "Hindi",
          "negotiation",
          "Adobe tools (Photoshop, Illustrator)",
          "Canva",
          "calling or telecalling"
        ],
        "values": [
          47.0,
          23.7,
          20.7,
          20.1,
          9.2,
          8.3,
          7.1,
          5.9,
          5.6,
          4.4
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
            "41",
            "11.6%"
          ],
          [
            "business development",
            "33",
            "9.3%"
          ],
          [
            "social media",
            "25",
            "7.1%"
          ],
          [
            "HR",
            "24",
            "6.8%"
          ],
          [
            "graphic designer",
            "8",
            "2.3%"
          ],
          [
            "digital marketing",
            "6",
            "1.7%"
          ],
          [
            "field sales",
            "6",
            "1.7%"
          ],
          [
            "telecaller",
            "5",
            "1.4%"
          ],
          [
            "content writer",
            "4",
            "1.1%"
          ],
          [
            "video editor",
            "4",
            "1.1%"
          ],
          [
            "events",
            "4",
            "1.1%"
          ],
          [
            "recruiter and talent acquisition",
            "4",
            "1.1%"
          ]
        ],
        "note": "Role groups are matched on the job title; a title can match more than one group, and many titles (associate, executive, trainee) match none."
      }
    },
    {
      "title": "How do you get an internship in West Bengal beyond the big batch?",
      "sub": "Kolkata first, then the towns, one email at a time",
      "paras": [
        "Start with Kolkata, because 337 of the 353 listings are there. Salt Lake Sector V and New Town hold many of the city's tech and services offices, and central Kolkata has many established firms. If you are in Durgapur, Siliguri or Asansol, the listings barely reach you, so build your own list of local businesses, clinics and hospitals and write to them.",
        "Your note should reach the manager of the team, not a general inbox. For sales and business development, that is the sales head or the branch manager. For marketing and social media, the marketing manager or the agency founder. For hospital roles in Durgapur, the nursing superintendent or the hospital's HR manager. With an email address in only 22 listings (6.5%), expect to do the finding yourself.",
        "Send one small piece of real work: a list of twenty local prospects for a sales team, three post ideas for a Kolkata brand in Bengali and English, or a one-page plan for a stall at a college fest. Your email needs three lines only: who you are, the piece of work, and one direct question about starting. A single follow-up a few days later is plenty; after that, write to the next manager.",
        "Bulk applying has a poor record: The Interview Guys (April 2026) report one bulk-apply service shutting its bulk-send feature in August 2025 at roughly one interview per fifty sends. A note to one manager is the opposite approach. That is what Stu does: it finds the person hiring, verifies their work email, writes a personal note from your real work, and once you start a campaign, sends it from your own inbox and follows up politely."
      ]
    }
  ],
  "method": [
    "This report counts **353 listings** from the Studojo Jobs Index: active listings for India posted between 16 November and 4 December 2026, tagged entry-level or internship, as of our pull on 5 December 2026. Only internships are counted, and a listing counts for West Bengal when it names a city in West Bengal (we map cities to states; the cities table shows which).",
    "Pay: 6 of 353 internships (1.7%) state a stipend. We use the top of each stated range, per year for jobs and per month for internships, and leave out listings that state no pay or pay in another currency.",
    "Skills and terms are counted on the 338 listings (95.8%) whose description has at least 200 characters, by keyword match, so one listing can count for several skills (cloud and AI mentions that come from one large employer's standard company description are not counted). The listings come from job boards (Internshala, LinkedIn, Naukri, Shine) and company career pages; the same opening posted in two places can appear twice, and listings that closed before 5 December are not counted.",
    "The sources the index reads change from month to month, so compare shares between editions, not counts. Studojo builds this index for Stu, its AI career agent, to match people to jobs and find who is hiring. The report describes listings, not hires, and 19 days of data is not a trend."
  ],
  "faq": [
    {
      "q": "How many West Bengal internships are there once you set the batch aside?",
      "a": "The total is 353 listings from 224 employers, posted between 16 November and 4 December 2026. One sales support title accounts for 77 of them, so the rest of the list is a good deal smaller than the headline."
    },
    {
      "q": "Are there internships in West Bengal outside Kolkata?",
      "a": "Very few are listed. Durgapur has 11, including hospital roles, and Siliguri, Asansol and Howrah appear only a handful of times. Outside Kolkata, writing directly to local employers is the main route."
    },
    {
      "q": "Is there an internship in West Bengal for students who speak Bengali?",
      "a": "Some listings ask for it: Bengali is mentioned in 19 described listings (5.6%) and Hindi in 28 (8.3%). It helps most in customer-facing and field roles, so say it in the first line of your email when the job involves local customers."
    },
    {
      "q": "Is a paid internship in West Bengal easy to spot?",
      "a": "No. Hardly any listing states a stipend: 6 of 353 (1.7%), too few for a typical figure. Ask for the figure by email before you agree to anything."
    },
    {
      "q": "Why did so many West Bengal internships appear on a Friday?",
      "a": "One employer posted a sales support internship 77 times, and the whole batch went up on Fridays. That is why Friday shows 134 listings (38.0%). It is one upload, not a weekly pattern."
    },
    {
      "q": "Where do West Bengal internship listings for 2026 appear?",
      "a": "Internshala carried 114 (32.3%) and company career sites and ATS pages 109 (30.9%), with LinkedIn at 74 (21.0%), Naukri at 37 (10.5%) and Shine at 19 (5.4%). Almost a third sit on employers' own pages."
    }
  ],
  "takeaway": {
    "sub": "West Bengal, in short",
    "items": [
      [
        "Kolkata is the market",
        "337 of 353 listings name Kolkata. Durgapur is next with 11."
      ],
      [
        "Look past the batch",
        "One sales support title, which names its employer and so is not in the table, makes up 77 listings. Judge your options by the rest."
      ],
      [
        "Ask about the stipend",
        "Only 6 listings state one. Get the figure in writing."
      ],
      [
        "Use Bengali if you have it",
        "Bengali is mentioned in 5.6% of described listings, far above the index."
      ],
      [
        "Write to one person",
        "The manager who needs an intern, not a careers inbox. One follow-up, then move on."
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
    "name": "Studojo Jobs Index, 16 November to 4 December 2026: Internships in West Bengal 2026",
    "description": "353 active entry-level and internship listings for India posted 16 November to 4 December 2026 (West Bengal), with stated pay, locations, skills mentioned and posting days, from the Studojo Jobs Index.",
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
      <StuCta via="report-internships-west-bengal-2026" place="report-end" size="card" title={"Want an internship in Kolkata, or closer to home?"} line={"Your top matches from Stu are free every day. Tell Stu the internship and city you want; it finds the person hiring, verifies the work email and sends your note from your own inbox once you start a campaign."} />
    </DataReport>
  );
}
