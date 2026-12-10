import { StuCta } from "~/components/site-b2c/StuCta";
import { DataReport, dataReportMeta, type DataReportContent } from "~/components/reports/DataReport";

// SEO-W4 (11 and 12 Dec 2026): a data report from the Studojo Jobs Index (India listings posted 16 November to 4 December 2026).
// The numbers come from the index pull of 5 Dec; the words passed the bulk content gate (no invented numbers, no retired claims).
const R: DataReportContent = {
  "slug": "internships-by-field-india-2026",
  "title": "Internships by Field in India 2026: Marketing, HR and Sales Lead",
  "short": "Internships by Field in India 2026",
  "description": "Internships by field in India: marketing leads with 1,901 of 17,575 listings, then HR (1,552) and business development (1,193). Which fields state pay.",
  "keywords": "internships by field in india, which internship field has most openings, types of internships in india, internship fields list",
  "h1": "Internships by Field in India:",
  "h1em": "Where the Openings Are",
  "sub": "Marketing (general) has the most internships, 1,901 of the 17,575 listings we track, followed by HR with 1,552 and business development with 1,193. Only 2.3% of all internships state a stipend, and HR states one most often, in 8.1% of its listings.",
  "published": "2026-12-15",
  "scope": "India · internships, by field",
  "findings": [
    "Internships by field in India: **marketing (general) leads with 1,901 listings (10.8%)**, then HR with 1,552 (8.8%) and business development with 1,193 (6.8%), out of 17,575 internships posted between 16 November and 4 December 2026.",
    "**Tech fields are smaller but many**: web development has 478 listings, full stack 310, AI and machine learning 273, data analyst 264, front-end 212 and UI/UX design 197.",
    "**HR states a stipend most often, in 8.1% of its listings**, with a median top of ₹12,000 a month. Business development shows a ₹25,000 median but only 3.4% state one, and AI and machine learning, finance and retail sales listings state none.",
    "**A certificate is mentioned in 35.2% of internship descriptions** and work from home in 13.3%, while 5.6% say unpaid. 3,185 internships (18.1%) are marked remote.",
    "**Whatever your field, the move that works is emailing the person who leads that team** with one small piece of work; only 6.6% of descriptions give an address. Stu finds the lead for your field, verifies the work email and sends your note from your own inbox once you start a campaign."
  ],
  "stats": [
    {
      "num": "17,575",
      "label": "Internships, by field, 16 Nov to 4 Dec 2026",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "₹14,000",
      "label": "Median stated stipend a month, from the 402 internships that state one",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "23.3%",
      "label": "Of listings with a full description ask for social media",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    }
  ],
  "sections": [
    {
      "title": "Which internship field has the most openings in India?",
      "sub": "Internships grouped by the field their title matches",
      "paras": [
        "Sorted as internships by field in India, marketing (general) has the most: 1,901 of the 17,575 internship listings in the Studojo Jobs Index posted between 16 November and 4 December 2026 (10.8%). HR is second with 1,552 (8.8%) and business development third with 1,193 (6.8%). Social media follows with 1,017 (5.8%) and digital marketing with 587 (3.3%). Groups are matched on the title, so one listing can count in two fields.",
        "Put marketing, social media and digital marketing side by side and you see where most internship titles point: getting attention and customers for a business. That is not a judgment on other fields, just how employers title internships. Many listings, such as a plain Intern or Trainee, match no field at all, so read each count as a floor for that field rather than its full size.",
        "Below the top five, the list spreads out. Web development has 478, content writing 358, video editing 351, graphic design 347, recruiting 336, operations 319 and full stack development 310. Then come AI and machine learning (273), data analyst (264), front-end (212), UI/UX design (197), retail sales (196), finance (190) and SEO (183). Legal has 130 and accounting 167."
      ],
      "chart": {
        "id": "ribfi226Fld",
        "kind": "hbar",
        "label": "Internships by field, 16 Nov to 4 Dec 2026",
        "labels": [
          "marketing (general)",
          "HR",
          "business development",
          "social media",
          "digital marketing",
          "web-dev",
          "content writer",
          "video editor",
          "graphic designer",
          "recruiter and talent acquisition",
          "operations executive",
          "full stack developer"
        ],
        "values": [
          1901,
          1552,
          1193,
          1017,
          587,
          478,
          358,
          351,
          347,
          336,
          319,
          310
        ],
        "unit": "listings"
      },
      "table": {
        "head": [
          "Field (role group)",
          "Internships",
          "Share that state a stipend",
          "Median stated stipend a month"
        ],
        "rows": [
          [
            "marketing (general)",
            "1,901",
            "1.5%",
            "₹12,000"
          ],
          [
            "HR",
            "1,552",
            "8.1%",
            "₹12,000"
          ],
          [
            "business development",
            "1,193",
            "3.4%",
            "₹25,000"
          ],
          [
            "social media",
            "1,017",
            "1.7%",
            "too few state one"
          ],
          [
            "digital marketing",
            "587",
            "3.9%",
            "₹10,000"
          ],
          [
            "web-dev",
            "478",
            "0.6%",
            "too few state one"
          ],
          [
            "content writer",
            "358",
            "0.8%",
            "too few state one"
          ],
          [
            "video editor",
            "351",
            "2.8%",
            "too few state one"
          ],
          [
            "graphic designer",
            "347",
            "3.2%",
            "too few state one"
          ],
          [
            "recruiter and talent acquisition",
            "336",
            "4.2%",
            "too few state one"
          ],
          [
            "operations executive",
            "319",
            "0.9%",
            "too few state one"
          ],
          [
            "full stack developer",
            "310",
            "0.3%",
            "too few state one"
          ],
          [
            "AI and machine learning",
            "273",
            "0.0%",
            "too few state one"
          ],
          [
            "data analyst",
            "264",
            "1.5%",
            "too few state one"
          ],
          [
            "front-end developer",
            "212",
            "0.9%",
            "too few state one"
          ],
          [
            "UI/UX designer",
            "197",
            "0.5%",
            "too few state one"
          ],
          [
            "retail sales",
            "196",
            "0.0%",
            "too few state one"
          ],
          [
            "finance",
            "190",
            "0.0%",
            "too few state one"
          ],
          [
            "SEO",
            "183",
            "4.4%",
            "too few state one"
          ],
          [
            "hotel and hospitality",
            "173",
            "2.3%",
            "too few state one"
          ],
          [
            "software developer",
            "171",
            "0.6%",
            "too few state one"
          ],
          [
            "accountant",
            "167",
            "1.2%",
            "too few state one"
          ],
          [
            "customer service",
            "152",
            "2.6%",
            "too few state one"
          ],
          [
            "electrical and electronics engineer",
            "152",
            "0.7%",
            "too few state one"
          ],
          [
            "legal",
            "130",
            "1.5%",
            "too few state one"
          ]
        ],
        "note": "Role groups matched on the internship title; a title can match more than one group."
      },
      "callout": "**Lead:** A field with a few hundred listings is not a small field. It is a list short enough to read in full."
    },
    {
      "title": "Which internship fields state a stipend, and what do they pay?",
      "sub": "Stated stipends by field, top of the range",
      "paras": [
        "Very few internships in any field state a stipend. Across all 17,575, only 402 do (2.3%), with a median top of ₹14,000 a month. HR states one most often, in 8.1% of its listings, with a median of ₹12,000. SEO follows at 4.4%, recruiting at 4.2% and digital marketing at 3.9%, the last with a median of ₹10,000 that rests on very few listings.",
        "Business development shows the highest field median, ₹25,000 a month, but only 3.4% of its listings state pay, so read it as the top of a range on a small base. Marketing (general) has a ₹12,000 median from just 1.5% of its listings, again too few to call typical. AI and machine learning, finance and retail sales state no stipend at all in this set, and full stack states one in 0.3%.",
        "The stipend chart covers the 402 internships that state pay. 171 (42.5%) top out between ₹10,000 and 20,000 a month and 104 (25.9%) between ₹20,000 and 40,000. 69 sit between ₹5,000 and 10,000, 39 under ₹5,000 and 19 at ₹40,000 or more. With 97.7% of listings silent, the figure you get in any field will come from asking, not from reading."
      ],
      "chart": {
        "id": "ribfi226Stipend",
        "kind": "bar",
        "label": "Stated stipend, top of range, per month (402 internships that state pay in rupees)",
        "labels": [
          "under ₹5,000",
          "₹5,000 to 10,000",
          "₹10,000 to 20,000",
          "₹20,000 to 40,000",
          "₹40,000 or more"
        ],
        "values": [
          39,
          69,
          171,
          104,
          19
        ],
        "unit": "listings"
      }
    },
    {
      "title": "Types of internships in India: what are they called?",
      "sub": "The most repeated titles, and the skills descriptions mention",
      "paras": [
        "The titles employers use are plain. Business Development (Sales) Internship is the most repeated, on 436 listings (2.5%). Human Resources Intern has 219, Digital Marketing Intern 212, Content And Social Media Marketing Internship 210 and Digital Marketing Internship 205. Business Development Intern has 201, Human Resources (Hr) Internship 200 and Sales Intern 199. Social media marketing titles fill the last two rows, with 159 and 154.",
        "8,863 different employers posted these internships, and the ten biggest account for only 10.9%, so no handful of posters dominates the national picture. That is useful for you: in most fields there are hundreds of separate teams, each with one person who decides. Only 2.4% of internship listings hide the employer, so you can usually see who you would be working for.",
        "The skills chart shows what the 15,589 full descriptions mention. Communication skills lead at 53.2%, then social media at 23.3%, Excel at 21.3% and English at 20.4%. CRM tools (8.5%), Canva (7.5%), Python (7.2%), SEO (7.1%), Adobe tools (6.8%) and ChatGPT or AI tools (6.4%) follow. If you can show proof of only one tool, Excel and social media are the ones named most often."
      ],
      "chart": {
        "id": "ribfi226Skills",
        "kind": "hbar",
        "label": "Share of listings that mention each skill (15,589 listings with a full description)",
        "labels": [
          "communication skills",
          "social media",
          "Excel",
          "English",
          "CRM tools (Salesforce, HubSpot or similar)",
          "Canva",
          "Python",
          "SEO",
          "Adobe tools (Photoshop, Illustrator)",
          "ChatGPT or AI tools"
        ],
        "values": [
          53.2,
          23.3,
          21.3,
          20.4,
          8.5,
          7.5,
          7.2,
          7.1,
          6.8,
          6.4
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
            "436"
          ],
          [
            "Human Resources Intern",
            "219"
          ],
          [
            "Digital Marketing Intern",
            "212"
          ],
          [
            "Content And Social Media Marketing Internship",
            "210"
          ],
          [
            "Digital Marketing Internship",
            "205"
          ],
          [
            "Business Development Intern",
            "201"
          ],
          [
            "Human Resources (Hr) Internship",
            "200"
          ],
          [
            "Sales Intern",
            "199"
          ],
          [
            "Social Media Marketing Internship",
            "159"
          ],
          [
            "Social Media Marketing Intern",
            "154"
          ]
        ],
        "note": "Titles exactly as employers wrote them. 8,863 different employers posted these listings, and 2.4% of listings do not name the employer."
      }
    },
    {
      "title": "Internship fields list: remote, certificate or unpaid?",
      "sub": "What internship descriptions say about the terms",
      "paras": [
        "A certificate is the term mentioned most, in 35.2% of the 15,589 full descriptions. Freshers come next at 21.9%. Work from home is mentioned in 13.3% and a portfolio in 11.3%. Incentives (10.4%) and targets (9.5%) show where sales work sits in the list. Unpaid appears in 5.6%, hybrid in 3.9%, work from office in 3.2% and GitHub in 3.1%.",
        "Remote is a real option across the list. 3,185 internships (18.1%) are marked remote, and 4,220 name no city at all. For content writing, design, social media and development, asking for a remote internship is fair. For roles that meet customers in person, such as field sales or retail, check the location line before you assume you can work from home.",
        "Degree mentions follow the fields. BTech, BE or computer science is named in 12.1% of full descriptions, MBA or PGDM in 6.1%, a diploma in 4.4%, BBA in 4.1% and BCom in 3.4%. A pre-placement offer is mentioned in 2.8%, and a registration, training or deposit fee in 23 listings. Our rule is simple: never pay to start an internship, in any field."
      ],
      "chart": {
        "id": "ribfi226Terms",
        "kind": "hbar",
        "label": "What the listings say about the job: share that mention each term (15,589 listings with a full description)",
        "labels": [
          "a certificate",
          "freshers",
          "work from home",
          "a portfolio",
          "incentives",
          "targets",
          "unpaid",
          "hybrid",
          "work from office",
          "GitHub"
        ],
        "values": [
          35.2,
          21.9,
          13.3,
          11.3,
          10.4,
          9.5,
          5.6,
          3.9,
          3.2,
          3.1
        ],
        "unit": "%"
      }
    },
    {
      "title": "How do you get an internship in your field?",
      "sub": "Who to write to, field by field",
      "paras": [
        "Write to the person who leads the team in your field, not to a generic careers inbox. For marketing, social media and SEO, that is the marketing head or the agency founder. For HR and recruiting, the HR manager or the talent acquisition lead. For business development, the sales or growth head. For development and data, the engineering or analytics lead. For design, the design lead or the studio founder.",
        "Send one piece of work in that field's language: three posts and a one-line plan for marketing, a one-page onboarding checklist for HR, a short list of ten target customers for business development, a small working app or a cleaned dataset for tech, two screens for UI/UX. Only 6.6% of descriptions give an email address, so finding the right person is part of the work.",
        "The email has three lines: who you are, what you made for them, and one question about a start date and the stipend. Follow up a single time after four or five days, and if there is still no answer, move to the next team in your field. Stu does the slow parts: it finds who is hiring in your field, verifies their work email, writes a personal note from your real work and sends it from your own inbox once you start a campaign."
      ]
    }
  ],
  "method": [
    "This report counts **17,575 listings** from the Studojo Jobs Index: active listings for India posted between 16 November and 4 December 2026, tagged entry-level or internship, as of our pull on 5 December 2026. Only internships are counted, grouped by the field their title matches.",
    "Pay: 402 of 17,575 internships (2.3%) state a stipend. We use the top of each stated range, per year for jobs and per month for internships, and leave out listings that state no pay or pay in another currency.",
    "Skills and terms are counted on the 15,589 listings (88.7%) whose description has at least 200 characters, by keyword match, so one listing can count for several skills (cloud and AI mentions that come from one large employer's standard company description are not counted). The listings come from job boards (LinkedIn, Internshala, Shine, Naukri) and company career pages; the same opening posted in two places can appear twice, and listings that closed before 5 December are not counted.",
    "The sources the index reads change from month to month, so compare shares between editions, not counts. Studojo builds this index for Stu, its AI career agent, to match people to jobs and find who is hiring. The report describes listings, not hires, and 19 days of data is not a trend."
  ],
  "faq": [
    {
      "q": "Which internship field has the most openings in India?",
      "a": "Marketing (general), with 1,901 of 17,575 internships posted between 16 November and 4 December 2026. HR is second with 1,552 and business development third with 1,193."
    },
    {
      "q": "What are the main types of internships in India?",
      "a": "By title, the biggest are marketing, HR, business development, social media and digital marketing. Tech internships include web development (478), full stack (310), AI and machine learning (273) and data analyst (264). Design, content, video editing, recruiting, finance and legal each have a few hundred or fewer."
    },
    {
      "q": "Which internship field pays the highest stipend?",
      "a": "Business development shows the highest median stated stipend, ₹25,000 a month, but only 3.4% of its listings state one. HR states pay most often (8.1%), with a ₹12,000 median. Most fields have too few stated stipends for any median."
    },
    {
      "q": "Which tech internship fields have the most listings?",
      "a": "Web development leads with 478, then full stack (310), AI and machine learning (273), data analyst (264), front-end (212), UI/UX design (197) and software developer (171). Almost none of them state a stipend, so ask."
    },
    {
      "q": "How many internships state a stipend?",
      "a": "Only 402 of 17,575 (2.3%) state a stipend in rupees. The median top is ₹14,000 a month, and 42.5% of those fall between ₹10,000 and 20,000."
    },
    {
      "q": "Can you do a remote internship in any field?",
      "a": "3,185 internships (18.1%) are marked remote and work from home is mentioned in 13.3% of full descriptions. Remote fits content, design, social media and development work best, so ask for it there."
    }
  ],
  "takeaway": {
    "sub": "The field picture in five lines",
    "items": [
      [
        "Marketing leads",
        "1,901 internships, then HR (1,552) and business development (1,193)."
      ],
      [
        "Tech is spread thin",
        "Web development, full stack, AI and data each have a few hundred."
      ],
      [
        "Stipends are rare everywhere",
        "2.3% state one, and HR does most often at 8.1%."
      ],
      [
        "Certificates are common",
        "35.2% of descriptions mention one."
      ],
      [
        "Write to the field's team lead",
        "One sample in that field's language, one follow-up."
      ]
    ]
  },
  "related": [
    {
      "slug": "salary-in-job-title-report-2026",
      "kicker": "Data",
      "title": "Salary in the Job Title 2026"
    },
    {
      "slug": "urgent-hiring-job-titles-2026",
      "kicker": "Data",
      "title": "Urgent Hiring Jobs for Freshers 2026"
    },
    {
      "slug": "studojo-jobs-index-december-2026",
      "kicker": "Index",
      "title": "Studojo Jobs Index, December 2026"
    }
  ],
  "dataset": {
    "name": "Studojo Jobs Index, 16 November to 4 December 2026: Internships by Field in India 2026",
    "description": "17,575 active entry-level and internship listings for India posted 16 November to 4 December 2026 (internships, by field), with stated pay, locations, skills mentioned and posting days, from the Studojo Jobs Index.",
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
      <StuCta via="report-internships-by-field-india-2026" place="report-end" size="card" title={"Which team in your field should hear from you first?"} line={"Tell Stu your field, where you want to intern and the stipend you are after. Stu finds internships that fit and the person hiring, verifies their work email and writes a short note from your real work."} />
    </DataReport>
  );
}
