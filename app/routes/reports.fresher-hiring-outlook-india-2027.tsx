import { useEffect } from "react";
import { Link } from "react-router";
import { Header, Footer } from "~/components";
import { StuCta } from "~/components/site-b2c/StuCta";

const BASE_URL = "https://studojo.com";

export function meta() {
  return [
    { title: "Fresher Jobs 2027 in India: The Hiring Outlook | Studojo" },
    { name: "description", content: "Fresher jobs 2027 in India: fresher hiring rose 15% in October 2026 (Naukri), 71% of employers plan to hire in early 2027, and youth unemployment is 14.7%." },
    { name: "robots", content: "index, follow" },
    { name: "keywords", content: "fresher jobs 2027, jobs for 2027 batch, fresher jobs 2027 batch, job market 2027, off campus jobs for 2027 batch, jobs for freshers 2027 batch, high demand jobs in 2027, will job market improve in 2027, job market in india 2027, fresher hiring 2027 batch, job outlook 2027" },
    { tagName: "link", rel: "canonical", href: `${BASE_URL}/reports/fresher-hiring-outlook-india-2027` },
    { property: "og:type", content: "article" },
    { property: "og:title", content: "Fresher Hiring in India: The Outlook for 2027" },
    { property: "og:description", content: "What the latest data says about fresher jobs going into 2027: Naukri's hiring index, the government's labour survey and an employer survey for January to March 2027, and the move that does not wait for the drive calendar." },
    { property: "og:url", content: `${BASE_URL}/reports/fresher-hiring-outlook-india-2027` },
    { property: "og:site_name", content: "Studojo" },
    { property: "og:image", content: `${BASE_URL}/og-reports.png` },
    { property: "og:locale", content: "en_IN" },
    { property: "article:published_time", content: "2026-12-15T00:00:00Z" },
    { property: "article:author", content: "Studojo" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "Fresher Jobs 2027 in India: The Hiring Outlook | Studojo" },
    { name: "twitter:description", content: "Fresher hiring rose 15% in October 2026, employers plan to hire in early 2027, and youth unemployment is still 14.7%. What it means for the 2027 batch." },
    { name: "twitter:image", content: `${BASE_URL}/og-reports.png` },
    { name: "twitter:site", content: "" },
  ];
}

declare global {
  interface Window { Chart: any; }
}

function initCharts() {
  const Chart = window.Chart;
  if (!Chart) return;
  Chart.defaults.font.family = "Satoshi, sans-serif";
  Chart.defaults.color = "#171717";

  const VIOLET = "#8B5CF6";
  const VIOLET2 = "#a78bfa";
  const GREEN = "#10b981";
  const GREY = "#d4d4d4";
  const MUTED = "#737373";
  const INK = "#171717";
  const gridOpts = { color: "#f0f0ee", lineWidth: 1 };

  // Chart 1: fresher (0 to 3 years) hiring, year-on-year change by month (source data: Naukri JobSpeak monthly releases,
  // December 2025 to October 2026; the July 2026 release was not read, so July is left out)
  const FRESHER_MONTHS = ["Dec '25", "Jan '26", "Feb '26", "Mar '26", "Apr '26", "May '26", "Jun '26", "Aug '26", "Sep '26", "Oct '26"];
  const FRESHER_GROWTH = [18, 8, 17, 16, 16, 7, 8, 15, 1, 15];
  const fresherEl = document.getElementById("fh27FresherChart") as HTMLCanvasElement | null;
  if (fresherEl && !fresherEl.dataset.rendered) {
    fresherEl.dataset.rendered = "1";
    new Chart(fresherEl, {
      type: "bar",
      data: {
        labels: FRESHER_MONTHS,
        datasets: [{
          label: "Fresher hiring, change on the same month a year earlier (%)",
          data: FRESHER_GROWTH,
          backgroundColor: FRESHER_GROWTH.map((v, i) => (i === FRESHER_GROWTH.length - 1 ? VIOLET : v < 5 ? GREY : VIOLET2)),
          borderRadius: 6,
          borderSkipped: false,
          borderWidth: 0,
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: { callbacks: { label: (ctx: any) => ` +${ctx.raw}% year on year (Naukri JobSpeak)` } },
        },
        scales: {
          x: { grid: { display: false }, ticks: { font: { size: 11 }, color: INK } },
          y: { min: 0, max: 20, grid: gridOpts, border: { dash: [4, 4] }, ticks: { stepSize: 5, font: { size: 11 }, color: MUTED, callback: (v: any) => `+${v}%` } },
        },
      },
    });
  }

  // Chart 2: unemployment rate, ages 15 to 29, June to October 2026 (source data: PLFS Monthly Bulletin October 2026,
  // MoSPI, Statement 3, Current Weekly Status, persons)
  const youthEl = document.getElementById("fh27YouthChart") as HTMLCanvasElement | null;
  if (youthEl && !youthEl.dataset.rendered) {
    youthEl.dataset.rendered = "1";
    new Chart(youthEl, {
      type: "line",
      data: {
        labels: ["Jun '26", "Jul '26", "Aug '26", "Sep '26", "Oct '26"],
        datasets: [
          {
            label: "Urban, ages 15 to 29",
            data: [18.2, 18.6, 18.7, 19.0, 18.3],
            borderColor: VIOLET,
            backgroundColor: VIOLET,
            tension: 0.3,
            pointRadius: 4,
          },
          {
            label: "All India (rural + urban), ages 15 to 29",
            data: [16.2, 15.6, 15.1, 15.2, 14.7],
            borderColor: GREEN,
            backgroundColor: GREEN,
            tension: 0.3,
            pointRadius: 4,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: "bottom", labels: { font: { size: 11 }, color: INK, boxWidth: 12 } },
          tooltip: { callbacks: { label: (ctx: any) => ` ${ctx.dataset.label}: ${ctx.raw}%` } },
        },
        scales: {
          x: { grid: { display: false }, ticks: { font: { size: 11 }, color: INK } },
          y: { min: 10, max: 22, grid: gridOpts, border: { dash: [4, 4] }, ticks: { stepSize: 2, font: { size: 11 }, color: MUTED, callback: (v: any) => `${v}%` } },
        },
      },
    });
  }

  // Chart 3: Net Employment Outlook for January to March 2027, India and its four regions (source data: ManpowerGroup
  // Employment Outlook Survey Q1 2027, India press release, 8 December 2026; a vendor survey of employers)
  const regionEl = document.getElementById("fh27RegionChart") as HTMLCanvasElement | null;
  if (regionEl && !regionEl.dataset.rendered) {
    regionEl.dataset.rendered = "1";
    new Chart(regionEl, {
      type: "bar",
      data: {
        labels: ["India overall", "North", "West", "East", "South"],
        datasets: [{
          label: "Net Employment Outlook, Q1 2027 (%)",
          data: [62, 66, 63, 60, 58],
          backgroundColor: [VIOLET, VIOLET2, VIOLET2, VIOLET2, VIOLET2],
          borderRadius: 6,
          borderSkipped: false,
          borderWidth: 0,
        }],
      },
      options: {
        indexAxis: "y",
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: { callbacks: { label: (ctx: any) => ` Net Employment Outlook +${ctx.raw}% (ManpowerGroup, vendor survey)` } },
        },
        scales: {
          x: { min: 0, max: 80, grid: gridOpts, border: { dash: [4, 4] }, ticks: { stepSize: 20, font: { size: 11 }, color: MUTED, callback: (v: any) => `+${v}%` } },
          y: { grid: { display: false }, ticks: { font: { size: 12 }, color: INK } },
        },
      },
    });
  }
}

const reportCSS = `
  .rpt-hero { background: #171717; padding: 64px 0 52px; border-bottom: 3px solid #171717; position: relative; overflow: hidden; }
  .rpt-hero::before { content: ''; position: absolute; left: 0; top: 0; bottom: 0; width: 10px; background: #8B5CF6; }
  .rpt-hero-inner { max-width: 860px; margin: 0 auto; padding: 0 24px; }
  .rpt-badge { display: inline-block; background: #8B5CF6; color: #fff; font-size: 11px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; padding: 5px 14px; border-radius: 999px; margin-bottom: 24px; }
  .rpt-breadcrumb { display: flex; align-items: center; gap: 8px; margin-bottom: 20px; font-size: 13px; }
  .rpt-breadcrumb-link { color: #8B5CF6; text-decoration: none; font-weight: 600; }
  .rpt-breadcrumb-sep { color: #525252; }
  .rpt-breadcrumb span:last-child { color: #737373; }
  .rpt-hero h1 { font-size: 48px; font-weight: 700; color: #f8f6f1; line-height: 1.05; letter-spacing: -1.5px; margin-bottom: 18px; }
  .rpt-hero h1 em { color: #8B5CF6; font-style: normal; }
  .rpt-hero-sub { font-size: 17px; color: #737373; font-weight: 500; line-height: 1.65; max-width: 600px; margin-bottom: 36px; }
  .rpt-meta { display: flex; gap: 32px; flex-wrap: wrap; }
  .rpt-meta-item { display: flex; flex-direction: column; gap: 3px; }
  .rpt-meta-label { font-size: 10px; font-weight: 700; color: #525252; text-transform: uppercase; letter-spacing: 1.5px; }
  .rpt-meta-value { font-size: 14px; font-weight: 600; color: #a3a3a3; }

  .rpt-body { max-width: 860px; margin: 0 auto; padding: 40px 24px 80px; display: flex; flex-direction: column; gap: 20px; }

  .keyfindings { background: #faf5fe; border: 2px solid #171717; border-radius: 20px; box-shadow: 4px 4px 0 #8B5CF6; padding: 32px 40px; }
  @media (max-width: 640px) { .keyfindings { padding: 24px 20px; } }
  .keyfindings h2 { font-size: 13px; font-weight: 700; color: #6d28d9; text-transform: uppercase; letter-spacing: 1.5px; margin-bottom: 18px; }
  .kf-list { display: flex; flex-direction: column; gap: 12px; }
  .kf-item { display: flex; align-items: flex-start; gap: 12px; font-size: 15px; color: #3b0764; line-height: 1.6; font-weight: 500; }
  .kf-check { width: 20px; height: 20px; border-radius: 6px; background: #8B5CF6; color: #fff; font-size: 12px; font-weight: 700; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; margin-top: 2px; }
  .kf-item strong { color: #6d28d9; }

  .stat-bar { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
  @media (max-width: 640px) { .stat-bar { grid-template-columns: 1fr; } .rpt-hero h1 { font-size: 32px; } }
  .stat-card { background: #fff; border: 2px solid #171717; border-radius: 16px; box-shadow: 4px 4px 0 #171717; padding: 24px 26px; }
  .stat-card .sc-num { font-size: 42px; font-weight: 700; color: #8B5CF6; letter-spacing: -2px; line-height: 1; margin-bottom: 6px; }
  .stat-card .sc-label { font-size: 13px; font-weight: 600; color: #171717; line-height: 1.4; margin-bottom: 6px; }
  .stat-card .sc-source { font-size: 10px; font-weight: 500; color: #a3a3a3; letter-spacing: 0.5px; }

  .rpt-section { background: #fff; border: 2px solid #171717; border-radius: 20px; box-shadow: 4px 4px 0 #171717; padding: 40px 48px; }
  @media (max-width: 640px) { .rpt-section { padding: 28px 20px; } }
  .sec-header { display: flex; align-items: flex-start; gap: 14px; margin-bottom: 22px; }
  .sec-num { display: inline-flex; align-items: center; justify-content: center; width: 32px; height: 32px; background: #8B5CF6; color: #fff; font-size: 13px; font-weight: 700; border-radius: 50%; border: 2px solid #171717; flex-shrink: 0; }
  .sec-title { font-size: 24px; font-weight: 700; color: #171717; letter-spacing: -0.5px; line-height: 1.2; margin-bottom: 4px; }
  .sec-sub { font-size: 13px; color: #737373; font-weight: 500; }
  .rpt-section p { font-size: 15px; color: #404040; line-height: 1.75; margin-bottom: 14px; }
  .rpt-section p:last-child { margin-bottom: 0; }

  .highlight { background: #faf5fe; border: 1.5px solid #c4b5fd; border-radius: 12px; padding: 18px 22px; margin: 18px 0; font-size: 14px; font-weight: 600; color: #5b21b6; line-height: 1.6; }
  .highlight strong { color: #6d28d9; }
  .callout { background: #171717; border-radius: 12px; padding: 20px 24px; margin: 20px 0; font-size: 14px; color: #d4d4d4; line-height: 1.65; font-weight: 500; }
  .callout strong { color: #8B5CF6; }
  .pull-quote { border-left: 4px solid #8B5CF6; padding: 16px 24px; margin: 22px 0; background: #faf5fe; border-radius: 0 12px 12px 0; }
  .pull-quote p { font-size: 16px !important; font-weight: 600 !important; color: #3b0764 !important; font-style: italic; margin: 0 !important; }
  .pq-source { font-size: 12px; color: #8B5CF6; font-weight: 600; margin-top: 8px; display: block; }

  .blist { display: flex; flex-direction: column; gap: 10px; margin: 16px 0; }
  .blist-item { display: flex; align-items: flex-start; gap: 12px; font-size: 14px; color: #404040; line-height: 1.6; }
  .blist-dot { width: 7px; height: 7px; border-radius: 50%; background: #8B5CF6; flex-shrink: 0; margin-top: 7px; }

  .chart-wrap { margin: 24px 0; }
  .chart-label { font-size: 12px; font-weight: 700; color: #737373; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 12px; }

  .divider { height: 2px; background: #f0f0f0; margin: 24px 0; border-radius: 2px; }

  .data-table { width: 100%; border-collapse: collapse; margin: 20px 0; font-size: 13px; border-radius: 12px; overflow: hidden; border: 1.5px solid #e5e5e5; }
  .data-table th { background: #171717; color: #f8f6f1; font-weight: 700; padding: 11px 16px; text-align: left; letter-spacing: 0.5px; }
  .data-table td { padding: 12px 16px; border-bottom: 1px solid #f0f0f0; color: #404040; vertical-align: top; line-height: 1.55; }
  .data-table tr:last-child td { border-bottom: none; }
  .data-table tr:nth-child(even) td { background: #fafafa; }
  .tag-pill { display: inline-block; padding: 2px 10px; border-radius: 999px; font-size: 11px; font-weight: 700; white-space: nowrap; }
  .pill-amber { background: #fef3c6; color: #92400e; }
  .pill-green { background: #d0fae4; color: #065f46; }
  .pill-grey { background: #f0f0f0; color: #525252; }

  .faq-section { background: #fff; border: 2px solid #171717; border-radius: 20px; box-shadow: 4px 4px 0 #171717; padding: 40px 48px; }
  @media (max-width: 640px) { .faq-section { padding: 28px 20px; } }
  .faq-item { border-bottom: 1px solid #f0f0f0; padding: 18px 0; }
  .faq-item:first-of-type { padding-top: 0; }
  .faq-item:last-child { border-bottom: none; padding-bottom: 0; }
  .faq-q { font-size: 16px; font-weight: 700; color: #171717; line-height: 1.4; margin-bottom: 8px; }
  .faq-a { font-size: 14px; color: #404040; line-height: 1.7; }
  .faq-a strong { color: #6d28d9; }

  .related { background: #fff; border: 2px solid #171717; border-radius: 20px; box-shadow: 4px 4px 0 #171717; padding: 32px 40px; }
  @media (max-width: 640px) { .related { padding: 24px 20px; } }
  .related h2 { font-size: 13px; font-weight: 700; color: #737373; text-transform: uppercase; letter-spacing: 1.5px; margin-bottom: 16px; }
  .related-grid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 12px; }
  @media (max-width: 640px) { .related-grid { grid-template-columns: 1fr; } }
  .related-card { display: block; border: 1.5px solid #e5e5e5; border-radius: 12px; padding: 16px 18px; text-decoration: none; transition: border-color .15s; }
  .related-card:hover { border-color: #8B5CF6; }
  .related-card .rc-kicker { font-size: 10px; font-weight: 700; color: #8B5CF6; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 6px; }
  .related-card .rc-title { font-size: 14px; font-weight: 600; color: #171717; line-height: 1.4; }

  .takeaway-section { background: #faf5fe; border: 2px solid #c4b5fd; border-radius: 20px; box-shadow: 4px 4px 0 #c4b5fd; padding: 40px 48px; }
  @media (max-width: 640px) { .takeaway-section { padding: 28px 20px; } }

  .rpt-cta { background: #8B5CF6; border: 2px solid #171717; border-radius: 20px; padding: 40px 48px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 20px; box-shadow: 4px 4px 0 #171717; }
  .rpt-cta-left h3 { font-size: 22px; font-weight: 700; color: #fff; margin-bottom: 6px; }
  .rpt-cta-left p { font-size: 14px; color: rgba(255,255,255,0.75); font-weight: 500; max-width: 420px; }
  .rpt-cta-btn { display: inline-flex; align-items: center; gap: 8px; background: #fff; color: #8B5CF6; font-size: 14px; font-weight: 700; padding: 12px 26px; border-radius: 12px; border: 2px solid #171717; box-shadow: 3px 3px 0 #171717; text-decoration: none; white-space: nowrap; }
`;

const FAQ = [
  {
    q: "Will the job market improve in 2027?",
    a: "Nobody can promise that, and no source has published a 2027 number for freshers yet. The latest direction is up: Naukri's JobSpeak release for October 2026 shows white-collar hiring up 14% and fresher hiring up 15% on a year earlier, and in ManpowerGroup's vendor survey for January to March 2027, 71% of employers in India plan to add staff. Youth unemployment is still high, at 14.7% for ages 15 to 29 in October 2026 (PLFS, MoSPI), so read the signals as a direction, not a promise.",
  },
  {
    q: "Is 2027 a good year for freshers in India?",
    a: "The data going into 2027 is better than it was a year earlier. Fresher (0 to 3 years) hiring on Naukri grew year on year in every month of 2026 we read, from 1% in September to 17% in February, and employers in the ManpowerGroup survey report a stronger outlook for early 2027 than a year earlier (+62%, up 10 points). The competition is still heavy, so the freshers who do best are the ones who reach the person hiring instead of waiting in portal queues.",
  },
  {
    q: "Which jobs will be in high demand in 2027?",
    a: "No one can name 2027's jobs with certainty, but the latest data shows where hiring is growing now. Naukri's October 2026 release puts auto (+36%), BPO/ITES (+17%) and banking and financial services (+16%) ahead among sectors, with production and manufacturing roles up 39%, AI/ML roles up 32% and GCC hiring up 18%. In ManpowerGroup's Q1 2027 survey, finance and insurance and utilities lead at a Net Employment Outlook of 70%, with manufacturing at 67%.",
  },
  {
    q: "When do off campus jobs for the 2027 batch open?",
    a: "Off campus jobs for the 2027 batch are open now, and they stay open all year: companies hire off campus whenever a team needs someone, not on a drive calendar. Campus placements usually run first in the final year, January is a restart after the holidays, and many fresh graduates join in the middle of the year. Do not wait for a drive date; apply where there is a listing and write to the person who runs the team.",
  },
  {
    q: "How many companies are hiring freshers in 2027?",
    a: "There is no official count of companies hiring freshers in 2027, and we will not invent one. The closest signal is ManpowerGroup's vendor survey of more than 3,000 employers in India: 71% plan to increase staffing between January and March 2027 and 9% expect cuts, though it covers all hiring, not only freshers. For live listing counts by role and city, see the Studojo Jobs Index for December 2026.",
  },
  {
    q: "Is the IT job market good for freshers in 2027?",
    a: "It is mixed. In Naukri's October 2026 release, IT and software services grew only 5% and hiring for software engineering and QA as a function grew 1%, while AI/ML roles grew 32% and Global Capability Centres grew 18%. For an IT fresher, that points to specialist skills, GCCs and non-IT companies that hire tech people, and to writing directly to the team lead instead of waiting for a mass drive.",
  },
];

export default function FresherHiringOutlookIndia2027Report() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.Chart) { initCharts(); return; }
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js";
    script.onload = () => initCharts();
    document.head.appendChild(script);
  }, []);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": "Fresher Hiring in India, the Outlook for 2027",
        "description": "What the latest data says about fresher jobs going into 2027 in India: Naukri JobSpeak, the PLFS monthly bulletin and the ManpowerGroup Employment Outlook Survey for Q1 2027, and why writing to the person hiring beats waiting for the drive calendar.",
        "url": `${BASE_URL}/reports/fresher-hiring-outlook-india-2027`,
        "datePublished": "2026-12-15T00:00:00Z",
        "dateModified": "2026-12-15T00:00:00Z",
        "author": { "@type": "Organization", "name": "Studojo", "url": BASE_URL },
        "publisher": { "@type": "Organization", "name": "Studojo", "url": BASE_URL, "logo": { "@type": "ImageObject", "url": `${BASE_URL}/logo.png` } },
        "mainEntityOfPage": { "@type": "WebPage", "@id": `${BASE_URL}/reports/fresher-hiring-outlook-india-2027` },
        "image": `${BASE_URL}/og-reports.png`,
      }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": BASE_URL },
          { "@type": "ListItem", "position": 2, "name": "Reports", "item": `${BASE_URL}/reports` },
          { "@type": "ListItem", "position": 3, "name": "Fresher Hiring Outlook 2027", "item": `${BASE_URL}/reports/fresher-hiring-outlook-india-2027` },
        ],
      }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": FAQ.map((f) => ({
          "@type": "Question",
          "name": f.q,
          "acceptedAnswer": { "@type": "Answer", "text": f.a },
        })),
      }) }} />

      <Header />
      <style dangerouslySetInnerHTML={{ __html: reportCSS }} />
      <main>
        {/* Hero */}
        <div className="rpt-hero">
          <div className="rpt-hero-inner">
            <div className="rpt-badge">Studojo Research · December 2026</div>
            <nav className="rpt-breadcrumb" aria-label="Breadcrumb">
              <Link to="/reports" className="rpt-breadcrumb-link">Reports</Link>
              <span className="rpt-breadcrumb-sep">›</span>
              <span>Fresher Hiring Outlook 2027</span>
            </nav>
            <h1>Fresher hiring in India, <em>the outlook for 2027</em></h1>
            <p className="rpt-hero-sub">
              If you are looking for fresher jobs 2027 in India, here is what the latest data says going into the new
              year: Naukri's hiring index, the government's labour survey and an employer survey for January to March
              2027. No one has published a 2027 number for freshers yet, so we show the latest actuals, and the move
              that does not wait for the drive calendar.
            </p>
            <div className="rpt-meta">
              <div className="rpt-meta-item">
                <span className="rpt-meta-label">Scope</span>
                <span className="rpt-meta-value">India · 2027 batch and freshers (0 to 3 years)</span>
              </div>
              <div className="rpt-meta-item">
                <span className="rpt-meta-label">Data</span>
                <span className="rpt-meta-value">Naukri JobSpeak, PLFS (MoSPI), ManpowerGroup survey</span>
              </div>
              <div className="rpt-meta-item">
                <span className="rpt-meta-label">Updated</span>
                <span className="rpt-meta-value">15 December 2026</span>
              </div>
              <div className="rpt-meta-item">
                <span className="rpt-meta-label">Prepared by</span>
                <span className="rpt-meta-value">Studojo Research</span>
              </div>
            </div>
          </div>
        </div>

        <div className="rpt-body">
          {/* Key findings answer box */}
          <div className="keyfindings">
            <h2>Key findings</h2>
            <div className="kf-list">
              <div className="kf-item"><span className="kf-check">✓</span><span><strong>Fresher hiring is growing going into 2027.</strong> Naukri's JobSpeak release for October 2026 (published 5 November 2026) says fresher (0 to 3 years) recruitment rose 15% on a year earlier, and white-collar hiring rose 14%, with the index at 2,836.</span></div>
              <div className="kf-item"><span className="kf-check">✓</span><span><strong>Read October with care.</strong> Naukri says part of the jump reflects last year's Diwali base. Across the months we read, fresher growth ranged from +1% (September 2026) to +18% (December 2025).</span></div>
              <div className="kf-item"><span className="kf-check">✓</span><span><strong>Employers say they will hire in early 2027.</strong> In the ManpowerGroup Employment Outlook Survey for Q1 2027 (a vendor survey of more than 3,000 employers in India, released 8 December 2026), 71% plan to add staff between January and March and 9% expect cuts.</span></div>
              <div className="kf-item"><span className="kf-check">✓</span><span><strong>Youth unemployment is still high.</strong> The PLFS monthly bulletin for October 2026 (MoSPI) puts unemployment at 14.7% for ages 15 to 29 and 18.3% for urban youth, against 4.9% for everyone aged 15 and above.</span></div>
              <div className="kf-item"><span className="kf-check">✓</span><span><strong>No source has a 2027 fresher number yet.</strong> The growth is in non-IT sectors, AI/ML roles and GCCs. A fresher who writes to the person hiring does not have to wait for any of it, or for the drive calendar.</span></div>
            </div>
          </div>

          {/* Stat bar */}
          <div className="stat-bar">
            <div className="stat-card">
              <div className="sc-num">+15%</div>
              <div className="sc-label">fresher (0 to 3 years) hiring, October 2026 against October 2025</div>
              <div className="sc-source">Naukri JobSpeak, Nov 2026</div>
            </div>
            <div className="stat-card">
              <div className="sc-num">71%</div>
              <div className="sc-label">of employers in India plan to add staff in January to March 2027 (vendor survey)</div>
              <div className="sc-source">ManpowerGroup, Dec 2026</div>
            </div>
            <div className="stat-card">
              <div className="sc-num">18.3%</div>
              <div className="sc-label">urban unemployment rate, ages 15 to 29, October 2026</div>
              <div className="sc-source">PLFS Monthly Bulletin, MoSPI, Nov 2026</div>
            </div>
          </div>

          {/* Section 1 */}
          <div className="rpt-section">
            <div className="sec-header">
              <div className="sec-num">1</div>
              <div>
                <div className="sec-title">Fresher jobs 2027: what the latest hiring data says</div>
                <div className="sec-sub">Naukri JobSpeak, the newest release on 15 December 2026</div>
              </div>
            </div>
            <p>The newest monthly reading of white-collar hiring in India is Naukri's JobSpeak release for October 2026, published on 5 November 2026. It says the JobSpeak Index stood at 2,836, up from 2,480 in October 2025, a rise of 14%. Fresher recruitment, which Naukri counts as roles for 0 to 3 years of experience, rose 15%. The November figure had not been posted on Naukri's blog when we checked on 15 December 2026, so October is the latest month anyone can quote.</p>
            <p>The index reads hiring activity on Naukri's own platform, and Naukri's releases say it excludes gig employment, hyperlocal hiring and campus placements. So treat it as a signal of the off campus market you reach through job portals: the drives at your college are a separate stream.</p>
            <div className="chart-wrap">
              <div className="chart-label">Fresher (0 to 3 years) hiring, change on the same month a year earlier (source: Naukri JobSpeak monthly releases, December 2025 to October 2026; July 2026 not included)</div>
              <div style={{ height: 280 }}>
                <canvas id="fh27FresherChart" />
              </div>
            </div>
            <p>Two things stand out. Fresher hiring grew on a year earlier in every month we read, from December 2025 through October 2026. And it swings: +17% in February 2026, +7% in May, +1% in September, then +15% again in October. One month is a weak base for any plan, in either direction.</p>
            <div className="callout">
              <strong>Read October with care.</strong> Diwali fell in October in 2025, and Naukri says the holiday weeks pulled hiring down then, which gives this October a higher jump. Hitesh Oberoi, MD and CEO of Info Edge, put it plainly in the release: "Some of October's growth reflects last year's festive-season base, and we should read it in that light."
            </div>
            <p className="sc-source" style={{ marginTop: 12 }}>Sources: <a href="https://www.naukri.com/blog/naukri-jobspeak-white-collar-hiring-grows-14-in-october-manufacturing-roles-lead/" target="_blank" rel="noopener noreferrer">Naukri JobSpeak, October 2026 (published 5 November 2026)</a>, and the Naukri JobSpeak monthly releases for December 2025 to September 2026 on naukri.com/blog. Fresher growth figures are as each release states them.</p>
          </div>

          {/* Section 2 */}
          <div className="rpt-section">
            <div className="sec-header">
              <div className="sec-num">2</div>
              <div>
                <div className="sec-title">Youth unemployment going into 2027, from the government's survey</div>
                <div className="sec-sub">PLFS Monthly Bulletin, October 2026 (MoSPI)</div>
              </div>
            </div>
            <p>Hiring growth is one side. The other is how many young people are looking and not finding work. The government's Periodic Labour Force Survey (PLFS), run by the National Statistics Office under MoSPI, now publishes a monthly bulletin. Its October 2026 edition, released on 16 November 2026, puts the unemployment rate for ages 15 to 29 at 14.7% across India and 18.3% in urban areas. For everyone aged 15 and above, it was 4.9%, and 6.7% in urban areas.</p>
            <div className="chart-wrap">
              <div className="chart-label">Unemployment rate, ages 15 to 29, June to October 2026 (source: PLFS Monthly Bulletin October 2026, MoSPI, Statement 3, Current Weekly Status)</div>
              <div style={{ height: 260 }}>
                <canvas id="fh27YouthChart" />
              </div>
            </div>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Unemployment rate, October 2026</th>
                  <th>Male</th>
                  <th>Female</th>
                  <th>All persons</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>Urban, ages 15 to 29</td><td>15.9%</td><td>25.1%</td><td>18.3%</td></tr>
                <tr><td>Rural, ages 15 to 29</td><td>12.7%</td><td>13.9%</td><td>13.0%</td></tr>
                <tr><td>All India, ages 15 to 29</td><td>13.8%</td><td>17.4%</td><td>14.7%</td></tr>
                <tr><td>Urban, ages 15 and above</td><td>6.0%</td><td>8.7%</td><td>6.7%</td></tr>
              </tbody>
            </table>
            <p>The youth rate eased a little over the five months, from 16.2% in June to 14.7% in October across India. It is still about three times the rate for all adults. The bulletin measures activity in the week before the survey and splits its figures by age, sex and rural or urban areas, not by degree, so it cannot tell you the rate for engineering or commerce graduates on its own.</p>
            <div className="highlight">
              What it means for the 2027 batch: more companies are posting roles, and many young people are still looking. Both are true at once, which is why how you reach employers matters as much as how many roles exist.
            </div>
            <p className="sc-source" style={{ marginTop: 12 }}>Sources: <a href="https://www.mospi.gov.in/uploads/publications_reports/publications_reports1794821821618_7cec3a56-a5c5-4a5e-a347-3b5e1b5f4a63_Monthly_Bulletin_PLFS_Oct_2026.pdf" target="_blank" rel="noopener noreferrer">PLFS Monthly Bulletin, October 2026 (MoSPI)</a> and its <a href="https://www.mospi.gov.in/uploads/latestReleases/latest_release_1794821636269_817c2262-e357-4db4-924d-486d18de277b_Monthly_Press_note_PLFS_Oct_2026.pdf" target="_blank" rel="noopener noreferrer">press note of 16 November 2026</a>. Rates are in Current Weekly Status. For how long a first search takes, see <Link to="/reports/how-long-does-it-take-to-get-a-job-2026">how long it takes to get a job</Link>.</p>
          </div>

          {/* Section 3 */}
          <div className="rpt-section">
            <div className="sec-header">
              <div className="sec-num">3</div>
              <div>
                <div className="sec-title">What employers say about hiring in early 2027</div>
                <div className="sec-sub">ManpowerGroup Employment Outlook Survey, Q1 2027 (a vendor survey)</div>
              </div>
            </div>
            <p>The only published look ahead into 2027 that we could read on its publisher's own page is a vendor survey: the ManpowerGroup Employment Outlook Survey for January to March 2027, released on 8 December 2026. ManpowerGroup is a staffing company, and the survey asks employers whether they expect to add or cut staff in the coming quarter. In India it is based on more than 3,000 employers, with data collected from 22 October to 13 November 2026.</p>
            <p>The headline: 71% of employers in India plan to increase staffing between January and March 2027, 9% expect reductions and 19% expect no change. Its seasonally adjusted Net Employment Outlook, the share expecting to hire minus the share expecting cuts, is +62%, up 8 points on the previous quarter and 10 points on a year earlier. The release says employers in all 9 sectors expect to add staff, and that expected cuts are driven by automation first.</p>
            <div className="chart-wrap">
              <div className="chart-label">Net Employment Outlook for January to March 2027, by region (source: ManpowerGroup Employment Outlook Survey Q1 2027, India release, 8 December 2026; vendor survey)</div>
              <div style={{ height: 240 }}>
                <canvas id="fh27RegionChart" />
              </div>
            </div>
            <p>Two limits to keep in mind. The survey covers all hiring, not fresher hiring, so it says nothing direct about the 2027 batch. And it records what employers expect, not what they later do. It is a signal of mood going into the year, and on that it is clearly positive.</p>
            <p className="sc-source" style={{ marginTop: 12 }}>Sources: <a href="https://manpowergroup.co.in/meos-q1-2027.aspx" target="_blank" rel="noopener noreferrer">ManpowerGroup Employment Outlook Survey, Q1 2027 (India)</a> and its <a href="https://manpowergroup.co.in/meos/MEOS-Q1-2027-India-Press-Release.pdf" target="_blank" rel="noopener noreferrer">India press release of 8 December 2026</a>. A vendor survey; figures as the release states them.</p>
          </div>

          {/* Section 4 */}
          <div className="rpt-section">
            <div className="sec-header">
              <div className="sec-num">4</div>
              <div>
                <div className="sec-title">High demand jobs in 2027: where the growth is now</div>
                <div className="sec-sub">Only what the sources show, not a forecast</div>
              </div>
            </div>
            <p>People search for "high demand jobs in 2027" as if someone knew. Nobody does. What the data can show is where hiring is growing right now, going into the year. In Naukri's October 2026 release, most of the growth came from outside IT services.</p>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Sector or role group</th>
                  <th>Hiring change, October 2026 on October 2025</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>Production and manufacturing roles (across industries)</td><td><span className="tag-pill pill-green">+39%</span></td></tr>
                <tr><td>Auto (sector)</td><td><span className="tag-pill pill-green">+36%</span></td></tr>
                <tr><td>AI/ML roles</td><td><span className="tag-pill pill-green">+32%</span></td></tr>
                <tr><td>Global Capability Centres (GCCs)</td><td><span className="tag-pill pill-green">+18%</span></td></tr>
                <tr><td>BPO/ITES (sector)</td><td><span className="tag-pill pill-green">+17%</span></td></tr>
                <tr><td>Banking and financial services (sector)</td><td><span className="tag-pill pill-green">+16%</span></td></tr>
                <tr><td>IT and software services (sector)</td><td><span className="tag-pill pill-amber">+5%</span></td></tr>
                <tr><td>Software engineering and QA roles (across industries)</td><td><span className="tag-pill pill-grey">+1%</span></td></tr>
              </tbody>
            </table>
            <p>Earlier in 2026, Naukri's releases also showed where fresher roles in particular were growing. Its February 2026 release said fresher hiring grew 17%, led by BPO/ITES (+48%), insurance (+42%), retail (+39%) and hospitality (+39%). On the employer side, the ManpowerGroup survey puts finance and insurance and utilities at a Net Employment Outlook of 70% for early 2027, with manufacturing at 67%.</p>
            <p>Put together, the current signals point to finance and insurance, manufacturing and production roles, customer and BPO roles, AI/ML work and GCCs, with plain IT services hiring slower. That is a reading of today's data, not a promise about any role in 2027. For live listing counts by role and city, see the <Link to="/reports/studojo-jobs-index-december-2026">Studojo Jobs Index for December 2026</Link>.</p>
            <p className="sc-source" style={{ marginTop: 12 }}>Sources: Naukri JobSpeak, October 2026 and February 2026 releases; ManpowerGroup Employment Outlook Survey, Q1 2027 (vendor survey).</p>
          </div>

          <StuCta via="report-fresher-hiring-outlook-india-2027" place="report-mid" size="quiet" title="One short call with Stu: tell it the role you want in 2027, and Stu finds the person hiring for each match." />

          {/* Section 5 */}
          <div className="rpt-section">
            <div className="sec-header">
              <div className="sec-num">5</div>
              <div>
                <div className="sec-title">Jobs for the 2027 batch: do not wait for the drive calendar</div>
                <div className="sec-sub">What you can do now, whatever the data says next month</div>
              </div>
            </div>
            <p>Most of the 2027 batch will spend the next six months waiting: for campus drives, for a company's off campus notice, for a portal alert. The data above says companies are hiring. It does not say they will find you. An average online opening draws about 242 applications, and a typical online application succeeds roughly 0.1% to 2% of the time (The Interview Guys, April 2026, citing Business Insider data for the first figure). Auto-apply bots that fire off hundreds of forms make that pile bigger, not your odds better.</p>
            <p>Studojo's position is simple: stop waiting in the queue and write to the person who hires. For a fresher role that is usually the team lead or hiring manager who would manage you, or the recruiter for that role. Send a short, specific email from your own address: the role, one proof from your real work, why their team, and one small ask. Follow up once. Off campus hiring has no season, so you can start this week, not when a drive is announced.</p>
            <div className="pull-quote">
              <p>The drive calendar is someone else's timetable. A short email to the person hiring runs on yours.</p>
              <span className="pq-source">Studojo's view</span>
            </div>
            <p>This is the part we built Studojo to do. You start with one short call with Stu, our AI career agent: tell Stu the role, the city and the pay you want, by talking or typing. Stu finds jobs that fit you, finds who is hiring, usually the hiring manager, the head of the team or a recruiter for the role, with a verified work email, and writes a short, personal email to them on why you fit, from your real work. Nothing goes out until you start a campaign; then Stu sends from your own inbox, follows up politely and stops when someone replies. Stu does not mass apply for you and does not promise replies, interviews or jobs. Talking to Stu is free, and so are your top matches every day.</p>
            <div className="divider" />
            <div className="blist">
              {[
                ["December", "Decide the role, the city and the pay. List 15 to 20 teams you would want to join, and find the person who runs each."],
                ["Early January", "Send your first emails while others restart their searches. Our post on the best month to apply reads the month-by-month data."],
                ["January to March", "Campus rounds continue at many colleges. Keep writing to teams off campus every week, and follow up once on each email."],
                ["April to June", "Many fresh graduates join in the middle of the year. If you have no offer yet, keep going: off campus is open all year."],
              ].map(([title, detail]) => (
                <div className="blist-item" key={title as string}>
                  <div className="blist-dot" />
                  <span><strong>{title}.</strong> {detail}</span>
                </div>
              ))}
            </div>
            <p>For the month-by-month data, read <Link to="/blog/best-month-to-apply-for-jobs-in-india">the best month to apply for jobs in India</Link>. For company drive pages, see our guide to the <Link to="/blog/off-campus-drive-2027-batch">off campus drive 2027 batch</Link>. And for the full year plan, read <Link to="/blog/how-to-get-a-job-in-2027">how to get a job in 2027</Link>.</p>
            <p className="sc-source" style={{ marginTop: 12 }}>Sources: The Interview Guys (April 2026). Hiring seasons by sector are in our <Link to="/reports/hiring-calendar-india-2026">India hiring calendar</Link>.</p>
          </div>

          {/* FAQ */}
          <div className="faq-section">
            <div className="sec-header">
              <div className="sec-num" style={{ background: "#171717" }}>?</div>
              <div>
                <div className="sec-title">Frequently Asked Questions</div>
                <div className="sec-sub">What freshers ask about jobs and hiring in 2027, answered directly</div>
              </div>
            </div>
            {FAQ.map((f) => (
              <div className="faq-item" key={f.q}>
                <div className="faq-q">{f.q}</div>
                <div className="faq-a">{f.a}</div>
              </div>
            ))}
          </div>

          {/* Takeaway */}
          <div className="takeaway-section">
            <div className="sec-header">
              <div className="sec-num" style={{ background: "#6d28d9" }}>→</div>
              <div>
                <div className="sec-title" style={{ color: "#3b0764" }}>What This Means For You</div>
                <div className="sec-sub" style={{ color: "#7c3aed" }}>Your 2027 plan, from mid December</div>
              </div>
            </div>
            <p style={{ color: "#3b0764" }}>The data points to a simple plan:</p>
            <div className="blist">
              {[
                ["Take the good news with care", "Fresher hiring grew in every month we read, and employers expect to hire in early 2027. Neither is a promise for your role."],
                ["Remember the queue", "Youth unemployment is 14.7%, and an average opening draws about 242 applications. Volume is not a plan."],
                ["Look beyond IT services", "Finance and insurance, manufacturing, customer roles, AI/ML work and GCCs show the strongest growth right now."],
                ["Go where there is no queue", "Write to the person who runs the team, from your own inbox, and follow up once."],
                ["Let Stu do the slow parts", "Finding who hires, verifying the email and drafting a personal note is what Stu does after one short call."],
              ].map(([title, detail]) => (
                <div className="blist-item" key={title as string}>
                  <div className="blist-dot" style={{ background: "#6d28d9" }} />
                  <span style={{ color: "#3b0764" }}><strong>{title}.</strong> {detail}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Related reports */}
          <div className="related">
            <h2>Related reports</h2>
            <div className="related-grid">
              <Link to="/reports/summer-internships-2027-india" className="related-card">
                <div className="rc-kicker">Internships</div>
                <div className="rc-title">Summer Internship 2027 in India: What Has Closed, What Is Open Now and What Opens Next</div>
              </Link>
              <Link to="/reports/off-campus-placement-report-india-2026" className="related-card">
                <div className="rc-kicker">Career</div>
                <div className="rc-title">The Off-Campus Placement Report India 2026: How Freshers Get Hired Without Campus</div>
              </Link>
              <Link to="/reports/studojo-jobs-index-december-2026" className="related-card">
                <div className="rc-kicker">Sector</div>
                <div className="rc-title">Fresher Jobs in India, December 2026: Data From 123,310 Listings</div>
              </Link>
            </div>
          </div>

          <StuCta via="report-fresher-hiring-outlook-india-2027" place="report-end" size="card" title="Want a fresher job in 2027 without waiting for the drive calendar?" line="Tell Stu the role, the city and the pay you want in one short call. Stu finds jobs that fit you, finds who is hiring with a verified work email, and writes a short, personal email to them, sent from your own inbox once you start a campaign." />
        </div>
      </main>
      <Footer />
    </>
  );
}
