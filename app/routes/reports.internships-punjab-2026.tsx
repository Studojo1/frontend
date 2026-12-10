import { StuCta } from "~/components/site-b2c/StuCta";
import { DataReport, dataReportMeta, type DataReportContent } from "~/components/reports/DataReport";

// SEO-W4 (11 and 12 Dec 2026): a data report from the Studojo Jobs Index (India listings posted 16 November to 4 December 2026).
// The numbers come from the index pull of 5 Dec; the words passed the bulk content gate (no invented numbers, no retired claims).
const R: DataReportContent = {
  "slug": "internships-punjab-2026",
  "title": "Internships in Punjab 2026: 90 Listings, Mostly Sales Trainee Seats",
  "short": "Internships in Punjab 2026",
  "description": "Internships in Punjab: 90 listings across Ludhiana, Jalandhar and Amritsar, from 31 employers. Only 1 states a stipend. What the seats are and how to get one.",
  "keywords": "internships in punjab, internship in punjab for students, paid internship in punjab, punjab internship 2026",
  "h1": "Internships in Punjab:",
  "h1em": "90 Listings, a Few Big Batches",
  "sub": "Punjab had 90 internship listings posted between 16 November and 4 December 2026, mostly in Ludhiana (32), Jalandhar (25) and Amritsar (23). They come from just 31 employers, and the ten busiest account for 76.7%. Only 1 listing states a stipend, so pay is a question you ask.",
  "published": "2026-12-13",
  "scope": "Punjab · internships",
  "findings": [
    "**Internships in Punjab come to 90 listings** in the Studojo Jobs Index, posted 16 November to 4 December 2026: **Ludhiana 32, Jalandhar 25 and Amritsar 23**, with Bathinda at 9 and Patiala at 7.",
    "**Most of these come from very few employers.** The 90 listings carry 31 employer names, and the ten busiest account for 76.7%, against 10.5% across the index.",
    "**One title is 30.0% of the state**: Retail Bank Sales Executive Gl Internship, with 27 listings. Oil and gas sales trainee titles, each with a city name attached, show up in five Punjab cities.",
    "**Only 1 of 90 listings states a stipend**, with a ceiling of ₹10,000 a month. Just 2 descriptions print an email address, and 74.4% of listings were found on employers' own career pages, not on job portals.",
    "**Because the list is short, go direct.** Write to the branch manager, the regional sales manager or the hotel's department head with one small proof of work. Stu finds that person, verifies the work email and sends your note from your own inbox once you start a campaign."
  ],
  "stats": [
    {
      "num": "90",
      "label": "Internships listed in Punjab, 16 Nov to 4 Dec 2026",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "1.1%",
      "label": "Of these internships state their pay in rupees",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "10.1%",
      "label": "Of listings with a full description ask for social media",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    }
  ],
  "sections": [
    {
      "title": "Where are internships in Punjab: Ludhiana, Jalandhar or Amritsar?",
      "sub": "Cities named in 90 listings. Several listings name more than one.",
      "paras": [
        "Three cities share almost all of it. Of the 90 internships in Punjab we tracked, Ludhiana is named in 32 (35.6%), Jalandhar in 25 (27.8%) and Amritsar in 23 (25.6%). Bathinda follows with 9 and Patiala with 7. That is the whole posted list for the state across the period we tracked, small enough to read every listing in one evening.",
        "Some bars are the same cities under other names. Ludhiana (West), Jalandhar I and Gumtala Sub Urban, a part of Amritsar, have 4 listings each: this is how some listings spell out a locality instead of the city. Count them with their parent cities, and when you search a portal, try the area name as well as the city name.",
        "Chandigarh (5) and Delhi (3) appear because some listings name a Punjab city and a city outside the state together. Remote work is almost absent: 1 listing carries a remote flag, and 2 descriptions mention work from home. If you live in a smaller town such as Hoshiarpur, Moga or Pathankot, the nearest of the three big cities is where the posted seats are."
      ],
      "chart": {
        "id": "rip23Cities",
        "kind": "hbar",
        "label": "Where the listings are: top cities (Studojo Jobs Index, 16 Nov to 4 Dec 2026, n=90)",
        "labels": [
          "Ludhiana",
          "Jalandhar",
          "Amritsar",
          "Bathinda",
          "Patiala",
          "Chandigarh",
          "Ludhiana (West)",
          "Gumtala Sub Urban",
          "Jalandhar I",
          "Delhi"
        ],
        "values": [
          32,
          25,
          23,
          9,
          7,
          5,
          4,
          4,
          4,
          3
        ],
        "unit": "listings"
      },
      "callout": "**Search by locality too:** Ludhiana (West), Jalandhar I and Gumtala Sub Urban each carry 4 listings that a plain city search can miss."
    },
    {
      "title": "What kind of internship in Punjab for students is on offer?",
      "sub": "The most posted titles, exactly as written.",
      "paras": [
        "Mostly sales trainee seats. Retail Bank Sales Executive Gl Internship is the single biggest title, with 27 listings, 30.0% of the state. The listings do not say what the letters after the job name stand for, so ask the recruiter. Going by the title, the role is selling a bank's retail products from a branch.",
        "The second pattern is oil and gas sales trainee titles with a city in the name: Patiala has 5, Ludhiana, Jalandhar and Amritsar have 4 each, and Bathinda has 3. This is one kind of seat repeated city by city, and all of them came from one employer. Pick the city you can reach every day and apply to that listing, not to all five.",
        "Outside those batches the list thins fast. Hotel Management Intern has 4 listings, Sales And Relationship Manager Internship 3, Digital Marketing Intern 3 and plain Intern 3. If you want marketing, hospitality or accounts, expect two or three posted seats at most, and plan to write to firms in your city that posted nothing at all."
      ],
      "table": {
        "head": [
          "Job title (as posted)",
          "Listings"
        ],
        "rows": [
          [
            "Oil And Gas Sales Trainee Patiala",
            "5"
          ],
          [
            "Oil And Gas Sales Trainee Ludhiana",
            "4"
          ],
          [
            "Oil And Gas Sales Trainee Jalandhar",
            "4"
          ],
          [
            "Oil And Gas Sales Trainee Amritsar",
            "4"
          ],
          [
            "Hotel Management Intern",
            "4"
          ],
          [
            "Intern",
            "3"
          ],
          [
            "Sales And Relationship Manager Internship",
            "3"
          ],
          [
            "Digital Marketing Intern",
            "3"
          ],
          [
            "Oil And Gas Sales Trainee Bathinda",
            "3"
          ],
          [
            "Accounting Internship",
            "2"
          ]
        ],
        "note": "Titles exactly as employers wrote them. 31 different employers posted these listings, and 0.0% of listings do not name the employer. Titles that name an employer are left out."
      }
    },
    {
      "title": "Who posts Punjab internships, and does any say what it pays?",
      "sub": "Role groups matched on 90 job titles.",
      "paras": [
        "Retail sales is a third of the state: 30 listings, 33.3%, almost all from the retail bank batch. Marketing (general) has 7, social media 5, hotel and hospitality 4, and digital marketing, accountant and relationship manager 3 each. HR and business development have 2 each, and content writer, operations executive and telecaller have 1 each.",
        "The employer count tells the real story. Only 31 names sit behind the 90 listings, and the ten busiest account for 76.7%, against 10.5% across the index. In plain terms, most Punjab internships you will see come from very few employers, and none hides its name. 74.4% were found on employers' own career pages and ATS sites, and nearly all of those came through the government's Prime Minister Internship Scheme portal.",
        "Pay is almost never written down. Only 1 of the 90 listings states a stipend in rupees, with a ceiling of ₹10,000 a month, so there is no typical figure to quote, and only 1 description says unpaid. Scheme listings follow the scheme's own rules on monthly support and eligibility, so read those on the official portal before you count on any number."
      ],
      "table": {
        "head": [
          "Role group",
          "Listings",
          "Share"
        ],
        "rows": [
          [
            "retail sales",
            "30",
            "33.3%"
          ],
          [
            "marketing (general)",
            "7",
            "7.8%"
          ],
          [
            "social media",
            "5",
            "5.6%"
          ],
          [
            "hotel and hospitality",
            "4",
            "4.4%"
          ],
          [
            "digital marketing",
            "3",
            "3.3%"
          ],
          [
            "accountant",
            "3",
            "3.3%"
          ],
          [
            "relationship manager",
            "3",
            "3.3%"
          ],
          [
            "HR",
            "2",
            "2.2%"
          ],
          [
            "business development",
            "2",
            "2.2%"
          ],
          [
            "content writer",
            "1",
            "1.1%"
          ],
          [
            "operations executive",
            "1",
            "1.1%"
          ],
          [
            "telecaller",
            "1",
            "1.1%"
          ]
        ],
        "note": "Role groups are matched on the job title; a title can match more than one group, and many titles (associate, executive, trainee) match none."
      },
      "callout": "**One portal, many seats:** if a Punjab listing came through the Prime Minister Internship Scheme, apply on the scheme's official portal and read its eligibility rules first."
    },
    {
      "title": "When do Punjab internships go up, and what do they ask for?",
      "sub": "Posting days for the 90 listings, and what 89 full descriptions mention.",
      "paras": [
        "Saturday, which is unusual. 31 listings (34.4%) went up on a Saturday, against 6.0% across the index, then 18 on Tuesday and 15 on Thursday. One batch posted on a weekend day can make a small state look busy for a moment. Check for new Punjab listings early in the week and again at the weekend, so you see both kinds of posting.",
        "The descriptions say little about skills. Of the 89 full descriptions, only 14 (15.7%) mention communication skills, far below the 58.1% index share, social media in 9 (10.1%) and Excel in 5. Freshers and a certificate are each named in 9 (10.1%). Women candidates come up in 3, and targets and incentives in 2 each.",
        "That silence works for you. When a listing asks for almost nothing specific, the person hiring decides on the conversation. Turn up knowing the product: for a bank seat, the main loan types and the papers a customer needs to bring; for an oil and gas sales seat, who buys and how often; for a hotel seat, how check-in and check-out run on a busy day."
      ],
      "chart": {
        "id": "rip23Days",
        "kind": "bar",
        "label": "Day of the week the listings were posted (Studojo Jobs Index, 16 Nov to 4 Dec 2026, n=90)",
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
          5,
          18,
          9,
          15,
          10,
          31,
          2
        ],
        "unit": "listings"
      }
    },
    {
      "title": "How do you get an internship in Punjab when the list is this short?",
      "sub": "Two routes: the scheme portal, and the person who runs the branch.",
      "paras": [
        "Use both routes. For the scheme batches, apply through the official Prime Minister Internship Scheme portal and check the eligibility rules there. For everything else, write to the person who runs the place: the branch manager at a bank, the area or regional sales manager for oil and gas, the front office or food and beverage head at a hotel, and the owner at a small marketing firm. Only 2 descriptions include an email address.",
        "Send one small proof. For a bank seat, a one-page note on three kinds of customers at a Ludhiana or Jalandhar branch and the product you would offer each. For marketing, three posts for a local business's page. For a hotel, a short guest-arrival checklist. One estimate puts the success rate of an online application at roughly 0.1% to 2% (The Interview Guys, April 2026), and a list of 90 is too short to rely on forms alone.",
        "Write three lines in plain English, or in Punjabi and English if the reader would prefer it: your name and course, your proof, and the city and start date you can manage. Follow up once a few days later. Stu can take on the slow parts: it tracks down the person hiring, confirms their work email and drafts the note from your real work, and it sends from your own inbox only after you start a campaign."
      ]
    }
  ],
  "method": [
    "This report counts **90 listings** from the Studojo Jobs Index: active listings for India posted between 16 November and 4 December 2026, tagged entry-level or internship, as of our pull on 5 December 2026. Only internships are counted, and a listing counts for Punjab when it names a city in Punjab (we map cities to states; the cities table shows which).",
    "Pay: 1 of 90 internships (1.1%) state a stipend. We use the top of each stated range, per year for jobs and per month for internships, and leave out listings that state no pay or pay in another currency.",
    "Skills and terms are counted on the 89 listings (98.9%) whose description has at least 200 characters, by keyword match, so one listing can count for several skills (cloud and AI mentions that come from one large employer's standard company description are not counted). The listings come from job boards (Internshala, LinkedIn, Naukri) and company career pages; the same opening posted in two places can appear twice, and listings that closed before 5 December are not counted.",
    "The sources the index reads change from month to month, so compare shares between editions, not counts. Studojo builds this index for Stu, its AI career agent, to match people to jobs and find who is hiring. The report describes listings, not hires, and 19 days of data is not a trend."
  ],
  "faq": [
    {
      "q": "How many internships in Punjab are listed?",
      "a": "We tracked 90 internship listings naming a Punjab city, posted between 16 November and 4 December 2026. Ludhiana has 32, Jalandhar 25 and Amritsar 23, and 31 employers posted them all."
    },
    {
      "q": "Is there a paid internship in Punjab?",
      "a": "Few listings say. Only 1 of 90 states a stipend in rupees, at ₹10,000 a month, and only 1 says unpaid. For scheme listings, check the monthly support on the official portal; for the rest, ask before you accept."
    },
    {
      "q": "What is the Retail Bank Sales Executive Gl Internship?",
      "a": "It is the biggest title in Punjab, with 27 listings (30.0%). Going by the title, it is a branch sales seat for a bank's retail products; the listings do not say what GL stands for, so ask the recruiter. It came through the Prime Minister Internship Scheme portal."
    },
    {
      "q": "Is there an internship in Punjab for students with no experience?",
      "a": "Yes. Freshers are named in 9 descriptions (10.1%), and the sales trainee batches ask for little beyond talking well with customers. Communication skills are named in 15.7% of descriptions."
    },
    {
      "q": "Why did so many Punjab internships go up on a Saturday?",
      "a": "Because of batches. 31 of the 90 listings (34.4%) were posted on a Saturday, against 6.0% across the index. One large batch can swing a small state's numbers."
    },
    {
      "q": "Where are Punjab internship 2026 listings posted?",
      "a": "Company career sites and ATS pages carried 67 (74.4%), Internshala 11, LinkedIn 10 and Naukri 2. If you search portals only, you miss about three in four Punjab listings."
    }
  ],
  "takeaway": {
    "sub": "Punjab internships in brief.",
    "items": [
      [
        "Three cities, 90 listings",
        "Ludhiana 32, Jalandhar 25 and Amritsar 23."
      ],
      [
        "A few employers dominate",
        "The ten biggest of 31 employers post 76.7% of listings."
      ],
      [
        "Sales trainee seats lead",
        "Retail bank and oil and gas sales batches make up much of the list."
      ],
      [
        "Pay is rarely written",
        "1 listing states a stipend; ask, or read the scheme's own terms."
      ],
      [
        "Go to the branch",
        "Write to the manager who runs the place, with one small proof."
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
    "name": "Studojo Jobs Index, 16 November to 4 December 2026: Internships in Punjab 2026",
    "description": "90 active entry-level and internship listings for India posted 16 November to 4 December 2026 (Punjab), with stated pay, locations, skills mentioned and posting days, from the Studojo Jobs Index.",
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
      <StuCta via="report-internships-punjab-2026" place="report-end" size="card" title={"Want an internship in Ludhiana, Jalandhar or Amritsar?"} line={"Talking to Stu is free: say the internship and the Punjab city you want. Stu finds who is hiring, verifies their work email and writes a short note from your real work, sent from your own inbox once you start a campaign."} />
    </DataReport>
  );
}
