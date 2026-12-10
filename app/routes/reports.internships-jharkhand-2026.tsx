import { StuCta } from "~/components/site-b2c/StuCta";
import { DataReport, dataReportMeta, type DataReportContent } from "~/components/reports/DataReport";

// SEO-W4 (11 and 12 Dec 2026): a data report from the Studojo Jobs Index (India listings posted 16 November to 4 December 2026).
// The numbers come from the index pull of 5 Dec; the words passed the bulk content gate (no invented numbers, no retired claims).
const R: DataReportContent = {
  "slug": "internships-jharkhand-2026",
  "title": "Internships in Jharkhand 2026: Jamshedpur Leads, 2 State a Stipend",
  "short": "Internships in Jharkhand 2026",
  "description": "Internships in Jharkhand: 58 listings from 22 employers, 28 naming Jamshedpur and 23 Ranchi. Only 2 state a stipend. Where they are and who to email.",
  "keywords": "internships in jharkhand, internship in jharkhand for students, paid internship in jharkhand, jharkhand internship 2026",
  "h1": "Internships in Jharkhand:",
  "h1em": "Jamshedpur, Ranchi and Few Stipends",
  "sub": "We counted 58 internships in Jharkhand posted between 16 November and 4 December 2026. Jamshedpur has 28, Ranchi 23 and Dhanbad 9. Just 22 employers posted them, the top ten hold 67.2%, and only 2 listings state a stipend.",
  "published": "2026-12-16",
  "scope": "Jharkhand · internships",
  "findings": [
    "Internships in Jharkhand come to **58 listings, and Jamshedpur (28) has more than Ranchi (23)**. Dhanbad has 9 and Kanke 6, and no listing is marked remote.",
    "**A handful of employers post most of them**: 22 employers in all, with the ten biggest holding 67.2%. One plain title, Trainee, accounts for 14 listings (24.1%) on its own.",
    "**Only 2 of 58 listings (3.4%) state a stipend**, both topping out between ₹5,000 and 10,000 a month. That is too few to call typical, so ask every employer for the figure.",
    "**63.8% of Jharkhand internships were found on company career sites and ATS pages**, against 23.0% across all listings we track. In this state, employers' own pages carry most of the openings.",
    "**None of the 36 Jharkhand listings with a full description gives an email address**, so the move is to find the person who runs the team and write to them. Stu can find that person in Jamshedpur, Ranchi or Dhanbad, verify the work email and send your note from your own inbox once you start a campaign."
  ],
  "stats": [
    {
      "num": "58",
      "label": "Internships listed in Jharkhand, 16 Nov to 4 Dec 2026",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "3.4%",
      "label": "Of these internships state their pay in rupees",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "22.2%",
      "label": "Of listings with a full description ask for social media",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    }
  ],
  "sections": [
    {
      "title": "Where are the internships in Jharkhand?",
      "sub": "Cities named in 58 listings",
      "paras": [
        "Internships in Jharkhand cluster in three places. Of the 58 listings in the Studojo Jobs Index posted between 16 November and 4 December 2026, Jamshedpur is named in 28 (48.3%), Ranchi in 23 (39.7%) and Dhanbad in 9 (15.5%). Kanke, on the edge of Ranchi, adds 6 (10.3%). A listing can name more than one city, so the shares add up to more than 100%.",
        "It is unusual for Jamshedpur to outnumber the state capital, so read it with care: with only 22 employers behind 58 listings, one or two employers can tip a city's count. Bokaro Steel City, Adityapur and East Singhbhum district have 1 listing each. Kolkata (2), Bhubaneswar and Delhi (1 each) appear because some listings name cities outside the state as well.",
        "No listing is marked remote and none leaves the city out, so every internship here expects you on site. If you live in Ranchi, Jamshedpur is a long trip, not a daily commute, so treat the two as separate markets. The site also has a separate report on fresher jobs in Ranchi, which covers full-time roles rather than internships."
      ],
      "chart": {
        "id": "rij27Cities",
        "kind": "hbar",
        "label": "Where the listings are: top cities (Studojo Jobs Index, 16 Nov to 4 Dec 2026, n=58)",
        "labels": [
          "Jamshedpur",
          "Ranchi",
          "Dhanbad",
          "Kanke",
          "Kolkata",
          "Bhubaneswar",
          "Delhi",
          "Bokaro Steel City",
          "East Singhbum",
          "Adityapur"
        ],
        "values": [
          28,
          23,
          9,
          6,
          2,
          1,
          1,
          1,
          1,
          1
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
            "Jamshedpur",
            "28",
            "48.3%"
          ],
          [
            "Ranchi",
            "23",
            "39.7%"
          ],
          [
            "Dhanbad",
            "9",
            "15.5%"
          ],
          [
            "Kanke",
            "6",
            "10.3%"
          ],
          [
            "Kolkata",
            "2",
            "3.4%"
          ],
          [
            "Bhubaneswar",
            "1",
            "1.7%"
          ],
          [
            "Delhi",
            "1",
            "1.7%"
          ],
          [
            "Bokaro Steel City",
            "1",
            "1.7%"
          ],
          [
            "East Singhbum",
            "1",
            "1.7%"
          ],
          [
            "Adityapur",
            "1",
            "1.7%"
          ]
        ],
        "note": "A listing can name more than one city. 0 listings are marked remote and 0 name no city."
      }
    },
    {
      "title": "What internships do Jharkhand employers post, and who posts them?",
      "sub": "The most common titles, as written",
      "paras": [
        "The single most common title is simply Trainee, on 14 listings (24.1%). Oil And Gas Sales Trainee Ranchi and Oil And Gas Sales Trainee Dhanbad have 4 each (6.9%), and Business Development (Sales) Internship has 3. Intern-Hr has 2. After that come one-off listings: fashion communication design, a sports print and interface design role, event coordination, finance and accounts, and a plain Intern.",
        "Behind these 58 listings are just 22 employers, and the ten biggest account for 67.2%. That is the clearest signal in this report: a handful of employers post most of what you see in Jharkhand. 7 listings (12.1%) do not name the employer at all, more than the 8.9% across all listings we track, so read those carefully before you share any documents.",
        "For you, this means two things. If you want a trainee or sales role, the volume is real but comes from few places, so one strong application to each employer is enough. If you want design, HR, finance or events, there are one or two listings each, and the better route is to find the teams in Ranchi or Jamshedpur that do that work and write to them directly."
      ],
      "table": {
        "head": [
          "Job title (as posted)",
          "Listings"
        ],
        "rows": [
          [
            "Trainee",
            "14"
          ],
          [
            "Oil And Gas Sales Trainee Ranchi",
            "4"
          ],
          [
            "Oil And Gas Sales Trainee Dhanbad",
            "4"
          ],
          [
            "Business Development (Sales) Internship",
            "3"
          ],
          [
            "Intern-Hr",
            "2"
          ],
          [
            "Fashion Communication Design Internship",
            "1"
          ],
          [
            "Print Production & Sketch User Interface Designer For Sports",
            "1"
          ],
          [
            "Intern",
            "1"
          ],
          [
            "Event Coordinator",
            "1"
          ],
          [
            "Finance And Accounts Internship",
            "1"
          ]
        ],
        "note": "Titles exactly as employers wrote them. 22 different employers posted these listings, and 12.1% of listings do not name the employer. Titles that name an employer are left out."
      }
    },
    {
      "title": "Is there a paid internship in Jharkhand?",
      "sub": "2 stated stipends in 58 listings",
      "paras": [
        "Paid internships in Jharkhand are hard to spot from the listings. Only 2 of 58 (3.4%) state a stipend in rupees, and both top out between ₹5,000 and 10,000 a month. Two numbers cannot tell you what a typical stipend is in the state. The other 96.6% say nothing about pay, and silence is not the same as unpaid.",
        "For context, across all 17,575 internships in the Studojo Jobs Index, 2.3% state a stipend and the median top is ₹14,000 a month. Jharkhand's two figures sit below that, but two listings are not a pattern. What you can do is ask: in your first exchange with the person hiring, ask for the monthly stipend and the duration, and keep the answer in writing.",
        "Only 36 of the 58 listings (62.1%) carry a full description, against 82.4% across all listings we track, so the terms below rest on a small base. A certificate is mentioned in 22.2%, freshers in 19.4%, women candidates in 16.7% and incentives in 13.9%. A diploma comes up in 11.1% and BTech, BE or computer science in 8.3%. None mentions a registration, training or deposit fee, a bond or unpaid work."
      ],
      "callout": "**Lead:** Ask for the stipend and the duration in writing before you agree to a start date."
    },
    {
      "title": "What skills do Jharkhand internships ask for, and when are they posted?",
      "sub": "What 36 full descriptions mention, and the posting days",
      "paras": [
        "Communication skills lead, named in 12 of the 36 full descriptions (33.3%). Social media is next at 22.2%, Excel at 16.7% and English at 13.9%. Hindi, Canva, Adobe tools, SEO, JavaScript, React or Node, and cloud platforms appear in 2 listings each (5.6%), and SQL, Tally, CRM tools and calling in 1 each. It is a short list, which means a small, real sample of work will stand out.",
        "The day chart shows Friday carried 18 listings (31.0%), followed by Tuesday with 12, Wednesday 11 and Thursday 10. Monday had 6, Saturday 1 and Sunday none. With only 22 employers, a Friday peak like this most likely reflects one or two employers uploading together, so do not plan your search around a single day.",
        "Where they were listed stands out more. Company career sites and ATS pages carried 37 of the 58 (63.8%), Naukri 7 (12.1%), Internshala 6 (10.3%), LinkedIn 5 (8.6%) and Shine 3 (5.2%). In Jharkhand, the careers page of an employer you already know is often where the internship sits, so check those pages directly before you rely on a job board."
      ],
      "chart": {
        "id": "rij27Days",
        "kind": "bar",
        "label": "Day of the week the listings were posted (Studojo Jobs Index, 16 Nov to 4 Dec 2026, n=58)",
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
          6,
          12,
          11,
          10,
          18,
          1,
          0
        ],
        "unit": "listings"
      }
    },
    {
      "title": "How do you get an internship in Jharkhand?",
      "sub": "Who to write to in Jamshedpur, Ranchi and Dhanbad",
      "paras": [
        "Write to the person who runs the work. In Jamshedpur and Adityapur, for engineering or trainee roles, that is the plant, production or maintenance head, or the HR manager who runs the trainee intake. In Ranchi, for design, HR or events, the founder or the team head. In Dhanbad, for sales trainee roles, the area sales manager. No listing gives an email address, so finding the right person is your job.",
        "Send one piece of proof made for that team: a short note on a process you studied in your diploma or BTech, a one-page sales plan for two Dhanbad markets, an Excel sheet that tracks stock or attendance, or two event posters. The email has three lines: who you are and which city you are in, what you made for them, and whether they take interns from January.",
        "If nothing comes back in four or five days, follow up once and then move on. Because most listings sit on employers' own career pages, apply there too and mention in your email that you did. Stu handles the legwork in between: finding who is hiring, verifying the work email, writing a personal note from your real work and sending it from your own inbox when you start a campaign."
      ]
    }
  ],
  "method": [
    "This report counts **58 listings** from the Studojo Jobs Index: active listings for India posted between 16 November and 4 December 2026, tagged entry-level or internship, as of our pull on 5 December 2026. Only internships are counted, and a listing counts for Jharkhand when it names a city in Jharkhand (we map cities to states; the cities table shows which).",
    "Pay: 2 of 58 internships (3.4%) state a stipend. We use the top of each stated range, per year for jobs and per month for internships, and leave out listings that state no pay or pay in another currency.",
    "Skills and terms are counted on the 36 listings (62.1%) whose description has at least 200 characters, by keyword match, so one listing can count for several skills (cloud and AI mentions that come from one large employer's standard company description are not counted). The listings come from job boards (Naukri, Internshala, LinkedIn, Shine) and company career pages; the same opening posted in two places can appear twice, and listings that closed before 5 December are not counted.",
    "The sources the index reads change from month to month, so compare shares between editions, not counts. Studojo builds this index for Stu, its AI career agent, to match people to jobs and find who is hiring. The report describes listings, not hires, and 19 days of data is not a trend."
  ],
  "faq": [
    {
      "q": "How many internships are there in Jharkhand?",
      "a": "We count 58, posted between 16 November and 4 December 2026, from 22 employers. Jamshedpur is named in 28, Ranchi in 23 and Dhanbad in 9. The ten biggest employers account for 67.2%."
    },
    {
      "q": "Is there a paid internship in Jharkhand?",
      "a": "Only 2 of 58 listings state a stipend in rupees, both with a top between ₹5,000 and 10,000 a month. That is too few to call typical. Ask each employer for the stipend in writing."
    },
    {
      "q": "Which city in Jharkhand has the most internships?",
      "a": "Jamshedpur, with 28 listings (48.3%), just ahead of Ranchi with 23 (39.7%). Dhanbad has 9 and Kanke 6. A listing can name more than one city."
    },
    {
      "q": "Is there an internship in Jharkhand for students with a diploma?",
      "a": "Some. A diploma is mentioned in 11.1% of the 36 full descriptions and BTech, BE or computer science in 8.3%. Freshers are named in 19.4% of full descriptions."
    },
    {
      "q": "Are there remote internships in Jharkhand?",
      "a": "No listing in this set is marked remote, and none mentions work from home. Plan to be in Jamshedpur, Ranchi or Dhanbad."
    },
    {
      "q": "Where are Jharkhand internship 2026 listings posted?",
      "a": "Mostly on employers' own pages: company career sites and ATS pages carried 37 of 58 (63.8%). Naukri had 7, Internshala 6, LinkedIn 5 and Shine 3."
    }
  ],
  "takeaway": {
    "sub": "What 58 Jharkhand listings tell you",
    "items": [
      [
        "Jamshedpur leads",
        "28 listings, ahead of Ranchi's 23."
      ],
      [
        "Few employers",
        "22 employers posted them, and the top ten hold 67.2%."
      ],
      [
        "Stipends are rare",
        "2 of 58 state one. Ask in writing."
      ],
      [
        "Check career pages",
        "63.8% were found on employers' own sites."
      ],
      [
        "Write to the plant or team head",
        "One sample, three lines, one follow-up."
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
    "name": "Studojo Jobs Index, 16 November to 4 December 2026: Internships in Jharkhand 2026",
    "description": "58 active entry-level and internship listings for India posted 16 November to 4 December 2026 (Jharkhand), with stated pay, locations, skills mentioned and posting days, from the Studojo Jobs Index.",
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
      <StuCta via="report-internships-jharkhand-2026" place="report-end" size="card" title={"Want an internship in Jamshedpur, Ranchi or Dhanbad?"} line={"Tell Stu your field, the city and the stipend you need. Stu finds the manager who is hiring, checks the work email and writes a short note around what you have actually done. Nothing goes out until you start a campaign."} />
    </DataReport>
  );
}
