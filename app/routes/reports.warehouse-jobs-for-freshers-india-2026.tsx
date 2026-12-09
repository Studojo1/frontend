import { StuCta } from "~/components/site-b2c/StuCta";
import { DataReport, dataReportMeta, type DataReportContent } from "~/components/reports/DataReport";

// SEO-W2 (9 Dec 2026): a data report from the Studojo Jobs Index (India listings posted 16 November to 4 December 2026).
// The numbers come from the index pull of 5 Dec; the words passed the bulk content gate (no invented numbers, no retired claims).
const R: DataReportContent = {
  "slug": "warehouse-jobs-for-freshers-india-2026",
  "title": "Warehouse Jobs for Freshers in India 2026: 6 in 10 Are Picker Packer",
  "short": "Warehouse Jobs for Freshers 2026",
  "description": "Warehouse jobs for freshers in India: 744 listings, 443 titled Picker / Packer, 31.7% in Mumbai. 564 of 738 jobs state pay, mostly ₹2 to 3 lakh.",
  "keywords": "warehouse jobs for freshers, warehouse jobs, warehouse executive jobs, warehouse jobs in india",
  "h1": "Warehouse Jobs for Freshers in India:",
  "h1em": "Mostly Picker and Packer",
  "sub": "Warehouse jobs for freshers are mostly picker and packer roles: 443 of the 744 listings we track, posted between 16 November and 4 December 2026. Mumbai and Bengaluru hold about half. 564 of 738 jobs state pay, and 456 of those top out at ₹2 to 3 lakh a year.",
  "published": "2026-12-09",
  "scope": "India · warehouse · freshers and interns",
  "findings": [
    "**Warehouse jobs for freshers are mostly one title**: Picker / Packer has 443 of 744 listings (59.5%), while Warehouse Executive has 35 and Warehouse Associate 20.",
    "**Two cities hold about half**: Mumbai has 236 listings (31.7%) and Bengaluru 131 (17.6%), and no listing is marked remote.",
    "**Most listings state pay**: 564 of 738 jobs (76.4%) give a figure, and 456 of those 564 (80.9%) have a top of range in the ₹2 to 3 lakh band.",
    "**Shifts and PF come with it**: 60.4% of descriptions mention night, rotational, US or UK shifts and 60.1% PF, ESI or health insurance, against 8.7% and 7.1% across the index.",
    "**For executive and inventory roles, email the warehouse manager** with a small stock sheet you built. Stu finds that person and writes the note, and nothing goes out until you start a campaign."
  ],
  "stats": [
    {
      "num": "744",
      "label": "Warehouse listings in India, 16 Nov to 4 Dec 2026",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "₹2.4 lakh",
      "label": "Median stated pay a year, from the 564 jobs that state it (76.4%)",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    },
    {
      "num": "9.8%",
      "label": "Of listings with a full description ask for Excel",
      "source": "Studojo Jobs Index, 16 Nov to 4 Dec 2026"
    }
  ],
  "sections": [
    {
      "title": "What are warehouse jobs for freshers called?",
      "sub": "Picker and packer on the floor, executive and inventory at the desk.",
      "paras": [
        "Warehouse jobs for freshers in India are, in the listings we track, mostly picker and packer jobs. The Studojo Jobs Index has 744 warehouse listings posted between 16 November and 4 December 2026: 738 jobs and 6 internships. Picker / Packer is the title on 443 of them (59.5%). A picker collects the items on an order from the shelves and a packer boxes and labels them for dispatch.",
        "The remaining titles are the desk and supervision side. Warehouse Executive has 35 listings (4.7%), Warehouse Associate 20, Store Keeper 19, Inventory Executive 12 and Warehouse Supervisor 10. Warehouse Assistant and Inventory Associate have 5 each. These roles track stock coming in and going out, match the count on the shelf with the count in the system and keep the records straight.",
        "A handful of employers post most of this work. 282 employers appear across the 744 listings, but the ten busiest hold 55.2% of them, against 10.5% across the whole index. 72.2% of the listings were found on company career sites and ATS pages, 15.5% on Naukri and 8.7% on Shine. Only 2.3% do not name the employer. So for floor roles, the employer's own careers page is where most listings live.",
        "The terms chart reads like a floor job. Of the 695 listings with a full description, 71.9% say freshers, against 27.0% across the index. 60.4% mention night, rotational, US or UK shifts, 60.1% PF, ESI or health insurance, 54.7% incentives and 54.4% targets. 39.6% mention immediate joining, against 5.6% across the index. If you can start this week and work shifts, say so first."
      ],
      "chart": {
        "id": "rwjffi210Terms",
        "kind": "hbar",
        "label": "What the listings say about the job: share that mention each term (695 listings with a full description)",
        "labels": [
          "freshers",
          "night, rotational, US or UK shifts",
          "PF, ESI or health insurance",
          "incentives",
          "targets",
          "a certificate",
          "immediate joining",
          "work from office",
          "a walk-in"
        ],
        "values": [
          71.9,
          60.4,
          60.1,
          54.7,
          54.4,
          51.2,
          39.6,
          7.5,
          1.0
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
            "Picker / Packer",
            "443"
          ],
          [
            "Warehouse Executive",
            "35"
          ],
          [
            "Warehouse Associate",
            "20"
          ],
          [
            "Store Keeper",
            "19"
          ],
          [
            "Inventory Executive",
            "12"
          ],
          [
            "Warehouse Supervisor",
            "10"
          ],
          [
            "Warehouse Assistant",
            "5"
          ],
          [
            "Inventory Associate",
            "5"
          ],
          [
            "Picker Packer",
            "4"
          ],
          [
            "Picker",
            "4"
          ]
        ],
        "note": "Titles exactly as employers wrote them. 282 different employers posted these listings, and 2.3% of listings do not name the employer."
      },
      "callout": "**Concentrated:** the ten busiest employers post 55.2% of these listings."
    },
    {
      "title": "Where are warehouse jobs in India?",
      "sub": "Mumbai and Bengaluru, then a long thin tail.",
      "paras": [
        "Warehouse jobs in India are heavily concentrated in two cities in this set. Mumbai has 236 listings (31.7%) and Bengaluru 131 (17.6%). After them the numbers fall quickly: Chennai has 41 (5.5%), Delhi 28, Hyderabad 26, Noida and Gurugram 24 each, Ahmedabad 18, Ghaziabad 15 and Jaipur 12. A listing can name more than one city.",
        "Mumbai's share is nearly three times its 11.2% share of the whole index, and Bengaluru's 17.6% is well above its 11.7%. Part of that follows from the employer mix: when ten employers post more than half the listings, the cities where they run sites rise to the top. A different month of sources could look different, so do not read this as the map of all warehouse work in the country.",
        "You cannot do this job from home. Not one of the 744 listings is marked remote, and only 10 name no city. The city on the listing is often a whole metro area, while the site may be on its edge. Before you accept, ask for the exact site address, the shift timings and whether there is transport. Only 1 description mentions cab or transport."
      ],
      "chart": {
        "id": "rwjffi210Cities",
        "kind": "hbar",
        "label": "Where the listings are: top cities (Studojo Jobs Index, 16 Nov to 4 Dec 2026, n=744)",
        "labels": [
          "Mumbai",
          "Bengaluru",
          "Chennai",
          "Delhi",
          "Hyderabad",
          "Noida",
          "Gurugram",
          "Ahmedabad",
          "Ghaziabad",
          "Jaipur"
        ],
        "values": [
          236,
          131,
          41,
          28,
          26,
          24,
          24,
          18,
          15,
          12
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
            "Mumbai",
            "236",
            "31.7%"
          ],
          [
            "Bengaluru",
            "131",
            "17.6%"
          ],
          [
            "Chennai",
            "41",
            "5.5%"
          ],
          [
            "Delhi",
            "28",
            "3.8%"
          ],
          [
            "Hyderabad",
            "26",
            "3.5%"
          ],
          [
            "Noida",
            "24",
            "3.2%"
          ],
          [
            "Gurugram",
            "24",
            "3.2%"
          ],
          [
            "Ahmedabad",
            "18",
            "2.4%"
          ],
          [
            "Ghaziabad",
            "15",
            "2.0%"
          ],
          [
            "Jaipur",
            "12",
            "1.6%"
          ]
        ],
        "note": "A listing can name more than one city. 0 listings are marked remote and 10 name no city."
      }
    },
    {
      "title": "What do warehouse jobs pay a fresher?",
      "sub": "564 of 738 jobs state pay, and four in five top out at ₹2 to 3 lakh.",
      "paras": [
        "Warehouse listings are unusually open about pay. 564 of the 738 jobs (76.4%) state a figure in rupees, against 30.5% across the whole index. The other 23.6% give no figure. Among the 564, 456 (80.9%) have a top of range in the ₹2 to 3 lakh band. 54 (9.6%) are under ₹2 lakh, 44 (7.8%) reach ₹3 to 5 lakh and 10 go above ₹5 lakh.",
        "The middle of those stated tops is ₹2.4 lakh a year, with half of them between ₹2.2 lakh and ₹2.8 lakh, against a middle of ₹3.6 lakh across the index. The range is narrow, so the figures agree with each other. Still, it is the top of each stated range and it is before deductions such as PF. Your in-hand pay will be lower than the number on the listing.",
        "Ask what the figure includes. 54.7% of descriptions mention incentives and 54.4% targets, and on a warehouse floor a target is usually items picked or packed per shift. Ask for the fixed monthly amount, the shift allowance if any and how overtime is paid. Of the 6 internships, 1 states a stipend, ₹10,417 a month."
      ],
      "chart": {
        "id": "rwjffi210Pay",
        "kind": "bar",
        "label": "Stated salary, top of range, per year (564 jobs that state pay in rupees)",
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
          54,
          456,
          44,
          7,
          1,
          2,
          0
        ],
        "unit": "listings"
      }
    },
    {
      "title": "What do warehouse executive jobs and floor roles ask for?",
      "sub": "A 10th pass and a willingness to work shifts. Excel for the desk roles.",
      "paras": [
        "Warehouse roles ask for very little on paper. Of the 695 listings with a full description, 63.3% mention communication skills, and after that the skills chart drops away. Excel appears in 9.8%, English in 6.5%, Hindi in 2.0%, Tally in 1.9%, SAP in 1.7% and GST in 1.0%. The tools matter mainly for warehouse executive jobs, store keepers and inventory roles, where you keep the stock records.",
        "The education mentions are the lowest of any role we track closely. 59.1% of descriptions mention 10th pass, against 2.8% across the index, and 7.5% mention 12th pass. A diploma is mentioned in 55.4% and a certificate in 51.2%. Those are keyword matches, and a description that lists accepted qualifications will match several at once. A mention is not a requirement. ITI appears in 2.4% and any graduate in 1.4%.",
        "What employers want is availability. 60.4% of descriptions mention shifts and 39.6% immediate joining. 2.3% mention women candidates. Only 1.0% of descriptions include an email address and 1.0% mention a walk-in, so most of these roles expect you to apply on the employer's own page and wait for a call."
      ],
      "chart": {
        "id": "rwjffi210Skills",
        "kind": "hbar",
        "label": "Share of listings that mention each skill (695 listings with a full description)",
        "labels": [
          "communication skills",
          "Excel",
          "English",
          "Hindi",
          "Tally",
          "SAP",
          "GST"
        ],
        "values": [
          63.3,
          9.8,
          6.5,
          2.0,
          1.9,
          1.7,
          1.0
        ],
        "unit": "%"
      }
    },
    {
      "title": "How do you get a warehouse job as a fresher?",
      "sub": "Two routes: the careers page for floor roles, a direct email for desk roles.",
      "paras": [
        "For picker and packer roles, go where the listings are. 72.2% of them sit on company career sites, so apply there, keep your phone on and have your documents ready: ID, address proof, bank details and your 10th marksheet. Then add one step most people skip. Find the site in-charge or shift supervisor for the warehouse near you and send a short note saying you applied and can join at once.",
        "For warehouse executive, store keeper and inventory roles, write to the warehouse manager or the operations manager, and send proof. Build a simple stock sheet in Excel: items, opening stock, goods in, goods out and closing balance, with one formula that flags any item running low. It takes an evening and shows the exact work the job involves.",
        "The email is three lines: who you are and where you live, which shifts you can work and when you can join, and what the attached sheet shows. Follow up once. An average opening draws about 242 applications (The Interview Guys, April 2026, citing Business Insider data), so a direct note helps. Stu does the slow parts: it finds who is hiring with a verified work email, writes the note from your real work and sends it from your own inbox once you start a campaign."
      ]
    }
  ],
  "method": [
    "This report counts **744 listings** from the Studojo Jobs Index: active listings for India posted between 16 November and 4 December 2026, tagged entry-level or internship, as of our pull on 5 December 2026. A listing counts as warehouse when its job title matches that role (the most common titles here: \"Picker / Packer\", \"Warehouse Executive\", \"Warehouse Associate\").",
    "Pay: 564 of 738 entry-level listings (76.4%) state a salary in rupees and 1 of 6 internships (16.7%) state a stipend. We use the top of each stated range, per year for jobs and per month for internships, and leave out listings that state no pay or pay in another currency.",
    "Skills and terms are counted on the 695 listings (93.4%) whose description has at least 200 characters, by keyword match, so one listing can count for several skills (cloud and AI mentions that come from one large employer's standard company description are not counted). The listings come from job boards (Naukri, Shine, LinkedIn, Internshala) and company career pages; the same opening posted in two places can appear twice, and listings that closed before 5 December are not counted.",
    "The sources the index reads change from month to month, so compare shares between editions, not counts. Studojo builds this index for Stu, its AI career agent, to match people to jobs and find who is hiring. The report describes listings, not hires, and 19 days of data is not a trend."
  ],
  "faq": [
    {
      "q": "Are warehouse jobs open to freshers?",
      "a": "Yes. 71.9% of the 695 full descriptions say freshers, against 27.0% across the whole index. The Studojo Jobs Index has 744 warehouse listings posted between 16 November and 4 December 2026, and these are listings we track, not hires."
    },
    {
      "q": "What is the salary for warehouse jobs?",
      "a": "564 of 738 jobs state pay, and 456 of those have a top of range between ₹2 lakh and ₹3 lakh a year. That is the top of the stated range before deductions, so in-hand pay will be lower."
    },
    {
      "q": "What do warehouse executive jobs involve?",
      "a": "Going by the titles, they are the record-keeping side of a warehouse: tracking stock in and out and matching counts. Warehouse Executive has 35 listings, Store Keeper 19 and Inventory Executive 12, and Excel is mentioned in 9.8% of descriptions."
    },
    {
      "q": "Which cities have the most warehouse jobs in India?",
      "a": "In this set, Mumbai has 236 listings (31.7%) and Bengaluru 131 (17.6%). Chennai is third with 41. Ten employers post 55.2% of the listings, so the city mix partly reflects where they run sites."
    },
    {
      "q": "Can I get a warehouse job after 10th?",
      "a": "Many listings mention it. 59.1% of descriptions mention 10th pass, against 2.8% across the whole index, and 7.5% mention 12th pass. Check each listing for its own minimum."
    },
    {
      "q": "Do warehouse jobs have night shifts and PF?",
      "a": "Often, going by the descriptions. 60.4% mention night, rotational, US or UK shifts and 60.1% mention PF, ESI or health insurance. Ask for the shift roster and confirm PF in your offer letter."
    }
  ],
  "takeaway": {
    "sub": "Before you apply for a warehouse role.",
    "items": [
      [
        "Know the two tracks",
        "Picker / Packer is 59.5% of listings. Executive, store and inventory roles are the desk track."
      ],
      [
        "Apply on the employer's page",
        "72.2% of listings sit on company career sites."
      ],
      [
        "Expect ₹2 to 3 lakh at the top",
        "456 of the 564 jobs that state pay fall in that band."
      ],
      [
        "Be ready for shifts",
        "60.4% of descriptions mention them and 39.6% immediate joining."
      ],
      [
        "Ask for the site address",
        "No listing is remote, and the site may be far from the city centre."
      ]
    ]
  },
  "related": [
    {
      "slug": "mis-executive-jobs-for-freshers-india-2026",
      "kicker": "Role",
      "title": "MIS Executive Jobs for Freshers 2026"
    },
    {
      "slug": "project-coordinator-jobs-for-freshers-india-2026",
      "kicker": "Role",
      "title": "Project Coordinator Jobs for Freshers 2026"
    },
    {
      "slug": "studojo-jobs-index-december-2026",
      "kicker": "Index",
      "title": "Studojo Jobs Index, December 2026"
    }
  ],
  "dataset": {
    "name": "Studojo Jobs Index, 16 November to 4 December 2026: Warehouse Jobs for Freshers 2026",
    "description": "744 active entry-level and internship listings for India posted 16 November to 4 December 2026 (warehouse), with stated pay, locations, skills mentioned and posting days, from the Studojo Jobs Index.",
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
      <StuCta via="report-warehouse-jobs-for-freshers-india-2026" place="report-end" size="card" title={"Want to reach the warehouse manager directly?"} line={"Tell Stu the role, city and pay you want. Stu finds warehouse jobs that fit and who is hiring, with a verified work email, and writes a short personal email. Nothing goes out until you start a campaign."} />
    </DataReport>
  );
}
