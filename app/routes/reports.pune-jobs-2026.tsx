import { Link } from "react-router";
import { Header, Footer } from "~/components";
import { StuCta } from "~/components/site-b2c/StuCta";


export function meta() {
  return [
    { title: "Pune Jobs for Freshers 2026: Salary Data, Top Sectors and Hiring Trends | Studojo" },
    { name: "description", content: "Where Pune's entry-level jobs are. Product startups, AI, ops and fintech are growing fastest, and pay varies widely between role types. What freshers and students are actually walking into in Pune in 2026." },
    { name: "robots", content: "index, follow" },
    { name: "keywords", content: "pune jobs freshers 2026, entry level jobs pune, pune it jobs 2026, jobs in pune for freshers, hinjewadi jobs freshers, pune startup jobs" },
    { tagName: "link", rel: "canonical", href: "https://studojo.com/reports/pune-jobs-2026" },
    { property: "og:type", content: "article" },
    { property: "og:title", content: "Pune Jobs for Freshers 2026: Salary Data, Top Sectors and Hiring Trends" },
    { property: "og:description", content: "Where Pune's entry-level jobs are. Product startups, AI, ops and fintech are growing fastest, and pay varies widely between role types. What freshers and students are actually walking into in Pune in 2026." },
    { property: "og:url", content: "https://studojo.com/reports/pune-jobs-2026" },
    { property: "og:site_name", content: "Studojo" },
    { property: "og:image", content: "https://studojo.com/og-reports.png" },
    { property: "og:image:alt", content: "Studojo Career Market Report" },
    { property: "og:locale", content: "en_IN" },
    { property: "article:published_time", content: "2026-04-01T00:00:00+05:30" },
    { property: "article:modified_time", content: "2026-04-20T00:00:00+05:30" },
    { property: "article:author", content: "Studojo" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "Pune Jobs for Freshers 2026: Salary Data and Hiring Trends | Studojo" },
    { name: "twitter:description", content: "Pune's entry-level job market: sectors, pay, skill gaps, and what actually gets freshers hired in 2026." },
    { name: "twitter:image", content: "https://studojo.com/og-reports.png" },
    { name: "twitter:site", content: "" },
  ];
}

const FAQ = [
  { q: "Where are the fresher jobs in Pune in 2026?", a: "IT and software services still hold the largest share of entry-level openings in Pune. Product startups and SaaS companies are growing fastest, and manufacturing and auto tech is a smaller third cluster that is going digital." },
  { q: "What do freshers earn in Pune?", a: "Pay varies widely, and it depends far more on the type of company than on the job title. Funded product startups and mid-sized SaaS companies pay the most, large consulting firms pay well for strong academics and communication, and large IT services firms start lower with structured training. The best fintech and startup offers need a strong portfolio." },
  { q: "Which areas of Pune have the most jobs for freshers?", a: "Hinjewadi has the largest concentration of jobs, mostly at large IT services firms. Kharadi has the better quality-to-volume mix, with BFSI tech centres and product companies. Baner has fewer jobs but the highest ratio of product and AI roles, and suits portfolio-first applicants." },
  { q: "What skills are Pune freshers missing?", a: "SQL, cloud and system design block most freshers. Written English is the skill job descriptions ask for most, but many freshers cannot show it credibly, and SQL is asked for in most of them while few freshers can write a non-trivial query. A documented set of solved SQL problems and one deployed project close most of that gap." },
  { q: "Do I need a top college to get a good job in Pune?", a: "No. Funded startups in Pune hire widely from colleges outside the top tier, and a deployed project does more for your interview chances than your college name, so what you build matters more than where you studied." },
  { q: "Should I go for campus placement or apply off-campus in Pune?", a: "Do both. Campus placements are the more certain route but mostly at lower CTC in IT services, while internships at funded Pune startups often convert to full-time jobs at better pay. The report suggests treating campus as your floor and spending about 10 hours a week on off-campus applications to funded startups." },
];

export default function PuneJobsReport() {

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: `{"@context": "https://schema.org", "@type": "Article", "headline": "Pune Jobs for Freshers 2026: Salary Data, Top Sectors and Hiring Trends", "description": "Where Pune's entry-level jobs are. Product startups, AI, ops and fintech are growing fastest, and pay varies widely between role types. What freshers and students are actually walking into in Pune in 2026.", "url": "https://studojo.com/reports/pune-jobs-2026", "datePublished": "2026-04-01T00:00:00+05:30", "dateModified": "2026-04-20T00:00:00+05:30", "author": {"@type": "Organization", "name": "Studojo", "url": "https://studojo.com"}, "publisher": {"@type": "Organization", "name": "Studojo", "url": "https://studojo.com", "logo": {"@type": "ImageObject", "url": "https://studojo.com/logo.png"}}, "mainEntityOfPage": {"@type": "WebPage", "@id": "https://studojo.com/reports/pune-jobs-2026"}, "image": "https://studojo.com/og-reports.png"}` }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: `{"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Home", "item": "https://studojo.com"}, {"@type": "ListItem", "position": 2, "name": "Reports", "item": "https://studojo.com/reports"}, {"@type": "ListItem", "position": 3, "name": "Pune Jobs for Freshers 2026", "item": "https://studojo.com/reports/pune-jobs-2026"}]}` }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": FAQ.map((f) => ({ "@type": "Question", "name": f.q, "acceptedAnswer": { "@type": "Answer", "text": f.a } })),
      }) }} />

      <Header />
      <style dangerouslySetInnerHTML={{ __html: rptCSS }} />
      <main>

        {/* Hero */}
        <div className="rpt-hero rpt-hero-blue">
          <div className="rpt-hero-inner">
            <div className="rpt-badge rpt-badge-blue">Studojo Market Analysis · Q1 2026</div>
            <nav className="rpt-breadcrumb" aria-label="Breadcrumb">
              <Link to="/reports" className="rpt-breadcrumb-link rpt-breadcrumb-link-blue">Reports</Link>
              <span className="rpt-breadcrumb-sep">›</span>
              <span>Pune Jobs 2026</span>
            </nav>
            <h1 className="rpt-h1">Pune Job Market 2026:<br /><em className="rpt-em-blue">What Students and Freshers Actually Face</em></h1>
            <p className="rpt-hero-sub">
              Entry-level openings across IT, product, ops and manufacturing. A city quietly becoming India's best early-career bet for tech, ops, and product roles. And the reason most freshers from Pune colleges are still losing to candidates from other cities.
            </p>
            <div className="rpt-hero-stats">
              <div className="rpt-hero-stat"><div className="rpt-hval rpt-hval-blue">8 findings</div><div className="rpt-hlbl">Sectors, salaries, skill gaps, and hiring zones</div></div>
            </div>
          </div>
        </div>

        <div className="sv-stu-cta-wrap"><StuCta via="report-pune-jobs-2026" place="report-top" size="quiet" title="Looking for jobs in Pune? Tell Stu in one short call." /></div>

        <div className="rpt-content">

          {/* Finding 1 */}
          <div className="rpt-finding">
            <div className="rpt-finding-header">
              <span className="rpt-finding-num rpt-finding-num-blue">Finding 01</span>
              <h2 className="rpt-h2">IT services still hold the most entry-level openings in Pune, but product startups are growing fastest.</h2>
              <p className="rpt-lead">Pune is not one job market. It is three overlapping ones: a mature IT services corridor (Hinjewadi to Kharadi), a fast-growing product and SaaS cluster, and a manufacturing and automotive base that is quietly going digital. Entry-level candidates who understand which cluster they are targeting get hired faster.</p>
            </div>



            <p className="rpt-prose">Large IT services firms still hold the largest share of raw openings in Pune, but they are not growing. The growth is in product and SaaS companies: established Pune product firms and a long list of funded startups in the Hinjewadi and Baner belt. Manufacturing and automotive is the dark horse. A few large manufacturing employers are running digital transformation programs that hire freshers into IT, data, and ops roles. <strong>If you are in Pune and only applying to the big IT services firms, you are competing for the slowest-growing, lowest-paying segment of the market.</strong></p>

            <div className="rpt-callout rpt-cb">
              <div className="rpt-cl">Why Pune specifically</div>
              <p>Bengaluru, Hyderabad, and Chennai hire more freshers into tech than Pune does. But a Pune salary goes further once you adjust for the cost of living, and rent takes a smaller share of a fresher's pay here than in Bengaluru. For students from PICT, COEP, VIT Pune, Symbiosis, and MIT Pune, this is the most accessible high-quality job market in India without relocating.</p>
            </div>
            <p className="rpt-source">Source: LinkedIn Jobs India April 2026, Naukri.com, Glassdoor India, Studojo analysis</p>
          </div>

          {/* Finding 2 */}
          <div className="rpt-finding">
            <div className="rpt-finding-header">
              <span className="rpt-finding-num rpt-finding-num-blue">Finding 02</span>
              <h2 className="rpt-h2">Product startups and AI roles are growing fastest. IT services barely grew.</h2>
              <p className="rpt-lead">The distribution of growth across sectors in Pune is stark. Freshers who align their skills and applications with the fast-growing segments will face less competition and get higher offers.</p>
            </div>


            <p className="rpt-prose">AI and ML fresher roles grew faster than any other category in Pune. These are not research roles. They are implementation roles: fine-tuning models on company data, building RAG pipelines, writing evaluation scripts, integrating AI APIs into existing products. The skills required are learnable. The gap is that most engineering freshers in Pune have not built a single AI project. Product and SaaS startup hiring also grew fast, driven by established product companies and funded Series A startups hiring across engineering, ops, and growth. Operations and logistics tech grew too, led by delivery and logistics startups hiring operations analysts and product ops interns.</p>

            <div className="rpt-pill-row">
              {["AI / ML Integration Roles", "Product Engineering", "Growth & Product Ops", "Data Engineering", "Fintech Backend"].map(p => <span key={p} className="rpt-pill rpt-pb">{p}</span>)}
              {["IT Services (Support)", "QA / Testing (Manual)", "Traditional BPO"].map(p => <span key={p} className="rpt-pill rpt-po">{p}</span>)}
              {["Non-digital Manufacturing (entry)", "Legacy IT Services"].map(p => <span key={p} className="rpt-pill rpt-pr">{p}</span>)}
            </div>

            <div className="rpt-callout rpt-cb">
              <div className="rpt-cl">The AI role you can actually get as a fresher</div>
              <p>Most "AI Engineer" job titles ask for several years of experience. But "AI Implementation Analyst", "LLM Integration Intern", "Prompt Engineer (Entry)", and "AI QA Engineer" are real fresher-accessible titles appearing in Pune right now. The entry bar is one solid AI project: a RAG application, a fine-tuned classifier, or a working agent with tool calls. Build one. Document it publicly. It is worth more than a specialisation certificate.</p>
            </div>
            <p className="rpt-source">Source: LinkedIn Jobs India April 2026, Naukri.com Pune sector data, Wellfound India, Studojo analysis</p>
          </div>

          {/* Finding 3 */}
          <div className="rpt-finding">
            <div className="rpt-finding-header">
              <span className="rpt-finding-num rpt-finding-num-blue">Finding 03</span>
              <h2 className="rpt-h2">Pay varies widely. A product startup and an IT services firm are both called "software engineer."</h2>
              <p className="rpt-lead">Fresher pay in Pune varies widely between niche and generic roles. The best-paid roles, at funded startups and mid-sized product companies, start well above a typical IT services offer. The difference has nothing to do with the job title and everything to do with company type and the candidate's ability to demonstrate output.</p>
            </div>

            <blockquote className="rpt-pullquote">
              <p>"Two classmates. Same CGPA. One joined a large IT services firm. One joined a funded SaaS startup on a far bigger package. Same city. Same month."</p>
            </blockquote>



            <p className="rpt-prose">Large consulting firms pay well for freshers with strong academics and communication skills, but they need a different preparation path than tech roles. Large IT services firms start lower, with structured training. Funded startups start higher but have less structure: you are expected to contribute from week one. The deciding factor at startups is almost always a portfolio or a take-home project. <strong>At IT services firms, it is your CGPA and aptitude test score. Know which game you are playing before you prepare.</strong></p>

            <div className="rpt-callout rpt-co">
              <div className="rpt-cl">The CGPA trap</div>
              <p>Most IT services companies in Pune set a CGPA cutoff. Most funded startups do not have a CGPA cutoff at all: they screen on a project or assignment. If your CGPA is near or below those cutoffs, your fastest path to a good offer in Pune is not to study harder. It is to build something and apply to companies that screen differently.</p>
            </div>
            <p className="rpt-source">Source: Glassdoor India salary data 2026, AmbitionBox, LinkedIn Salary Insights, Studojo analysis</p>
          </div>

          <StuCta via="report-pune-jobs-2026" place="report-mid" size="quiet" title="Stu finds Pune roles that fit you, best fit first, each with the reason it fits." />

          {/* Finding 4 */}
          <div className="rpt-finding">
            <div className="rpt-finding-header">
              <span className="rpt-finding-num rpt-finding-num-blue">Finding 04</span>
              <h2 className="rpt-h2">Hinjewadi has the most jobs, but Kharadi and Baner are where the better roles are.</h2>
              <p className="rpt-lead">Pune's job market is geographically concentrated. But the quality distribution across zones is not equal. Knowing where specific company types cluster changes your commute time, your interview success rate, and your peer network.</p>
            </div>


            <div className="rpt-two-col">
              <div>
                <div className="rpt-col-head">Zone breakdown</div>
                <div className="rpt-card" style={{ padding: 20 }}>
                  {[
                    ["Hinjewadi IT Park", "Phases 1 to 3: large IT services firms and some product companies. Largest concentration. Primarily IT services."],
                    ["Kharadi / EON IT Park", "Global banks' tech centres, IT services and product companies. Mix of BFSI tech and product co. Better quality-to-volume ratio."],
                    ["Magarpatta / Hadapsar", "Payments, software and security firms, plus mid-size IT. Good for fintech and security roles."],
                    ["Baner / Banerghatta", "Startups and Series A-B companies. Less density but highest ratio of product and AI roles. Best for portfolio-first applicants."],
                    ["Viman Nagar / Nagar Road", "Logistics, e-commerce ops, travel tech. Operations centres for logistics and travel companies."],
                  ].map(([zone, desc]) => (
                    <div key={zone} style={{ marginBottom: 12, paddingBottom: 12, borderBottom: "1px solid #f5f5f5" }}>
                      <div style={{ fontSize: 12, fontWeight: 700, color: "#171717" }}>{zone}</div>
                      <div style={{ fontSize: 12, color: "#525252", marginTop: 2 }}>{desc}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <div className="rpt-col-head">Zone vs role type match</div>
                <div className="rpt-card" style={{ padding: 20 }}>
                  {[
                    ["IT services", "Hinjewadi Phase 1-2"],
                    ["Product engineering", "Baner, Kharadi"],
                    ["BFSI / Fintech tech", "Kharadi, Magarpatta"],
                    ["AI / ML implementation", "Baner, Hinjewadi Phase 3"],
                    ["Ops / logistics tech", "Viman Nagar, Wakad"],
                    ["Consulting", "Bund Garden, Camp"],
                    ["Manufacturing / auto", "Pimpri-Chinchwad, Talegaon"],
                  ].map(([role, zone]) => (
                    <div key={role} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: "1px solid #f5f5f5", fontSize: 12 }}>
                      <span style={{ color: "#171717", fontWeight: 500 }}>{role}</span>
                      <span style={{ color: "#3b82f6", fontWeight: 700 }}>{zone}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <p className="rpt-prose" style={{ marginTop: 20 }}>Commute is a real filter in Pune. Many freshers underestimate the time cost of Hinjewadi traffic. If you live in Kothrud, Karve Nagar, or Deccan, Hinjewadi at peak hour can take well over an hour each way. Factor this into your targeting. Baner and Kharadi are more accessible from central Pune. <strong>Hybrid and remote is still limited in Pune: most companies in the IT parks expect freshers in the office full time.</strong></p>
            <p className="rpt-source">Source: LinkedIn Jobs India, Naukri.com location data, Google Maps commute analysis, Studojo field research</p>
          </div>

          {/* Finding 5 */}
          <div className="rpt-finding">
            <div className="rpt-finding-header">
              <span className="rpt-finding-num rpt-finding-num-blue">Finding 05</span>
              <h2 className="rpt-h2">The skills gap is specific. SQL, cloud, and system design block most freshers.</h2>
              <p className="rpt-lead">We analysed entry-level job descriptions in Pune. Most freshers have what companies do not want. They are missing what companies actually screen for.</p>
            </div>


            <p className="rpt-prose">Communication (written English) is the skill JDs ask for most often, but many freshers cannot demonstrate it credibly in a screening call or written assignment. SQL is asked for in most JDs, but few freshers can write a non-trivial query. Cloud basics (AWS or Azure fundamentals) come up often too, and that gap closes in a few weeks with a free tier account and one small project. <strong>System design at an introductory level is asked for in many JDs, but few freshers can explain a basic architecture decision and its trade-offs.</strong> This is the single hardest gap to close quickly, but also the one that differentiates most in interviews.</p>

            <div className="rpt-two-col" style={{ marginTop: 24 }}>
              <div>
                <div className="rpt-col-head">What most Pune freshers show up with</div>
                <div className="rpt-card" style={{ padding: 20 }}>
                  {[
                    "Java / C++ from curriculum",
                    "DBMS theory (not practical SQL)",
                    "Final year project (rarely deployed)",
                    "LinkedIn profile (no portfolio link)",
                  ].map(skill => (
                    <div key={skill} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", borderBottom: "1px solid #f5f5f5" }}>
                      <span style={{ color: "#ef4444", fontWeight: 700, fontSize: 16 }}>-</span>
                      <span style={{ fontSize: 13, color: "#737373" }}>{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <div className="rpt-col-head">What gets you shortlisted in Pune</div>
                <div className="rpt-card" style={{ padding: 20 }}>
                  {[
                    "SQL: 10 solved problems on StrataScratch or LeetCode (documented)",
                    "1 deployed project (GitHub + live URL)",
                    "AWS/Azure free tier: at least 1 service set up and documented",
                    "Written: 1 technical blog post or project write-up",
                  ].map(skill => (
                    <div key={skill} style={{ display: "flex", alignItems: "flex-start", gap: 10, padding: "8px 0", borderBottom: "1px solid #f5f5f5" }}>
                      <span style={{ color: "#3b82f6", fontWeight: 700, fontSize: 16, marginTop: 1 }}>+</span>
                      <span style={{ fontSize: 13, color: "#171717", fontWeight: 500 }}>{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="rpt-callout rpt-cb">
              <div className="rpt-cl">The practical SQL gap</div>
              <p>Hiring managers in Pune report that many freshers who claim "SQL" on their resume cannot write a GROUP BY with a HAVING clause under interview conditions. The fix is not more theory. It is 20 solved problems on a public platform, linked from your resume. That alone removes the most common early-round screen-out for data, analytics, backend, and ops roles in Pune.</p>
            </div>
            <p className="rpt-source">Source: Studojo JD analysis (April 2026), hiring manager interviews Q1 2026, Naukri fresher skills data</p>
          </div>


          {/* Finding 6 */}
          <div className="rpt-finding">
            <div className="rpt-finding-header">
              <span className="rpt-finding-num rpt-finding-num-blue">Finding 06</span>
              <h2 className="rpt-h2">College matters less than most Pune students think. The gap is in what you build, not where you studied.</h2>
              <p className="rpt-lead">COEP, PICT, and VIT Pune have strong placement records. But the companies offering the highest packages are not restricting their search to these colleges. The single most predictive variable for a good offer in Pune in 2026 is a deployed project, not a college name.</p>
            </div>


            <p className="rpt-prose">Product startups in Pune (and most Kharadi-based BFSI tech companies) have stopped filtering by college and started filtering by output. The screening process is typically: resume screen (ATS for keywords + project check) + take-home assignment + technical interview. If you have no deployed project and no documented work, you do not pass the first screen regardless of your college. COEP and PICT still matter for IT services campus placements and for some MNC programs, but those companies pay less. The companies paying the most do not care where you studied.</p>

            <div className="rpt-callout rpt-cb">
              <div className="rpt-cl">The one thing that changes your odds in Pune</div>
              <p>One deployed project (an app with a live URL, a script that solves a real problem and is documented on GitHub, an AI tool with a working demo) changes your interview-to-offer rate more than any other single action. Most Pune freshers have a "project" that only runs locally and is not documented. That is not a project. Push it to GitHub. Deploy it for free on Render or Railway. Write 200 words in the README about what it does and what you learned. That is what gets you called.</p>
            </div>
            <p className="rpt-source">Source: Studojo placement data Q1 2026, LinkedIn recruiter interviews, Wellfound India hiring patterns</p>
          </div>

          {/* Finding 7 */}
          <div className="rpt-finding">
            <div className="rpt-finding-header">
              <span className="rpt-finding-num rpt-finding-num-blue">Finding 07</span>
              <h2 className="rpt-h2">Internships at funded Pune startups often turn into full-time jobs. Campus placements are more certain, but for lower packages.</h2>
              <p className="rpt-lead">Campus placements are predictable and lower-risk. Off-campus applications to funded startups are higher-effort but lead to significantly better packages. The two paths require completely different preparation.</p>
            </div>


            <p className="rpt-prose">The most effective strategy for a Pune student in 2026 is to run both tracks in parallel. Sit for campus placements (especially for IT services and consulting) as a floor: it guarantees a job. Simultaneously spend 10 hours a week on off-campus applications to funded startups via LinkedIn, Wellfound, and company career pages. The off-campus track takes longer but the upside is a much bigger package. Most students do not run both tracks because campus placement season feels all-consuming. It should not be. The prep for off-campus (portfolio, SQL practice, system design basics) is independent of aptitude tests and group discussions.</p>

            <div className="rpt-callout rpt-cb">
              <div className="rpt-cl">How internships work as a shortcut</div>
              <p>An intern at a funded Pune startup who delivers measurable output (a feature shipped, a data pipeline running, a growth experiment with a number attached) has a strong chance of a full-time offer, often at a higher package than a direct fresher hire from the same company would get. The intern-to-hire path is faster and better compensated. The constraint is getting the internship, which again comes back to the portfolio.</p>
            </div>
            <p className="rpt-source">Source: Studojo intern outcomes survey 2025, LinkedIn India career data, Internshala Pune conversion study</p>
          </div>

          {/* Finding 8 */}
          <div className="rpt-finding">
            <div className="rpt-finding-header">
              <span className="rpt-finding-num rpt-finding-num-blue">Finding 08</span>
              <h2 className="rpt-h2">At most Pune companies, an ATS screens your application before a human sees it. Most Pune freshers are writing resumes for humans.</h2>
              <p className="rpt-lead">At most mid-sized and large Pune companies, your resume hits an ATS before it hits a recruiter. Most freshers from Pune colleges are still submitting Word documents with tables, columns, and design elements that ATS systems cannot parse. They wonder why they never hear back.</p>
            </div>

            <p className="rpt-prose">ATS systems screen on keyword matching. A JD that says "REST API development" will filter out a resume that says "built web services", even if the candidate has the exact skill. The fix is not to game the ATS. It is to mirror the language of the JD in your resume, naturally, in the context of real experience. A Pune fresher applying to a product startup should not have a resume that looks like it was designed for an IT services campus drive. The template, language, and structure are different.</p>

            <div className="rpt-card">
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                {[
                  {
                    label: "What most Pune resumes say",
                    bad: true,
                    items: [
                      "Developed a project using Java and MySQL",
                      "Good communication and teamwork skills",
                      "Responsible for backend development",
                      "Knowledge of data structures and algorithms",
                    ],
                  },
                  {
                    label: "What the ATS and recruiter want to see",
                    bad: false,
                    items: [
                      "Built REST API with Java Spring Boot, MySQL (deployed on Render)",
                      "Technical write-up: [link], which demonstrates written English",
                      "Owned backend for [feature]: reduced response time by X%",
                      "LeetCode: 50+ problems solved (linked), so DSA is demonstrated, not claimed",
                    ],
                  },
                ].map(({ label, bad, items }) => (
                  <div key={label}>
                    <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", color: bad ? "#991b1b" : "#1e40af", marginBottom: 12 }}>{label}</div>
                    {items.map(item => (
                      <div key={item} style={{ display: "flex", alignItems: "flex-start", gap: 8, marginBottom: 8 }}>
                        <span style={{ color: bad ? "#ef4444" : "#3b82f6", fontWeight: 700, marginTop: 1 }}>{bad ? "x" : "+"}</span>
                        <span style={{ fontSize: 13, color: bad ? "#737373" : "#171717", lineHeight: 1.5 }}>{item}</span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <div className="rpt-callout rpt-cb">
              <div className="rpt-cl">The Pune-specific resume problem</div>
              <p>Campus placement cells at Pune colleges often give students a standard template that formats well for IT services recruiting: two columns, a header with a photo, all skills listed as "Proficient / Familiar / Beginner". This format fails ATS systems and looks wrong to product startup recruiters. Use a single-column, clean text resume for off-campus applications. Keep the college template for campus drives only.</p>
            </div>
            <p className="rpt-source">Source: Studojo resume analysis data 2025-2026, Jobscan ATS research, Pune recruiter interviews Q1 2026</p>
          </div>

          <div className="faq-section">
            <div className="sec-header">
              <div className="sec-num" style={{ background: "#171717" }}>?</div>
              <div>
                <div className="sec-title">Frequently Asked Questions</div>
                <div className="sec-sub">The questions students ask most about this, answered directly</div>
              </div>
            </div>
            {FAQ.map((f) => (
              <div className="faq-item" key={f.q}>
                <div className="faq-q">{f.q}</div>
                <div className="faq-a">{f.a}</div>
              </div>
            ))}
          </div>

          <div className="related">
            <h2>Related reports</h2>
            <div className="related-grid">
                <Link to="/reports/tier-2-cities-hiring-jobs-leaving-bangalore-mumbai-2026" className="related-card"><div className="rc-kicker">Cities</div><div className="rc-title">Tier 2 cities are hiring</div></Link>
                <Link to="/reports/first-job-india-2026" className="related-card"><div className="rc-kicker">First job</div><div className="rc-title">First job in India: what entry-level looks like</div></Link>
                <Link to="/reports/cs-india-2026" className="related-card"><div className="rc-kicker">Tech</div><div className="rc-title">CS in India: what freshers are getting into</div></Link>
            </div>
          </div>

          <StuCta via="report-pune-jobs-2026" place="report-end" size="card" title="Want a Pune job, not a pile of applications?" line="Tell Stu the role and pay you want in Pune in one short call. Stu finds jobs that fit you, finds who's hiring and writes the email to them." />

        </div>
      </main>
      <Footer />
    </>
  );
}

const rptCSS = `
  .rpt-hero { background:#171717; color:#fff; padding:56px 24px 48px; }
  .rpt-hero-blue { background:#052e16; }
  .rpt-hero-inner { max-width:800px; margin:0 auto; }
  .rpt-badge { display:inline-flex; align-items:center; border:2px solid; border-radius:999px; padding:4px 14px; font-size:11px; font-weight:700; letter-spacing:1px; text-transform:uppercase; color:#fff; margin-bottom:12px; }
  .rpt-badge-blue { background:#10b981; border-color:#34d399; }
  .rpt-breadcrumb { display:flex; align-items:center; gap:6px; font-size:13px; color:#737373; margin-bottom:14px; }
  .rpt-breadcrumb-link { text-decoration:none; }
  .rpt-breadcrumb-link-blue { color:#60a5fa; }
  .rpt-breadcrumb-link:hover { text-decoration:underline; }
  .rpt-breadcrumb-sep { color:#525252; }
  .rpt-h1 { font-family:'Clash Display',sans-serif; font-size:clamp(28px,4vw,44px); font-weight:700; line-height:1.15; color:#fff; margin-bottom:16px; }
  .rpt-em-blue { color:#60a5fa; font-style:normal; }
  .rpt-hero-sub { font-family:'Satoshi',sans-serif; font-size:16px; color:rgba(255,255,255,0.75); max-width:680px; line-height:1.6; margin-bottom:32px; }
  .rpt-hero-stats { display:flex; gap:32px; flex-wrap:wrap; }
  .rpt-hero-stat { display:flex; flex-direction:column; gap:4px; }
  .rpt-hval { font-family:'Clash Display',sans-serif; font-size:32px; font-weight:700; }
  .rpt-hval-blue { color:#60a5fa; }
  .rpt-hlbl { font-family:'Satoshi',sans-serif; font-size:11px; color:rgba(255,255,255,0.55); max-width:160px; line-height:1.4; }
  .rpt-cta-strip { border-top:2px solid #171717; border-bottom:2px solid #171717; padding:12px 24px; }
  .rpt-cta-strip-blue { background:#f0fdf4; }
  .rpt-cta-strip-inner { max-width:800px; margin:0 auto; display:flex; align-items:center; justify-content:space-between; gap:16px; flex-wrap:wrap; }
  .rpt-cta-strip-text { font-family:'Satoshi',sans-serif; font-size:13px; font-weight:600; color:#1e3a5f; }
  .rpt-cta-pill { font-family:'Satoshi',sans-serif; font-size:12px; font-weight:700; text-decoration:none; padding:6px 14px; border-radius:999px; border:2px solid #171717; }
  .rpt-cta-pill-blue { background:#3b82f6; color:#fff; }
  .rpt-cta-pill-blue:hover { background:#2563eb; }
  .rpt-content { max-width:800px; margin:0 auto; padding:0 24px 80px; }
  .rpt-finding { padding:48px 0; border-bottom:1px solid #e5e5e5; }
  .rpt-finding:last-of-type { border-bottom:none; }
  .rpt-finding-header { margin-bottom:28px; }
  .rpt-finding-num { display:inline-block; font-family:'Satoshi',sans-serif; font-size:11px; font-weight:700; letter-spacing:1.5px; text-transform:uppercase; padding:3px 10px; border-radius:4px; margin-bottom:10px; }
  .rpt-finding-num-blue { background:#dbeafe; color:#1e40af; }
  .rpt-h2 { font-family:'Clash Display',sans-serif; font-size:clamp(20px,2.5vw,26px); font-weight:700; color:#171717; line-height:1.25; margin-bottom:12px; }
  .rpt-lead { font-family:'Satoshi',sans-serif; font-size:15px; color:#404040; line-height:1.7; margin:0; }
  .rpt-prose { font-family:'Satoshi',sans-serif; font-size:14px; color:#404040; line-height:1.8; margin:20px 0; }
  .rpt-prose strong { color:#171717; }
  .rpt-source { font-family:'Satoshi',sans-serif; font-size:11px; color:#a3a3a3; margin-top:20px; font-style:italic; }
  .rpt-stat-row { display:grid; gap:16px; margin:28px 0; }
  .rpt-c3 { grid-template-columns:repeat(3,1fr); }
  .rpt-c4 { grid-template-columns:repeat(4,1fr); }
  @media(max-width:640px) { .rpt-c3,.rpt-c4 { grid-template-columns:1fr 1fr; } }
  .rpt-stat { background:#fafafa; border:1px solid #e5e5e5; border-radius:12px; padding:16px; }
  .rpt-val { font-family:'Clash Display',sans-serif; font-size:28px; font-weight:700; color:#171717; line-height:1; }
  .rpt-val.rpt-b { color:#2563eb; }
  .rpt-val.rpt-o { color:#d97706; }
  .rpt-lbl { font-family:'Satoshi',sans-serif; font-size:11px; color:#737373; margin-top:6px; line-height:1.5; }
  .rpt-delta { display:inline-block; font-family:'Satoshi',sans-serif; font-size:10px; font-weight:700; margin-top:6px; padding:2px 6px; border-radius:4px; }
  .rpt-du { background:#dcfce7; color:#166534; }
  .rpt-dn { background:#fee2e2; color:#991b1b; }
  .rpt-card { background:#fff; border:2px solid #171717; border-radius:12px; padding:16px; margin:20px 0; box-shadow:3px 3px 0 #171717; }
  .rpt-card-label { font-family:'Satoshi',sans-serif; font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:0.5px; color:#737373; margin-bottom:12px; }
  .rpt-chart-wrap { position:relative; }
  .rpt-callout { border-left:4px solid; border-radius:0 8px 8px 0; padding:14px 18px; margin:24px 0; }
  .rpt-cb { background:#f0fdf4; border-color:#3b82f6; }
  .rpt-co { background:#fffbeb; border-color:#f59e0b; }
  .rpt-cl { font-family:'Satoshi',sans-serif; font-size:12px; font-weight:700; text-transform:uppercase; letter-spacing:0.5px; color:#1e40af; margin-bottom:6px; }
  .rpt-co .rpt-cl { color:#92400e; }
  .rpt-callout p { font-family:'Satoshi',sans-serif; font-size:13px; line-height:1.7; color:#404040; margin:0; }
  .rpt-pullquote { border-left:4px solid #10b981; margin:28px 0; padding:12px 20px; }
  .rpt-pullquote p { font-family:'Clash Display',sans-serif; font-size:18px; color:#171717; font-style:italic; margin:0; line-height:1.5; }
  .rpt-two-col { display:grid; grid-template-columns:1fr 1fr; gap:20px; margin:20px 0; }
  @media(max-width:600px) { .rpt-two-col { grid-template-columns:1fr; } }
  .rpt-col-head { font-family:'Satoshi',sans-serif; font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:0.5px; color:#737373; margin-bottom:8px; }
  .rpt-pill-row { display:flex; flex-wrap:wrap; gap:8px; margin:16px 0; }
  .rpt-pill { font-family:'Satoshi',sans-serif; font-size:11px; font-weight:600; padding:4px 10px; border-radius:999px; border:1.5px solid; }
  .rpt-pb { background:#dbeafe; color:#1e40af; border-color:#6ee7b7; }
  .rpt-po { background:#fffbeb; color:#92400e; border-color:#fcd34d; }
  .rpt-pr { background:#fee2e2; color:#991b1b; border-color:#fca5a5; }
  .rpt-bar-list { display:flex; flex-direction:column; gap:8px; }
  .rpt-bar-row { display:grid; grid-template-columns:160px 1fr; gap:10px; align-items:center; }
  .rpt-bar-row.rpt-narrow { grid-template-columns:140px 1fr; }
  .rpt-bar-label { font-family:'Satoshi',sans-serif; font-size:12px; color:#171717; font-weight:600; }
  .rpt-bar-label small { display:block; font-size:10px; color:#737373; font-weight:400; }
  .rpt-bar-track { height:8px; background:#f5f5f5; border-radius:99px; overflow:hidden; }
  .rpt-bar-fill { height:100%; border-radius:99px; transition:width 0.6s ease; }
  .rpt-mini-total { border-radius:8px; padding:12px; margin-top:12px; text-align:center; }
  .rpt-mini-total-label { font-family:'Satoshi',sans-serif; font-size:10px; font-weight:700; text-transform:uppercase; letter-spacing:0.5px; }
  .rpt-mini-total-sub { font-family:'Satoshi',sans-serif; font-size:10px; color:#737373; margin-top:2px; }
  .rpt-inline-cta { border:2px solid #171717; border-radius:16px; padding:24px; margin:40px 0; }
  .rpt-inline-cta-blue { background:#f0fdf4; }
  .rpt-inline-cta-inner { display:flex; align-items:center; justify-content:space-between; gap:20px; flex-wrap:wrap; }
  .rpt-inline-cta-title { font-family:'Clash Display',sans-serif; font-size:18px; font-weight:700; color:#171717; }
  .rpt-inline-cta-sub { font-family:'Satoshi',sans-serif; font-size:13px; color:#525252; margin-top:4px; }
  .rpt-btn-primary { font-family:'Satoshi',sans-serif; font-size:13px; font-weight:700; text-decoration:none; padding:10px 20px; border-radius:10px; border:2px solid #171717; white-space:nowrap; }
  .rpt-btn-blue { background:#3b82f6; color:#fff; box-shadow:3px 3px 0 #171717; }
  .rpt-btn-blue:hover { background:#2563eb; }
  .rpt-final-cta { border:2px solid #171717; border-radius:20px; padding:48px 40px; margin:48px 0 0; text-align:center; }
  .rpt-final-cta-blue { background:#0f172a; }
  .rpt-final-cta-title { font-family:'Clash Display',sans-serif; font-size:clamp(24px,3vw,32px); font-weight:700; color:#fff; margin-bottom:12px; }
  .rpt-final-cta-sub { font-family:'Satoshi',sans-serif; font-size:14px; color:rgba(255,255,255,0.7); max-width:520px; margin:0 auto 28px; line-height:1.7; }
  .rpt-final-cta-btns { display:flex; flex-wrap:wrap; gap:12px; justify-content:center; }
  .rpt-btn-white { font-family:'Satoshi',sans-serif; font-size:13px; font-weight:700; text-decoration:none; padding:10px 24px; border-radius:10px; border:2px solid #fff; background:#fff; color:#171717; }
  .rpt-btn-white:hover { background:#f5f5f5; }
  .rpt-btn-outline { font-family:'Satoshi',sans-serif; font-size:13px; font-weight:700; text-decoration:none; padding:10px 24px; border-radius:10px; border:2px solid rgba(255,255,255,0.4); background:rgba(255,255,255,0.1); color:#fff; }
  .rpt-btn-outline:hover { background:rgba(255,255,255,0.2); }

  .faq-section { background: #fff; border: 2px solid #171717; border-radius: 20px; box-shadow: 4px 4px 0 #171717; padding: 40px 48px; }
  .faq-item { border-bottom: 1px solid #f0f0f0; padding: 18px 0; }
  .faq-item:first-of-type { padding-top: 0; }
  .faq-item:last-child { border-bottom: none; padding-bottom: 0; }
  .faq-q { font-size: 16px; font-weight: 700; color: #171717; line-height: 1.4; margin-bottom: 8px; }
  .faq-a { font-size: 14px; color: #404040; line-height: 1.7; }
  .faq-a strong { color: #6d28d9; }
  .related { background: #fff; border: 2px solid #171717; border-radius: 20px; box-shadow: 4px 4px 0 #171717; padding: 32px 40px; margin-top: 4px; }
  .related h2 { font-size: 13px; font-weight: 700; color: #737373; text-transform: uppercase; letter-spacing: 1.5px; margin-bottom: 16px; }
  .related-grid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 12px; }
  @media (max-width: 640px) { .related-grid { grid-template-columns: 1fr; } .faq-section { padding: 28px 20px; } .related { padding: 24px 20px; } }
  .related-card { display: block; border: 1.5px solid #e5e5e5; border-radius: 12px; padding: 16px 18px; text-decoration: none; transition: border-color .15s; }
  .related-card:hover { border-color: #8B5CF6; }
  .related-card .rc-kicker { font-size: 10px; font-weight: 700; color: #8B5CF6; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 6px; }
  .related-card .rc-title { font-size: 14px; font-weight: 600; color: #171717; line-height: 1.4; }
  .faq-section .sec-header { display: flex; align-items: center; gap: 14px; margin-bottom: 24px; }
  .faq-section .sec-num { width: 36px; height: 36px; border-radius: 10px; color: #fff; font-weight: 700; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
  .faq-section .sec-title { font-size: 20px; font-weight: 700; color: #171717; }
  .faq-section .sec-sub { font-size: 13px; color: #737373; }
`;
