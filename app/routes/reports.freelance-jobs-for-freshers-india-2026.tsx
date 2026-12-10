import { StuCta } from "~/components/site-b2c/StuCta";
import { DataReport, dataReportMeta, type DataReportContent } from "~/components/reports/DataReport";

// SEO-W3 (10 Dec 2026): a data report from the Studojo Jobs Index (India listings posted 16 November to 4 December 2026).
// The numbers come from the index pull of 5 Dec; the words passed the bulk content gate (no invented numbers, no retired claims).
const R: DataReportContent = {
  "slug": "freelance-jobs-for-freshers-india-2026",
  "title": "Freelance Jobs for Freshers 2026: What 355 Listings Really Offer",
  "short": "Freelance Jobs for Freshers 2026",
  "description": "Freelance jobs for freshers in India: 355 listings say freelance in the title, at least 4 in 10 of them recruiting. 109 state pay, median ₹3 lakh a year.",
  "keywords": "freelance jobs for freshers, freelance jobs in india, freelance work for students, freelance jobs from home",
  "h1": "Freelance Jobs for Freshers in India:",
  "h1em": "355 Listings, Read Closely",
  "sub": "We found 355 listings posted between 16 November and 4 December with freelance in the job title. At least 4 in 10 are HR or recruiter roles, many tied to targets, and only 6 are internships. 109 jobs state pay, with a median of ₹3 lakh a year.",
  "published": "2026-12-10",
  "scope": "India · listings with freelance in the title",
  "findings": [
    "Freelance jobs for freshers are mostly **recruiting work**: 146 of the 355 listings (41.1%) fall in the HR group and 142 (40.0%) in recruiter and talent acquisition, matched on the title, and one title can count in both.",
    "**Targets and incentives are common.** Among listings with a full description, 27.4% mention targets and 18.1% mention incentives, so treat each one as a pay-per-result role until it says otherwise.",
    "**A handful of employers post most of these.** 103 employers posted the 355 listings, the ten biggest hold 51.8% of them, and 20.8% do not name the employer at all.",
    "**Pay is stated for 109 jobs (31.2%)**, with a median of ₹3 lakh a year at the top of the stated range. Only 6 listings are internships, and none of them states a stipend.",
    "**The move that works is writing to the person who owns the work**, with one sample attached. Only 19 listings give an email, so Stu finds who hires, verifies their work email and writes a note you send from your own inbox."
  ],
  "stats": [
    {
      "num": "355",
      "label": "Listings with freelance in the title, 16 Nov to 4 Dec 2026",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "₹3 lakh",
      "label": "Median stated pay a year, from the 109 jobs that state it (31.2%)",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "10.8%",
      "label": "Of listings with a full description ask for calling or telecalling",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    }
  ],
  "sections": [
    {
      "title": "What are freelance jobs for freshers in India, really?",
      "sub": "The 30 most common titles, exactly as posted",
      "paras": [
        "Freelance jobs for freshers in India are mostly recruiting and sales roles, not design or writing gigs. We counted 355 listings in the Studojo Jobs Index, posted between 16 November and 4 December, whose job title says freelance. 349 are filed as entry-level jobs and 6 as internships. The plain title Freelancer leads with 41 listings, then Freelance Recruiter with 31 and Freelance Hr Recruiter with 22.",
        "Read past the top of the table and the work changes. Freelance Associate has 20 listings and a freelance field sales title another 20. Further down sit smaller, more specific gigs: Freelance Graphic Designer (5), Freelance Videographer (4), Freelance Video Editor (3), peer reviewer roles in urban planning and digital health, and AI data work such as voice data for regional language speakers, Hindi data annotation and coding evaluation. Several of the busiest titles carry a staffing firm's name, which tells you who is posting.",
        "The terms explain the model. Among the 277 listings with a full description, 27.4% mention targets, 18.1% incentives and 8.3% immediate joining. Freshers are welcome in 26.0%, and a portfolio is asked for in 8.7%, which fits the design and video work. A freelance title with targets usually means you are paid per result, such as per candidate who joins or per sale. Ask how you are paid before you spend a week on it."
      ],
      "chart": {
        "id": "rfjffi221Terms",
        "kind": "hbar",
        "label": "What the listings say about the job: share that mention each term (277 listings with a full description)",
        "labels": [
          "targets",
          "freshers",
          "incentives",
          "work from home",
          "a portfolio",
          "immediate joining",
          "a two-wheeler or driving licence"
        ],
        "values": [
          27.4,
          26.0,
          18.1,
          16.2,
          8.7,
          8.3,
          2.2
        ],
        "unit": "%"
      },
      "table": {
        "head": [
          "Job title (as posted)",
          "Listings",
          "Internships among them"
        ],
        "rows": [
          [
            "Freelancer",
            "41"
          ],
          [
            "Freelance Recruiter",
            "31"
          ],
          [
            "Freelance Hr Recruiter",
            "22"
          ],
          [
            "Freelance Recruiter / Recruitment Team",
            "20"
          ],
          [
            "Freelance Associate",
            "20"
          ],
          [
            "Freelancer - Field Sales",
            "20"
          ],
          [
            "Freelance Graphic Designer",
            "5"
          ],
          [
            "Car Demonstration Executive (Freelancer / Project-Based)",
            "4"
          ],
          [
            "Freelance Peer Reviewer - Urban Planning, Urban Spaces, Urban Design",
            "4"
          ],
          [
            "Freelance Videographer",
            "4"
          ]
        ],
        "note": "Titles exactly as employers wrote them; the same job can be worded many ways, so role groups (table below) are the better guide to volume. Titles that name an employer are left out."
      },
      "callout": "**Lead:** If a freelance listing mentions targets, ask what you earn per result and when it is paid, in writing."
    },
    {
      "title": "Which kind of freelance work has the most listings?",
      "sub": "Role groups matched on the job title",
      "paras": [
        "Recruiting dominates. HR has 146 listings (41.1%) and recruiter and talent acquisition 142 (40.0%); a title such as Freelance Hr Recruiter counts in both. Field sales is a distant third with 22 (6.2%). Everything else is small: hotel and hospitality and chef and kitchen have 7 each, graphic designer and content writer 6 each, and video editor, front-end developer and web development 3 each.",
        "In most of these listings, a freelance recruiter sources candidates for a staffing firm and is often paid when someone joins. That can teach you sourcing, calling and screening quickly. It can also mean weeks of unpaid effort if the firm's openings are weak. If you want HR as a career, the skill is real. Treat the first month as a test of the firm, not of you, and leave if the payouts never arrive.",
        "The skills asked for match that work. Communication skills appear in 63.2% of listings with a description, above the 58.1% across the whole index. English is in 12.3%, calling or telecalling in 10.8% and negotiation in 10.1%. Social media shows up in 8.7% and Adobe tools in 5.1%, which is where the design and content gigs sit. Hindi is in 4.3% and JavaScript, React or Node in 3.2%."
      ],
      "chart": {
        "id": "rfjffi221Skills",
        "kind": "hbar",
        "label": "Share of listings that mention each skill (277 listings with a full description)",
        "labels": [
          "communication skills",
          "English",
          "calling or telecalling",
          "negotiation",
          "social media",
          "Adobe tools (Photoshop, Illustrator)",
          "Hindi",
          "JavaScript, React or Node",
          "CRM tools (Salesforce, HubSpot or similar)",
          "SEO"
        ],
        "values": [
          63.2,
          12.3,
          10.8,
          10.1,
          8.7,
          5.1,
          4.3,
          3.2,
          2.5,
          2.5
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
            "HR",
            "146",
            "41.1%"
          ],
          [
            "recruiter and talent acquisition",
            "142",
            "40.0%"
          ],
          [
            "field sales",
            "22",
            "6.2%"
          ],
          [
            "hotel and hospitality",
            "7",
            "2.0%"
          ],
          [
            "chef and kitchen",
            "7",
            "2.0%"
          ],
          [
            "graphic designer",
            "6",
            "1.7%"
          ],
          [
            "content writer",
            "6",
            "1.7%"
          ],
          [
            "front-end developer",
            "3",
            "0.8%"
          ],
          [
            "video editor",
            "3",
            "0.8%"
          ],
          [
            "web-dev",
            "3",
            "0.8%"
          ],
          [
            "digital marketing",
            "2",
            "0.6%"
          ],
          [
            "business development",
            "2",
            "0.6%"
          ],
          [
            "customer service",
            "2",
            "0.6%"
          ],
          [
            "QA and software testing",
            "2",
            "0.6%"
          ],
          [
            "mechanical engineer",
            "2",
            "0.6%"
          ],
          [
            "AI and machine learning",
            "2",
            "0.6%"
          ],
          [
            "collections",
            "2",
            "0.6%"
          ],
          [
            "animation and 3D",
            "2",
            "0.6%"
          ],
          [
            "game development",
            "2",
            "0.6%"
          ],
          [
            "software developer",
            "1",
            "0.3%"
          ]
        ]
      }
    },
    {
      "title": "Where are freelance jobs in India, and can you work from home?",
      "sub": "Top cities named in the listings",
      "paras": [
        "Noida and Delhi lead. Noida has 69 listings (19.4%) and Delhi 59 (16.6%), followed by Mumbai with 32 (9.0%) and Bengaluru with 24 (6.8%). Vadodara has 20 (5.6%), Pune 17, Hyderabad 15, and Kolkata and Gurugram 13 each. Indore has 11. Across the whole index Bengaluru and Mumbai lead, so this map is different. Because a few employers post most of these listings, one active firm can move a city up the list.",
        "Freelance jobs from home exist, but they are not the norm. 50 listings (14.1%) are marked remote, far above the 5.1% across the index, and 16.2% of listings with a description mention work from home. Another 31 name no city. Most freelance titles still name a city, so expect to meet the team or cover a local area, especially in field sales, where 6 listings ask for a two-wheeler or driving licence.",
        "Where we found them: Naukri carried 75.2% of these listings, LinkedIn 15.5%, and Shine and company career sites and ATS pages 15 each. Internshala had 3. That is where they were posted, not a ranking. Posting days are lopsided too: Friday had 139 listings (39.2%) and Thursday 119 (33.5%), while Sunday had 9."
      ],
      "chart": {
        "id": "rfjffi221Cities",
        "kind": "hbar",
        "label": "Where the listings are: top cities (Studojo Jobs Index, 16 Nov to 4 Dec 2026, n=355)",
        "labels": [
          "Noida",
          "Delhi",
          "Mumbai",
          "Bengaluru",
          "Vadodara",
          "Pune",
          "Hyderabad",
          "Kolkata",
          "Gurugram",
          "Indore"
        ],
        "values": [
          69,
          59,
          32,
          24,
          20,
          17,
          15,
          13,
          13,
          11
        ],
        "unit": "listings"
      }
    },
    {
      "title": "How much do freelance jobs pay freshers?",
      "sub": "109 jobs state pay in rupees",
      "paras": [
        "Among the 109 jobs (31.2%) that state pay in rupees, the median is ₹3 lakh a year and the middle half runs from ₹2.5 lakh to ₹3 lakh. That is the top of each stated range, below the ₹3.6 lakh median across the whole index. The ₹3 to 5 lakh band holds 50 jobs (45.9%), ₹2 to 3 lakh holds 29 (26.6%) and ₹5 to 8 lakh holds 21 (19.3%). Only 8 sit under ₹2 lakh, and 1 states more than ₹12 lakh.",
        "For freelance work, read that number with care. When pay depends on targets, the top of a stated range is often what you earn if everything goes right, not what lands in your account in month one. None of the 6 internships states a stipend. Before you start, ask three things: the fixed amount, if there is one, the rate per result, and the payment date.",
        "Never pay to start. 1 listing in this set mentions a registration, training or deposit fee, and a fee alone is a reason to walk away. A real freelance client pays you; you do not pay them. Also ask whether you may show the work later. For design, video and writing gigs, a piece you can put in your portfolio is part of the pay."
      ],
      "chart": {
        "id": "rfjffi221Pay",
        "kind": "bar",
        "label": "Stated salary, top of range, per year (109 jobs that state pay in rupees)",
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
          29,
          50,
          21,
          0,
          1,
          0
        ],
        "unit": "listings"
      },
      "callout": "**Lead:** When you are starting out, a fixed monthly amount beats a bigger up-to figure."
    },
    {
      "title": "How do you get freelance work as a fresher?",
      "sub": "Who to write to and what to send",
      "paras": [
        "Write to the person who owns the work, not a generic inbox. For recruiting gigs, that is the recruitment lead or the founder of the staffing firm. For design, video and writing, it is the marketing or content lead at the business that needs the work. For AI data and review gigs, it is the project or vendor manager. Only 19 listings (6.9% of those with a description) give an email, so you will usually have to find the person.",
        "Send one small piece of real work. A designer sends two social posts made for that brand. A writer sends a short sample on the client's topic. A recruiter sends a note on where they would look for candidates for one of the firm's open roles and the three questions they would screen on. The email is three lines: what you can do, the sample attached, and how soon you can start. Follow up once after four or five days, then stop.",
        "Mass applying is a poor fit for freelance. The Interview Guys (April 2026) cite a typical success rate of 0.1% to 2% per online application, and a client hiring for one gig wants proof, not volume. If you want the slow parts done, Stu finds work that fits you and the person who can hire you, verifies their work email and writes a short personal note that goes from your own inbox once you start a campaign. It never mass applies."
      ]
    }
  ],
  "method": [
    "This report counts **355 listings** from the Studojo Jobs Index: active listings for India posted between 16 November and 4 December 2026, tagged entry-level or internship, as of our pull on 5 December 2026. A listing counts when its job title says freelance; many are commission or per-task roles, which the report reads from the titles.",
    "Pay: 109 of 349 entry-level listings (31.2%) state a salary in rupees and 0 of 6 internships (0.0%) state a stipend. We use the top of each stated range, per year for jobs and per month for internships, and leave out listings that state no pay or pay in another currency.",
    "Skills and terms are counted on the 277 listings (78.0%) whose description has at least 200 characters, by keyword match, so one listing can count for several skills (cloud and AI mentions that come from one large employer's standard company description are not counted). The listings come from job boards (Naukri, LinkedIn, Shine, Internshala) and company career pages; the same opening posted in two places can appear twice, and listings that closed before 5 December are not counted.",
    "The sources the index reads change from month to month, so compare shares between editions, not counts. Studojo builds this index for Stu, its AI career agent, to match people to jobs and find who is hiring. The report describes listings, not hires, and 19 days of data is not a trend."
  ],
  "faq": [
    {
      "q": "What are the best freelance jobs for freshers?",
      "a": "In this data, most freelance titles are recruiting roles: HR has 146 listings and recruiter and talent acquisition 142 out of 355. Field sales has 22. Graphic design, content writing and video editing have 3 to 6 listings each, so creative freelance work is a small slice of what is posted. Pick the kind of work you can show later."
    },
    {
      "q": "Are there freelance jobs in India for freshers with no experience?",
      "a": "Yes. 26.0% of the freelance listings with a full description mention freshers, and communication skills are the most asked for, in 63.2%. Most of these are recruiting and field sales roles, so ask how pay works before you start."
    },
    {
      "q": "Is freelance work good for students?",
      "a": "It can be, if you pick project work with a clear rate. Only 6 of the 355 listings are internships, and none states a stipend, so most of this is work, not training. Choose gigs whose output can go in a portfolio, and avoid any that charge a fee."
    },
    {
      "q": "Can I find freelance jobs from home?",
      "a": "Some. 50 listings (14.1%) are marked remote and 16.2% of those with a description mention work from home. Most still name a city, led by Noida (69) and Delhi (59), so check whether you are expected to meet the team or cover an area."
    },
    {
      "q": "How much do freelance jobs pay in India?",
      "a": "Among 109 jobs that state pay, the median is ₹3 lakh a year, and the middle half runs from ₹2.5 lakh to ₹3 lakh. Many listings mention targets (27.4%) or incentives (18.1%), so ask what is fixed and what depends on results."
    },
    {
      "q": "Are freelance recruiter jobs genuine?",
      "a": "Many are real commission roles, but check before you start. 20.8% of these listings do not name the employer, and 1 mentions a fee. Ask for the rate per placement, the payment date and the company name in writing, and never pay to join."
    }
  ],
  "takeaway": {
    "sub": "What to do with these numbers",
    "items": [
      [
        "Read the title, then the terms",
        "Most freelance titles are recruiting roles, and 27.4% of descriptions mention targets."
      ],
      [
        "Ask what is fixed",
        "Only 109 jobs state pay, and the median top of range is ₹3 lakh a year."
      ],
      [
        "Pick work you can show",
        "Design, video and writing gigs are few, but each one can become a portfolio piece."
      ],
      [
        "Never pay to join",
        "A real client pays you. Walk away from any registration or deposit fee."
      ],
      [
        "Write to the person who owns the work",
        "Send one sample and a three-line email, then follow up once."
      ]
    ]
  },
  "related": [
    {
      "slug": "apprenticeship-jobs-india-2026",
      "kicker": "Data",
      "title": "Apprenticeship for Freshers 2026"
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
    "name": "Studojo Jobs Index, 16 November to 4 December 2026: Freelance Jobs for Freshers 2026",
    "description": "355 active entry-level and internship listings for India posted 16 November to 4 December 2026 (listings with freelance in the title), with stated pay, locations, skills mentioned and posting days, from the Studojo Jobs Index.",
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
      <StuCta via="report-freelance-jobs-for-freshers-india-2026" place="report-end" size="card" title={"Want freelance work that pays and that you can show?"} line={"Tell Stu the work you want, your city and the pay you need. Stu finds who is hiring, writes a short personal email for each, and sends it from your own inbox once you start."} />
    </DataReport>
  );
}
