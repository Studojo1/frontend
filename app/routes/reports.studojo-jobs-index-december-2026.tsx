import { StuCta } from "~/components/site-b2c/StuCta";
import { DataReport, dataReportMeta, type DataReportContent } from "~/components/reports/DataReport";

// SEO-DEC (5 Dec 2026): a data report from the Studojo Jobs Index (India listings posted 16 November to 4 December 2026).
// The numbers come from the index pull of 5 Dec; the words passed the bulk content gate (no invented numbers, no retired claims).
const R: DataReportContent = {
  "slug": "studojo-jobs-index-december-2026",
  "title": "Fresher Jobs in India, December 2026: Data From 123,310 Listings",
  "short": "Studojo Jobs Index, December 2026",
  "description": "Fresher jobs in India, December 2026: 123,310 entry-level jobs and internships posted 16 November to 4 December, with pay, cities, roles and skills.",
  "keywords": "fresher jobs india december 2026, fresher jobs data india, job market for freshers india december 2026, internships india december 2026, fresher salary india 2026, studojo jobs index",
  "h1": "The Studojo Jobs Index: fresher jobs in India,",
  "h1em": "December 2026",
  "sub": "The Studojo Jobs Index holds 123,310 fresher jobs and internships in India posted from 16 November to 4 December 2026: 105,735 jobs and 17,575 internships. Bengaluru has the most listings, customer service is the biggest role group, and jobs that state pay put the median at ₹3.6 lakh a year.",
  "published": "2026-12-05",
  "scope": "India · freshers and interns",
  "findings": [
    "**Fresher jobs in India, December 2026:** the index holds **123,310 entry-level and internship listings** posted between 16 November and 4 December, of which **105,735 are jobs and 17,575 are internships** (14.3%).",
    "**About 70% of entry-level jobs give no salary at all.** The 32,274 that do put the median top of the range at **₹3.6 lakh a year**. Only **402 internships (2.3%)** name a stipend, and their median is **₹14,000 a month**.",
    "**Bengaluru (14,387) and Mumbai (13,842) lead the cities**, with Delhi (8,702) and Chennai (8,193) next. **5.1% of listings are marked remote**, and 9,191 name no city.",
    "**Customer service is the largest role group, with 10,048 listings**, ahead of HR (6,785) and relationship manager roles (6,555). **Communication skills appear in 58.1% of descriptions** and English in 22.8%.",
    "**Only 7.3% of listings with a description include an email address**; the rest route you to a form or portal. The move that works is to **write to the person who runs the team**, and finding that person is the slow part Stu handles for you."
  ],
  "stats": [
    {
      "num": "123,310",
      "label": "Entry-level and internship listings in India, 16 Nov to 4 Dec 2026",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "₹3.6 lakh",
      "label": "Median stated pay a year, from the 32,274 jobs that state it (30.5%)",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "14.9%",
      "label": "Of listings with a full description ask for Excel",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    }
  ],
  "sections": [
    {
      "title": "How many fresher jobs were posted in India in December 2026?",
      "sub": "Fresher jobs data for India, 16 November to 4 December, in one picture",
      "paras": [
        "The Studojo Jobs Index holds 123,310 fresher jobs and internships in India posted from 16 November to 4 December 2026 and still active at our 5 December pull. 105,735 are entry-level jobs and 17,575 are internships, so roughly 1 listing in 7 is an internship (14.3%). The window is 19 days long. That is enough to show what employers are putting up right now. It is not enough to say whether hiring is rising or falling.",
        "Listings are not hires, and one opening can sit on two sites at once. We found these in five main places: Naukri (43.5%), company career sites and applicant tracking pages (23.0%), LinkedIn (17.2%), Shine (10.1%) and Internshala (6.1%). 43,772 different employers posted them. No single employer dominates: the 10 biggest posters account for 10.5% of the index, and 8.9% of listings do not say who the employer is.",
        "The most posted title is Customer Care Executive, on 1,367 listings, followed by Business Development Associate (1,277), Sales Executive (907) and Relationship Manager (699). Associate Housekeeping (639) and Picker / Packer (443) also sit near the top, a reminder that entry-level work covers hotels and warehouses as well as offices. Even the top title is only 1.1% of the index, so a search for one exact title misses most of what is posted."
      ],
      "chart": {
        "id": "rsjid20Mix",
        "kind": "doughnut",
        "label": "Full-time entry-level jobs vs internships (Studojo Jobs Index, 16 Nov to 4 Dec 2026, n=123,310)",
        "labels": [
          "Entry-level jobs",
          "Internships"
        ],
        "values": [
          105735,
          17575
        ],
        "unit": "listings"
      },
      "callout": "**Read the day split loosely:** Thursday carried 23.8% of listings and Sunday 3.7%, but the window holds three of every weekday and only two Saturdays and two Sundays."
    },
    {
      "title": "Which roles have the most fresher jobs?",
      "sub": "Every big role group: listings, internship share, how often pay is stated, and the median",
      "paras": [
        "Customer service is the largest role group in the index, with 10,048 listings, and only 1.5% of them are internships. HR (6,785), relationship manager roles (6,555), business development (5,848) and field sales (4,654) follow, then insurance (4,279) and telecaller roles (3,592). If you are at ease on the phone or across a counter, this is where the deepest pools of fresher openings are.",
        "The internship column splits the table in two. Social media roles are 60.0% internships, marketing (general) 59.9%, full stack developer 57.3%, web development 53.2% and AI and machine learning 51.5%. In those fields an internship is usually the door in. HR (22.9%) and business development (20.4%) sit in the middle, while customer service, relationship manager and insurance roles hire almost entirely into full-time jobs.",
        "How often pay is stated swings just as widely. 76.4% of warehouse jobs and 70.2% of academic counsellor jobs give a salary, against 7.1% in insurance and 6.6% for software developers. Where enough jobs state pay to give a median, digital marketing and travel and visa roles sit highest at ₹6 lakh a year and SEO lowest at ₹2.2 lakh. Data entry shows ₹5.5 lakh, which is a reason to read those listings closely, not a rate to expect."
      ],
      "table": {
        "head": [
          "Role group",
          "Listings",
          "Internships",
          "Jobs stating pay",
          "Median stated pay, per year"
        ],
        "rows": [
          [
            "customer service",
            "10,048",
            "1.5%",
            "42.7%",
            "3.8 lakh"
          ],
          [
            "HR",
            "6,785",
            "22.9%",
            "25.2%",
            "3.5 lakh"
          ],
          [
            "relationship manager",
            "6,555",
            "1.1%",
            "18.7%",
            "4 lakh"
          ],
          [
            "business development",
            "5,848",
            "20.4%",
            "18.3%",
            "4.2 lakh"
          ],
          [
            "field sales",
            "4,654",
            "2.3%",
            "50.1%",
            "3.6 lakh"
          ],
          [
            "insurance",
            "4,279",
            "0.2%",
            "7.1%",
            "3.5 lakh"
          ],
          [
            "telecaller",
            "3,592",
            "3.0%",
            "57.0%",
            "3 lakh"
          ],
          [
            "hotel and hospitality",
            "3,431",
            "5.0%",
            "17.6%",
            "3 lakh"
          ],
          [
            "marketing (general)",
            "3,174",
            "59.9%",
            "37.9%",
            "3.1 lakh"
          ],
          [
            "recruiter and talent acquisition",
            "2,956",
            "11.4%",
            "31.7%",
            "3.5 lakh"
          ],
          [
            "international voice process",
            "2,097",
            "0.0%",
            "50.7%",
            "4.2 lakh"
          ],
          [
            "accountant",
            "2,044",
            "8.2%",
            "29.4%",
            "2.6 lakh"
          ],
          [
            "process associate",
            "1,968",
            "0.4%",
            "18.5%",
            "4.1 lakh"
          ],
          [
            "social media",
            "1,695",
            "60.0%",
            "8.7%",
            "2.4 lakh"
          ],
          [
            "retail sales",
            "1,562",
            "12.5%",
            "31.3%",
            "3 lakh"
          ],
          [
            "digital marketing",
            "1,447",
            "40.6%",
            "27.7%",
            "6 lakh"
          ],
          [
            "operations executive",
            "1,413",
            "22.6%",
            "31.6%",
            "2.5 lakh"
          ],
          [
            "admin executive",
            "1,391",
            "1.2%",
            "46.8%",
            "2.5 lakh"
          ],
          [
            "chat process",
            "1,330",
            "0.5%",
            "58.1%",
            "4 lakh"
          ],
          [
            "front office and reception",
            "1,221",
            "0.7%",
            "31.1%",
            "2.5 lakh"
          ],
          [
            "loans",
            "1,081",
            "2.7%",
            "32.9%",
            "3.5 lakh"
          ],
          [
            "teaching",
            "1,021",
            "1.7%",
            "25.5%",
            "3.5 lakh"
          ],
          [
            "technical support",
            "1,012",
            "2.7%",
            "24.0%",
            "4.2 lakh"
          ],
          [
            "academic counsellor",
            "975",
            "1.1%",
            "70.2%",
            "5 lakh"
          ],
          [
            "supply chain and logistics",
            "947",
            "7.0%",
            "25.2%",
            "3 lakh"
          ],
          [
            "graphic designer",
            "943",
            "36.8%",
            "14.3%",
            "3 lakh"
          ],
          [
            "chef and kitchen",
            "914",
            "1.6%",
            "30.3%",
            "2.8 lakh"
          ],
          [
            "content writer",
            "903",
            "39.6%",
            "9.7%",
            "3.5 lakh"
          ],
          [
            "video editor",
            "900",
            "39.0%",
            "14.4%",
            "2.8 lakh"
          ],
          [
            "web-dev",
            "899",
            "53.2%",
            "8.6%",
            "4 lakh"
          ],
          [
            "mechanical engineer",
            "882",
            "14.2%",
            "26.8%",
            "3.6 lakh"
          ],
          [
            "data entry",
            "871",
            "4.7%",
            "57.6%",
            "5.5 lakh"
          ],
          [
            "collections",
            "854",
            "2.2%",
            "53.7%",
            "3.5 lakh"
          ],
          [
            "electrical and electronics engineer",
            "841",
            "18.1%",
            "27.7%",
            "3.5 lakh"
          ],
          [
            "travel and visa",
            "824",
            "1.2%",
            "55.7%",
            "6 lakh"
          ],
          [
            "sales officer",
            "794",
            "0.5%",
            "51.0%",
            "4 lakh"
          ],
          [
            "warehouse",
            "744",
            "0.8%",
            "76.4%",
            "2.4 lakh"
          ],
          [
            "QA and software testing",
            "710",
            "17.6%",
            "13.2%",
            "3.6 lakh"
          ],
          [
            "tax and GST",
            "700",
            "7.7%",
            "13.9%",
            "3.5 lakh"
          ],
          [
            "design engineer and CAD",
            "698",
            "5.9%",
            "30.7%",
            "3.8 lakh"
          ],
          [
            "software developer",
            "670",
            "25.5%",
            "6.6%",
            "4.2 lakh"
          ],
          [
            "AR caller",
            "668",
            "0.9%",
            "39.3%",
            "5 lakh"
          ],
          [
            "lab and quality control",
            "661",
            "8.0%",
            "26.0%",
            "3.5 lakh"
          ],
          [
            "civil engineer",
            "624",
            "5.4%",
            "32.7%",
            "3.4 lakh"
          ],
          [
            "audit",
            "623",
            "14.1%",
            "22.6%",
            "4.2 lakh"
          ],
          [
            "data analyst",
            "621",
            "42.5%",
            "23.2%",
            "3.5 lakh"
          ],
          [
            "real estate sales",
            "596",
            "8.2%",
            "40.4%",
            "4.3 lakh"
          ],
          [
            "nursing",
            "586",
            "1.4%",
            "29.4%",
            "3.8 lakh"
          ],
          [
            "receptionist",
            "561",
            "0.2%",
            "47.0%",
            "2.5 lakh"
          ],
          [
            "management trainee",
            "555",
            "15.0%",
            "20.6%",
            "4 lakh"
          ],
          [
            "back office",
            "544",
            "1.3%",
            "48.0%",
            "2.4 lakh"
          ],
          [
            "full stack developer",
            "541",
            "57.3%",
            "10.4%",
            "too few"
          ],
          [
            "AI and machine learning",
            "530",
            "51.5%",
            "5.1%",
            "too few"
          ],
          [
            "SEO",
            "445",
            "41.1%",
            "25.2%",
            "2.2 lakh"
          ],
          [
            "finance",
            "441",
            "43.1%",
            "7.2%",
            "too few"
          ],
          [
            "graduate engineer trainee",
            "441",
            "17.5%",
            "21.7%",
            "3.2 lakh"
          ],
          [
            "interior designer",
            "440",
            "19.8%",
            "26.6%",
            "3.8 lakh"
          ],
          [
            "front-end developer",
            "429",
            "49.4%",
            "6.5%",
            "too few"
          ],
          [
            "service engineer",
            "423",
            "1.2%",
            "42.8%",
            "3.4 lakh"
          ],
          [
            "legal",
            "416",
            "31.2%",
            "20.6%",
            "3.2 lakh"
          ]
        ],
        "note": "Role groups are matched on the job title; a title can match more than one group, and many generic titles match none."
      }
    },
    {
      "title": "Which cities have the most fresher jobs?",
      "sub": "The 20 cities with the most listings, and how many of each are internships",
      "paras": [
        "Bengaluru has the most fresher listings in the index: 14,387, or 11.7%. Mumbai is a close second with 13,842 (11.2%), then Delhi (8,702), Chennai (8,193) and Hyderabad (7,551). Pune, Noida, Gurugram, Kolkata and Ahmedabad complete the top 10. Together the two leaders hold close to a quarter of everything posted, so if you can work in either, you have the widest choice of teams to write to.",
        "Internships follow a different map. Bengaluru (1,964), Mumbai (1,703) and Delhi (1,282) lead, and then Pune (988), Gurugram (984) and Noida (831) all carry more internships than Chennai (500), even though Chennai has more listings overall than any of them. If an internship is your goal, Pune and the cities around Delhi give you more to aim at than their total counts suggest.",
        "Past the big metros, Jaipur (2,947), Chandigarh (2,421), Kochi (2,085) and Indore (1,995) each carry close to 2,000 listings or more, with Coimbatore (1,908), Surat (1,835) and Lucknow (1,609) not far behind. 6,297 listings, 5.1% of the index, are marked remote, and 9,191 name no city. A listing can name more than one city, so the city counts overlap a little."
      ],
      "chart": {
        "id": "rsjid20Cities",
        "kind": "hbar",
        "label": "Where the listings are: top cities (Studojo Jobs Index, 16 Nov to 4 Dec 2026, n=123,310)",
        "labels": [
          "Bengaluru",
          "Mumbai",
          "Delhi",
          "Chennai",
          "Hyderabad",
          "Pune",
          "Noida",
          "Gurugram",
          "Kolkata",
          "Ahmedabad"
        ],
        "values": [
          14387,
          13842,
          8702,
          8193,
          7551,
          7483,
          6185,
          6149,
          4996,
          4817
        ],
        "unit": "listings"
      },
      "table": {
        "head": [
          "City",
          "Listings",
          "Internships"
        ],
        "rows": [
          [
            "Bengaluru",
            "14,387",
            "1,964"
          ],
          [
            "Mumbai",
            "13,842",
            "1,703"
          ],
          [
            "Delhi",
            "8,702",
            "1,282"
          ],
          [
            "Chennai",
            "8,193",
            "500"
          ],
          [
            "Hyderabad",
            "7,551",
            "684"
          ],
          [
            "Pune",
            "7,483",
            "988"
          ],
          [
            "Noida",
            "6,185",
            "831"
          ],
          [
            "Gurugram",
            "6,149",
            "984"
          ],
          [
            "Kolkata",
            "4,996",
            "337"
          ],
          [
            "Ahmedabad",
            "4,817",
            "436"
          ],
          [
            "Jaipur",
            "2,947",
            "379"
          ],
          [
            "Chandigarh",
            "2,421",
            "199"
          ],
          [
            "Kochi",
            "2,085",
            "220"
          ],
          [
            "Indore",
            "1,995",
            "238"
          ],
          [
            "Coimbatore",
            "1,908",
            "123"
          ],
          [
            "Surat",
            "1,835",
            "92"
          ],
          [
            "Lucknow",
            "1,609",
            "131"
          ],
          [
            "Faridabad",
            "1,545",
            "75"
          ],
          [
            "Nagpur",
            "1,219",
            "120"
          ],
          [
            "Bhubaneswar",
            "993",
            "69"
          ]
        ]
      }
    },
    {
      "title": "What is the average fresher salary in India in 2026?",
      "sub": "Stated pay for jobs and internships, and how few listings give it",
      "paras": [
        "The median fresher salary in the index is ₹3.6 lakh a year, counted across the 32,274 entry-level jobs that state pay in rupees. That is 30.5% of all jobs; the other 69.5% say nothing about pay. We take the top of each stated range. The middle half of those jobs runs from ₹2.8 lakh to ₹5 lakh, and the ₹3 to 5 lakh band is the largest, holding 45.7% of them.",
        "The ends of the chart are thin. 8.2% of jobs that state pay offer under ₹2 lakh a year and 19.1% offer ₹2 to 3 lakh. At the upper end, 20.8% state ₹5 to 8 lakh, and then it drops away fast: 4.0% state ₹8 to 12 lakh, 1.0% state ₹12 to 20 lakh and 1.0% state ₹20 lakh or more. A very high figure on a fresher listing deserves questions before it deserves excitement.",
        "Internships say even less. Only 402 of 17,575 internships, 2.3%, state a stipend in rupees. Among those, the median top of range is ₹14,000 a month, 42.5% sit between ₹10,000 and 20,000, and 25.9% go up to ₹20,000 to 40,000. 9.7% offer under ₹5,000. With so few stating a stipend at all, read these figures as a rough guide, not a rate card, and ask before you accept.",
        "So what does a fresher earn? Most listings will not tell you. Treat the top of a stated range as the most you will get, and raise pay on the first call rather than after the offer. The role table above helps you set a number: among roles with enough stated pay, medians run from ₹2.2 lakh a year for SEO to ₹6 lakh for digital marketing."
      ],
      "chart": {
        "id": "rsjid20Pay",
        "kind": "bar",
        "label": "Stated salary, top of range, per year (32,274 jobs that state pay in rupees)",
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
          2656,
          6177,
          14763,
          6727,
          1285,
          337,
          329
        ],
        "unit": "listings"
      }
    },
    {
      "title": "What do employers ask freshers for?",
      "sub": "Skills, terms, and what to do about the missing email address",
      "paras": [
        "Of the 101,639 listings with a full description, 58.1% mention communication skills and 22.8% mention English. Excel comes up in 14.9%, calling or telecalling in 10.4%, CRM tools in 9.6% and Hindi in 7.3%. Technical skills are rarer across the whole index: cloud appears in 3.4% of descriptions, Python in 3.1% and machine learning or generative AI in 2.4%. Treat these as the base layer, then check what listings for your own role add.",
        "The terms show what the work is like. 27.0% of descriptions name freshers outright, 20.5% mention targets and 11.2% incentives, which fits an index led by sales and service titles. 8.7% mention night, rotational, US or UK shifts, and 5.6% want immediate joining. Degrees come up less than you might expect: 8.0% mention a diploma, 7.3% BTech, BE or computer science, and 4.9% any graduate. 148 listings ask for a registration, training or deposit fee. Never pay to get a job.",
        "Then the part no chart shows. Only 7.3% of listings with a description give an email address, and an average opening draws about 242 applications (The Interview Guys, April 2026, citing Business Insider data). So write to the person who runs the team instead: the sales manager, the branch head, the HR lead or the marketing lead. Keep it to three lines: the role you want, one piece of real work, and why this team. Follow up once, about a week later.",
        "Make the proof fit the role. For sales or business development, a one-minute recorded pitch for their product. For marketing or social media, three posts you made. For HR, a short note on how you would shortlist applicants for one opening. For an analyst role, one page on a dataset you cleaned. Stu does the slow parts: it finds jobs that fit and the person hiring, with a verified work email, writes the email, and sends it from your own inbox only once you start a campaign."
      ],
      "chart": {
        "id": "rsjid20Skills",
        "kind": "hbar",
        "label": "Share of listings that mention each skill (101,639 listings with a full description)",
        "labels": [
          "communication skills",
          "English",
          "Excel",
          "calling or telecalling",
          "CRM tools (Salesforce, HubSpot or similar)",
          "negotiation",
          "social media",
          "Hindi",
          "cloud (AWS, Azure, GCP)",
          "Python"
        ],
        "values": [
          58.1,
          22.8,
          14.9,
          10.4,
          9.6,
          8.2,
          8.1,
          7.3,
          3.4,
          3.1
        ],
        "unit": "%"
      }
    }
  ],
  "method": [
    "This report counts **123,310 listings** from the Studojo Jobs Index: active listings for India posted between 16 November and 4 December 2026, tagged entry-level or internship, as of our pull on 5 December 2026. It covers every listing in the index for those 19 days.",
    "Pay: 32,274 of 105,735 entry-level listings (30.5%) state a salary in rupees and 402 of 17,575 internships (2.3%) state a stipend. We use the top of each stated range, per year for jobs and per month for internships, and leave out listings that state no pay or pay in another currency.",
    "Skills and terms are counted on the 101,639 listings (82.4%) whose description has at least 200 characters, by keyword match, so one listing can count for several skills (cloud and AI mentions that come from one large employer's standard company description are not counted). The listings come from job boards (Naukri, LinkedIn, Shine, Internshala) and company career pages; the same opening posted in two places can appear twice, and listings that closed before 5 December are not counted.",
    "The sources the index reads change from month to month, so compare shares between editions, not counts. Studojo builds this index for Stu, its AI career agent, to match people to jobs and find who is hiring. The report describes listings, not hires, and 19 days of data is not a trend."
  ],
  "faq": [
    {
      "q": "How many fresher jobs were posted in India in December 2026?",
      "a": "The December 2026 edition of the Studojo Jobs Index holds 123,310 active entry-level and internship listings for India posted from 16 November to 4 December 2026: 105,735 jobs and 17,575 internships, as of our 5 December pull. These are listings, not hires, and one opening can appear on more than one site."
    },
    {
      "q": "What is the average fresher salary in India in 2026?",
      "a": "Among the 32,274 entry-level listings that state a salary in rupees, the median top of the stated range is ₹3.6 lakh a year, and the middle half runs from ₹2.8 lakh to ₹5 lakh. Only 30.5% of entry-level listings state pay at all, so treat this as what employers advertise, not what every fresher earns."
    },
    {
      "q": "How many internships are there in India in December 2026, and what do they pay?",
      "a": "The index holds 17,575 internship listings posted from 16 November to 4 December 2026. Only 402 of them (2.3%) state a stipend in rupees; their median top of range is ₹14,000 a month, and 42.5% fall between ₹10,000 and 20,000. Most internship listings say nothing about pay, so ask before you accept."
    },
    {
      "q": "Which city has the most fresher jobs in India?",
      "a": "Bengaluru, with 14,387 listings, or 11.7% of the index. Mumbai (13,842), Delhi (8,702), Chennai (8,193) and Hyderabad (7,551) follow. For internships, Bengaluru (1,964), Mumbai (1,703) and Delhi (1,282) lead, and Pune and Gurugram each carry close to a thousand."
    },
    {
      "q": "What is the job market for freshers in India like in December 2026?",
      "a": "Heavy on sales and service. Customer service is the largest role group with 10,048 listings, Customer Care Executive is the most posted title, and 20.5% of descriptions mention targets. A 19-day window shows what employers posted, not whether hiring is rising or falling."
    },
    {
      "q": "Can I cite the Studojo Jobs Index?",
      "a": "Yes. Cite it as Studojo Jobs Index, December 2026 (16 November to 4 December), and link this page. Every figure here comes from active India listings tagged entry-level or internship as of our 5 December 2026 pull. The November edition and the October edition have their own reports, but the sources the index reads change from month to month, so do not compare counts across editions."
    }
  ],
  "takeaway": {
    "sub": "Five ways to use this edition's numbers",
    "items": [
      [
        "Aim where the openings are",
        "Customer service, HR and relationship manager roles top the role table, and Bengaluru and Mumbai top the cities. More listings in your role and city means more teams you can write to."
      ],
      [
        "Treat stated pay as the ceiling",
        "Only 30.5% of jobs and 2.3% of internships state pay. The median stated top is ₹3.6 lakh a year for jobs and ₹14,000 a month for internships."
      ],
      [
        "Show the skill everyone asks for",
        "Communication skills come up in 58.1% of descriptions and English in 22.8%. Prove them with something real, such as a recorded pitch or a one-page write-up."
      ],
      [
        "Read the terms before you say yes",
        "Targets appear in 20.5% of descriptions and shifts in 8.7%. Ask about both, and never pay a fee to get a job."
      ],
      [
        "Email the person who hires",
        "Only 7.3% of listings with a description give an email. Find the team lead, send three lines and one piece of work, and follow up once."
      ]
    ]
  },
  "related": [
    {
      "slug": "studojo-jobs-index-november-2026",
      "kicker": "Index",
      "title": "Studojo Jobs Index, November 2026"
    },
    {
      "slug": "studojo-jobs-index-october-2026",
      "kicker": "Index",
      "title": "Studojo Jobs Index, October 2026"
    },
    {
      "slug": "fresher-salary-india-2026",
      "kicker": "Data",
      "title": "Fresher Salary in India 2026"
    }
  ],
  "dataset": {
    "name": "Studojo Jobs Index, 16 November to 4 December 2026: Studojo Jobs Index, December 2026",
    "description": "123,310 active entry-level and internship listings for India posted 16 November to 4 December 2026 (the Studojo Jobs Index), with stated pay, locations, skills mentioned and posting days, from the Studojo Jobs Index.",
    "variables": [
      "listings",
      "city",
      "stated salary (INR, top of range)",
      "stated stipend (INR per month)",
      "skills and terms mentioned",
      "posting weekday"
    ]
  },
  "directory": {
    "title": "Reports built on this index",
    "sub": "100 new reports on 16 November to 4 December data, and the earlier editions",
    "groups": [
      {
        "heading": "New this edition: a role in a city",
        "links": [
          {
            "href": "/reports/international-voice-jobs-in-bangalore-for-freshers-2026",
            "label": "International Voice Jobs in Bangalore 2026"
          },
          {
            "href": "/reports/international-voice-jobs-in-hyderabad-for-freshers-2026",
            "label": "International Voice Jobs in Hyderabad"
          },
          {
            "href": "/reports/international-voice-jobs-in-mumbai-for-freshers-2026",
            "label": "International Voice Jobs in Mumbai 2026"
          },
          {
            "href": "/reports/international-voice-jobs-in-chennai-for-freshers-2026",
            "label": "International Voice Jobs in Chennai 2026"
          },
          {
            "href": "/reports/international-voice-jobs-in-noida-for-freshers-2026",
            "label": "International Voice Jobs in Noida 2026"
          },
          {
            "href": "/reports/international-voice-jobs-in-gurgaon-for-freshers-2026",
            "label": "International Voice Jobs in Gurgaon 2026"
          },
          {
            "href": "/reports/chat-process-jobs-in-bangalore-for-freshers-2026",
            "label": "Chat Process Jobs in Bangalore 2026"
          },
          {
            "href": "/reports/chat-process-jobs-in-hyderabad-for-freshers-2026",
            "label": "Chat Process Jobs in Hyderabad 2026"
          },
          {
            "href": "/reports/chat-process-jobs-in-chennai-for-freshers-2026",
            "label": "Chat Process Jobs in Chennai 2026"
          },
          {
            "href": "/reports/recruiter-jobs-in-noida-for-freshers-2026",
            "label": "Recruiter Jobs in Noida for Freshers 2026"
          },
          {
            "href": "/reports/recruiter-jobs-in-bangalore-for-freshers-2026",
            "label": "Recruiter Jobs in Bangalore for Freshers 2026"
          },
          {
            "href": "/reports/recruiter-jobs-in-delhi-for-freshers-2026",
            "label": "Recruiter Jobs in Delhi for Freshers 2026"
          },
          {
            "href": "/reports/ar-caller-jobs-in-chennai-for-freshers-2026",
            "label": "AR Caller Jobs in Chennai for Freshers 2026"
          },
          {
            "href": "/reports/ar-caller-jobs-in-hyderabad-for-freshers-2026",
            "label": "AR Caller Jobs in Hyderabad for Freshers 2026"
          },
          {
            "href": "/reports/medical-coding-jobs-in-chennai-for-freshers-2026",
            "label": "Medical Coding Jobs in Chennai for Freshers"
          },
          {
            "href": "/reports/customer-service-jobs-in-chandigarh-for-freshers-2026",
            "label": "Customer Service Jobs in Chandigarh 2026"
          },
          {
            "href": "/reports/customer-service-jobs-in-indore-for-freshers-2026",
            "label": "Customer Service Jobs in Indore 2026"
          },
          {
            "href": "/reports/customer-service-jobs-in-coimbatore-for-freshers-2026",
            "label": "Customer Service Jobs in Coimbatore 2026"
          },
          {
            "href": "/reports/customer-service-jobs-in-kochi-for-freshers-2026",
            "label": "Customer Service Jobs in Kochi 2026"
          },
          {
            "href": "/reports/relationship-manager-jobs-in-ahmedabad-for-freshers-2026",
            "label": "Relationship Manager Jobs in Ahmedabad 2026"
          },
          {
            "href": "/reports/relationship-manager-jobs-in-kolkata-for-freshers-2026",
            "label": "Kolkata Relationship Manager Jobs 2026"
          },
          {
            "href": "/reports/relationship-manager-jobs-in-noida-for-freshers-2026",
            "label": "Noida Relationship Manager Jobs 2026"
          },
          {
            "href": "/reports/hr-jobs-in-chandigarh-for-freshers-2026",
            "label": "HR Jobs in Chandigarh for Freshers 2026"
          },
          {
            "href": "/reports/hr-jobs-in-jaipur-for-freshers-2026",
            "label": "HR Jobs in Jaipur for Freshers 2026"
          },
          {
            "href": "/reports/hr-jobs-in-indore-for-freshers-2026",
            "label": "HR Jobs in Indore for Freshers 2026"
          },
          {
            "href": "/reports/business-development-jobs-in-jaipur-for-freshers-2026",
            "label": "Business Development Jobs in Jaipur"
          },
          {
            "href": "/reports/field-sales-jobs-in-chandigarh-for-freshers-2026",
            "label": "Field Sales Jobs in Chandigarh"
          },
          {
            "href": "/reports/marketing-executive-jobs-in-ahmedabad-for-freshers-2026",
            "label": "Marketing Jobs in Ahmedabad for Freshers"
          },
          {
            "href": "/reports/admin-executive-jobs-in-mumbai-for-freshers-2026",
            "label": "Admin Executive Jobs in Mumbai"
          },
          {
            "href": "/reports/tax-jobs-in-mumbai-for-freshers-2026",
            "label": "Tax and GST Jobs in Mumbai for Freshers"
          },
          {
            "href": "/reports/tax-jobs-in-bangalore-for-freshers-2026",
            "label": "Tax and GST Jobs in Bangalore for Freshers"
          },
          {
            "href": "/reports/front-office-jobs-in-mumbai-for-freshers-2026",
            "label": "Front Office Jobs in Mumbai for Freshers"
          },
          {
            "href": "/reports/front-office-jobs-in-bangalore-for-freshers-2026",
            "label": "Front Office Jobs in Bangalore for Freshers"
          },
          {
            "href": "/reports/loan-officer-jobs-in-mumbai-for-freshers-2026",
            "label": "Loan Officer Jobs in Mumbai for Freshers"
          },
          {
            "href": "/reports/hotel-hospitality-jobs-in-gurgaon-for-freshers-2026",
            "label": "Hotel Jobs in Gurgaon for Freshers"
          },
          {
            "href": "/reports/process-associate-jobs-in-noida-for-freshers-2026",
            "label": "Process Associate Jobs in Noida 2026"
          }
        ]
      },
      {
        "heading": "New this edition: cities",
        "links": [
          {
            "href": "/reports/jobs-for-freshers-in-faridabad-2026",
            "label": "Jobs for Freshers in Faridabad 2026"
          },
          {
            "href": "/reports/jobs-for-freshers-in-ghaziabad-2026",
            "label": "Jobs for Freshers in Ghaziabad 2026"
          },
          {
            "href": "/reports/jobs-for-freshers-in-patna-2026",
            "label": "Jobs for Freshers in Patna 2026"
          },
          {
            "href": "/reports/jobs-for-freshers-in-raipur-2026",
            "label": "Jobs for Freshers in Raipur 2026"
          },
          {
            "href": "/reports/jobs-for-freshers-in-nashik-2026",
            "label": "Jobs for Freshers in Nashik 2026"
          },
          {
            "href": "/reports/jobs-for-freshers-in-goa-2026",
            "label": "Jobs for Freshers in Goa 2026"
          },
          {
            "href": "/reports/jobs-for-freshers-in-rajkot-2026",
            "label": "Jobs for Freshers in Rajkot 2026"
          },
          {
            "href": "/reports/jobs-for-freshers-in-dehradun-2026",
            "label": "Jobs for Freshers in Dehradun 2026"
          },
          {
            "href": "/reports/jobs-for-freshers-in-trivandrum-2026",
            "label": "Jobs for Freshers in Trivandrum 2026"
          },
          {
            "href": "/reports/jobs-for-freshers-in-madurai-2026",
            "label": "Jobs for Freshers in Madurai 2026"
          },
          {
            "href": "/reports/jobs-for-freshers-in-vijayawada-2026",
            "label": "Jobs for Freshers in Vijayawada 2026"
          },
          {
            "href": "/reports/jobs-for-freshers-in-ludhiana-2026",
            "label": "Jobs for Freshers in Ludhiana 2026"
          },
          {
            "href": "/reports/jobs-for-freshers-in-kanpur-2026",
            "label": "Jobs for Freshers in Kanpur 2026"
          },
          {
            "href": "/reports/jobs-for-freshers-in-ranchi-2026",
            "label": "Jobs for Freshers in Ranchi 2026"
          },
          {
            "href": "/reports/jobs-for-freshers-in-guwahati-2026",
            "label": "Jobs for Freshers in Guwahati 2026"
          },
          {
            "href": "/reports/jobs-for-freshers-in-trichy-2026",
            "label": "Jobs for Freshers in Trichy 2026"
          },
          {
            "href": "/reports/jobs-for-freshers-in-mysore-2026",
            "label": "Jobs for Freshers in Mysore 2026"
          }
        ]
      },
      {
        "heading": "New this edition: internships by city",
        "links": [
          {
            "href": "/reports/internships-noida-2026",
            "label": "Internships in Noida 2026"
          },
          {
            "href": "/reports/internships-gurgaon-2026",
            "label": "Internships in Gurgaon 2026"
          },
          {
            "href": "/reports/internships-chandigarh-2026",
            "label": "Internships in Chandigarh 2026"
          },
          {
            "href": "/reports/internships-kochi-2026",
            "label": "Internships in Kochi 2026"
          },
          {
            "href": "/reports/internships-lucknow-2026",
            "label": "Internships in Lucknow 2026"
          },
          {
            "href": "/reports/internships-coimbatore-2026",
            "label": "Internships in Coimbatore 2026"
          },
          {
            "href": "/reports/internships-nagpur-2026",
            "label": "Internships in Nagpur 2026"
          }
        ]
      },
      {
        "heading": "New this edition: roles across India",
        "links": [
          {
            "href": "/reports/recruiter-jobs-for-freshers-india-2026",
            "label": "Recruiter Jobs for Freshers 2026"
          },
          {
            "href": "/reports/international-voice-jobs-for-freshers-india-2026",
            "label": "International Voice Jobs for Freshers 2026"
          },
          {
            "href": "/reports/ar-caller-jobs-for-freshers-india-2026",
            "label": "AR Caller Jobs for Freshers 2026"
          },
          {
            "href": "/reports/loan-officer-jobs-for-freshers-india-2026",
            "label": "Loans Jobs for Freshers 2026"
          },
          {
            "href": "/reports/chef-jobs-for-freshers-india-2026",
            "label": "Chef Jobs for Freshers 2026"
          },
          {
            "href": "/reports/travel-jobs-for-freshers-india-2026",
            "label": "Travel Consultant Jobs for Freshers 2026"
          },
          {
            "href": "/reports/tax-jobs-for-freshers-india-2026",
            "label": "Tax and GST Jobs for Freshers 2026"
          },
          {
            "href": "/reports/receptionist-jobs-for-freshers-india-2026",
            "label": "Receptionist Jobs for Freshers 2026"
          },
          {
            "href": "/reports/production-jobs-for-freshers-india-2026",
            "label": "Production Engineer Jobs for Freshers 2026"
          },
          {
            "href": "/reports/architect-jobs-for-freshers-india-2026",
            "label": "Architect Jobs for Freshers 2026"
          },
          {
            "href": "/reports/fashion-designer-jobs-for-freshers-india-2026",
            "label": "Fashion Designer Jobs for Freshers 2026"
          },
          {
            "href": "/reports/customer-success-jobs-for-freshers-india-2026",
            "label": "Customer Success Jobs for Freshers 2026"
          },
          {
            "href": "/reports/quality-engineer-jobs-for-freshers-india-2026",
            "label": "Quality Engineer Jobs for Freshers 2026"
          },
          {
            "href": "/reports/lab-technician-jobs-for-freshers-india-2026",
            "label": "Lab Technician Jobs for Freshers 2026"
          },
          {
            "href": "/reports/presales-jobs-for-freshers-india-2026",
            "label": "Presales Jobs for Freshers 2026"
          },
          {
            "href": "/reports/export-import-jobs-for-freshers-india-2026",
            "label": "Export Import Jobs for Freshers 2026"
          },
          {
            "href": "/reports/clinical-research-jobs-for-freshers-india-2026",
            "label": "Clinical Research Jobs for Freshers 2026"
          },
          {
            "href": "/reports/draftsman-jobs-for-freshers-india-2026",
            "label": "Draughtsman Jobs for Freshers 2026"
          },
          {
            "href": "/reports/company-secretary-jobs-for-freshers-india-2026",
            "label": "Company Secretary Jobs for Freshers 2026"
          },
          {
            "href": "/reports/payroll-jobs-for-freshers-india-2026",
            "label": "Payroll Jobs for Freshers 2026"
          }
        ]
      },
      {
        "heading": "New this edition: internships by role",
        "links": [
          {
            "href": "/reports/recruitment-internship-india-2026",
            "label": "Recruitment Internship in India 2026"
          },
          {
            "href": "/reports/interior-design-internship-india-2026",
            "label": "Interior Design Internship in India 2026"
          },
          {
            "href": "/reports/architecture-internship-india-2026",
            "label": "Architecture Internship in India 2026"
          },
          {
            "href": "/reports/event-management-internship-india-2026",
            "label": "Event Management Internship India 2026"
          },
          {
            "href": "/reports/python-internship-india-2026",
            "label": "Python Internship in India 2026"
          }
        ]
      },
      {
        "heading": "New this edition: jobs by degree",
        "links": [
          {
            "href": "/reports/jobs-for-diploma-holders-2026",
            "label": "Jobs for Diploma Holders 2026"
          },
          {
            "href": "/reports/jobs-for-10th-pass-2026",
            "label": "Jobs for 10th Pass 2026"
          },
          {
            "href": "/reports/jobs-for-bsc-freshers-2026",
            "label": "Jobs for BSc Freshers 2026"
          },
          {
            "href": "/reports/iti-jobs-for-freshers-2026",
            "label": "ITI Jobs for Freshers 2026"
          },
          {
            "href": "/reports/jobs-for-ba-freshers-2026",
            "label": "Jobs for BA Freshers 2026"
          },
          {
            "href": "/reports/jobs-for-mcom-freshers-2026",
            "label": "Jobs for MCom Freshers 2026"
          },
          {
            "href": "/reports/jobs-for-msc-freshers-2026",
            "label": "Jobs for MSc Freshers 2026"
          },
          {
            "href": "/reports/jobs-for-mtech-freshers-2026",
            "label": "Jobs for MTech Freshers 2026"
          }
        ]
      },
      {
        "heading": "New this edition: jobs that ask for a regional language",
        "links": [
          {
            "href": "/reports/tamil-speaking-jobs-for-freshers-2026",
            "label": "Tamil Speaking Jobs for Freshers 2026"
          },
          {
            "href": "/reports/kannada-speaking-jobs-for-freshers-2026",
            "label": "Kannada Speaking Jobs for Freshers 2026"
          },
          {
            "href": "/reports/telugu-speaking-jobs-for-freshers-2026",
            "label": "Telugu Speaking Jobs for Freshers 2026"
          },
          {
            "href": "/reports/marathi-speaking-jobs-for-freshers-2026",
            "label": "Marathi Speaking Jobs for Freshers 2026"
          },
          {
            "href": "/reports/malayalam-speaking-jobs-for-freshers-2026",
            "label": "Malayalam Speaking Jobs for Freshers 2026"
          },
          {
            "href": "/reports/bengali-speaking-jobs-for-freshers-2026",
            "label": "Bengali Speaking Jobs for Freshers 2026"
          },
          {
            "href": "/reports/gujarati-speaking-jobs-for-freshers-2026",
            "label": "Gujarati Speaking Jobs for Freshers 2026"
          }
        ]
      },
      {
        "heading": "Earlier editions",
        "links": [
          {
            "href": "/reports/studojo-jobs-index-november-2026",
            "label": "Studojo Jobs Index, November 2026 (1 to 15 November), with its reports by role, city and internship"
          },
          {
            "href": "/reports/studojo-jobs-index-october-2026",
            "label": "Studojo Jobs Index, October 2026, with its 100 reports by role, city and degree"
          }
        ]
      }
    ]
  }
};

export function meta() {
  return dataReportMeta(R);
}

export default function Report() {
  return (
    <DataReport r={R}>
      <StuCta via="report-studojo-jobs-index-december-2026" place="report-end" size="card" title={"Which of these fresher jobs fit you, and who is hiring for them?"} line={"Tell Stu the role, city and pay you want in one short call. Stu finds jobs that fit and the person hiring, writes to them, and nothing goes out from your own inbox until you start a campaign."} />
    </DataReport>
  );
}
