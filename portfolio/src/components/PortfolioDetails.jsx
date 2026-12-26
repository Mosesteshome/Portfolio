import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import '../styles/theme.css';
import Nav from './Nav';
import RHISN1 from './assets/img/portfolio/RHISNproject/1.webp';
import RHISN2 from './assets/img/portfolio/RHISNproject/2.webp';
import RHISN3 from './assets/img/portfolio/RHISNproject/3.webp';
import RHISN4 from './assets/img/portfolio/RHISNproject/4.webp';
import RHISN5 from './assets/img/portfolio/RHISNproject/5.webp';
import website from './assets/img/portfolio/website-portfolio.webp';
import streamlitMockup from './assets/img/portfolio/Streamlit/streamlit-mockup.png';
import streamlitOverview from './assets/img/portfolio/Streamlit/streamlit-overview.png';
import streamlitDetail from './assets/img/portfolio/Streamlit/streamlit-detail.png';
import flaskOverview from './assets/img/portfolio/beu-ops-dashboard/1-overview-trend.png';
import flaskDeptView from './assets/img/portfolio/beu-ops-dashboard/2-department-view.png';
import beuWebsiteReal from './assets/img/portfolio/beu-website/beu-website-real.webp';
import restaurant1 from './assets/img/portfolio/tableau/restaurant/1-sales-pulse.webp';
import restaurant2 from './assets/img/portfolio/tableau/restaurant/2-menu-profitability.webp';
import restaurant3 from './assets/img/portfolio/tableau/restaurant/3-cost-structure.webp';
import retail1 from './assets/img/portfolio/tableau/retail/1-sales-regional.webp';
import retail2 from './assets/img/portfolio/tableau/retail/2-customer-segmentation.webp';
import retail3 from './assets/img/portfolio/tableau/retail/3-sales-forecast.webp';
import geo1 from './assets/img/portfolio/tableau/geography/1-regional-indicator-explorer.webp';
import geo2 from './assets/img/portfolio/tableau/geography/2-trend-comparison.webp';
import sports1 from './assets/img/portfolio/tableau/sports/1-league-performance.webp';
import sports2 from './assets/img/portfolio/tableau/sports/2-opponent-clustering.webp';
import sports3 from './assets/img/portfolio/tableau/sports/3-season-story.webp';
import econ1 from './assets/img/portfolio/tableau/economic/1-economic-indicator-analysis.webp';
import yebenfund from './assets/img/portfolio/yebenfund.webp';
import gametracker1 from './assets/img/portfolio/game-tracker/1.png';
import gametracker2 from './assets/img/portfolio/game-tracker/2.png';
import gametracker3 from './assets/img/portfolio/game-tracker/3.webp';
import beuRelaunchTimeline from './assets/img/portfolio/beu-app-relaunch/timeline.webp';

function PortfolioDetails() {
  const { id } = useParams();

  const projectDetails = {
    15: {
      title: 'beU 3.0 — Customer App Relaunch',
      category: 'Product Management · Mobile App',
      role: 'Product Manager — beU Delivery',
      timeframe: 'Jun – Dec 2026',
      tools: ['PRD & TRD', 'Wireframes & UI review', 'Alpha & beta testing', 'Staged store rollout', 'Monthly plans & weekly updates'],
      overview:
        'A full rebuild of the customer app for a food, grocery and courier delivery platform with 500,000+ app downloads. I took it from wireframes to a staged App Store and Google Play release in about five months, then led beU 3.1, which adds a courier service on the new backend (release pending).',
      challenge:
        'The customer app is where every order starts, so rebuilding it meant replacing every flow customers rely on, from sign-in to live order tracking, on both iOS and Android, without disrupting daily orders. It also had to move forward alongside payment integrations, operations requests and fixes planned in the same months.',
      solution:
        'I ran the relaunch as monthly plans with weekly status updates. June went to wireframes for every screen, a UI review, and the PRD and TRD. The build then came in stages: authentication first; home, discovery, search and restaurant pages in July; item detail, cart, checkout and live order tracking in August. In September we ran alpha tests of the major features, added favorites and food-type filters, and put a beta out on iOS and Android. After the beta feedback was fixed, the app went through store review and launched in October with a staged rollout, followed by notifications and deep linking. I then took beU 3.1, which adds a courier service on the new backend, through a full test round and fixes ahead of its release.',
      impact: [
        'Took a full app rebuild from wireframes to a staged store release in about five months (June to October 2026).',
        'Launched on iOS and Android with every core flow rebuilt: sign-in, discovery, search, restaurant pages, cart, checkout and live order tracking.',
        'Alpha and beta rounds caught issues before launch, and the staged rollout let the new app reach users gradually instead of all at once.',
        'Set up the next release, beU 3.1, which adds a courier service on the new backend and has completed testing (release pending).',
      ],
      images: [beuRelaunchTimeline],
      imagesNote: 'Timeline drawn from my monthly product plans. App screens and company data are not shown.',
      solutionHeading: 'What I Did',
    },
    1: {
      title: 'Workforce Readiness Survey Dashboard',
      category: 'Power BI · M&E Analytics',
      role: 'Data Analyst — Zerihun Associates LLC',
      timeframe: '2023 – 2025',
      tools: ['Power BI', 'SurveyCTO', 'Python (Pandas)', 'Stata', 'SQL'],
      overview:
        'An interactive Power BI reporting system built for a large-scale workforce readiness and livelihood program at an NGO, tracking employment outcomes across multiple project sites in Ethiopia.',
      challenge:
        'Field data flowed in from 10+ digital SurveyCTO surveys and thousands of open-text responses across multiple sites. Monitoring & Evaluation (M&E) reporting was manual and slow, yet donors and program leads needed timely, trustworthy numbers to steer the program and secure funding.',
      solution:
        'I integrated live survey data into Power BI and reconciled it with Python (Pandas) and Stata to guarantee data integrity. The dashboard tracks program KPIs, segments participants into cohorts, and surfaces employment-outcome trends, letting stakeholders self-serve answers instead of waiting on manual reports.',
      impact: [
        'Improved decision-making speed by ~40% for key stakeholders through live, self-serve reporting.',
        'Replaced slow manual M&E reporting with always-current dashboards.',
        'Produced donor-ready reporting used directly for fundraising and program strategy.',
      ],
      images: [RHISN1, RHISN2, RHISN3, RHISN4, RHISN5],
    },
    2: {
      title: 'beU Delivery Streamlit Dashboard',
      category: 'Python · SQL · Streamlit',
      role: 'Data Analyst — beU Delivery',
      timeframe: '2025 – 2026',
      tools: ['Python', 'Streamlit', 'SQL'],
      overview:
        'A broad, self-serve Streamlit reporting tool — 60+ parameterized report views covering operations, logistics, customer support and payments — part of the analytics foundation now used by 32+ people daily at beU Delivery.',
      challenge:
        'Every department kept asking one-off data questions — an order’s timeline, a team’s weekly numbers, a campaign’s results — and each one used to mean a new manual SQL query.',
      solution:
        'I built a shared Python query layer (one function per report) and a single Streamlit front end where a user picks a report from a dropdown, sets filters (date range, IDs, campaign code), and gets back a table plus a CSV download — no SQL required, and only the data each question actually needs is fetched.',
      impact: [
        'Gave non-technical staff self-serve access to operational KPIs across departments.',
        'Part of the pipeline suite that saves 5+ hours per department each week.',
        'One of 9+ analytics solutions I shipped and still the most-used day-to-day.',
      ],
      images: [streamlitMockup, streamlitOverview, streamlitDetail],
      imagesNote: 'Illustrative mockups with placeholder data — not real production screenshots.',
    },
    6: {
      title: 'beU Ops Dashboard (Flask)',
      category: 'Python · Flask · SQL · ECharts',
      role: 'Product Manager & builder — beU Delivery',
      timeframe: '2026',
      tools: ['Flask 3', 'SQLAlchemy / PyMySQL', 'Jinja', 'ECharts', 'Role-based access'],
      overview:
        'The company’s in-house operations platform: one login-based web app that gives every team its own dashboards, KPI targets and reports. It replaced paid Tableau/Power BI licences, so any number of people can have access at no per-seat cost.',
      challenge:
        'Tableau and Power BI charge per named user, which capped how many people could see the numbers. Each team also needed its own views, targets and tools, plus something like Tableau’s “extract”: a snapshot refreshed on demand instead of hitting the live database.',
      solution:
        'I built a Flask app with hand-written SQL per department, server-rendered pages and ECharts charts. It covers 8 department views (overview, business development, sales agents, call center, logistics, marketing, quality and general) with KPI targets and trends. A finance suite handles daily finance, payments, restaurant settlements, reconciliation and a cashbook. Further tools cover cancellation-reasons analysis, a marketing budget tracker, an account-activity watchlist and an automated shift scheduler that builds 5-week staff rotas from fixed rules. Admins manage users, roles, sessions, targets and report logs. Every page reads from a cached snapshot, and “Refresh Now” re-pulls only the recent window that could have changed.',
      impact: [
        'Removed the per-user licensing ceiling: the company can add as many logins as it wants at no extra cost.',
        '8 department views, a 5-part finance suite and 4 operations tools in one platform, with role-based access for every team.',
        'Automated shift scheduling replaced manual rota planning for the operations team.',
        'Incremental refresh cut a full update from ~20 minutes to well under half that.',
      ],
      images: [flaskOverview, flaskDeptView],
      imagesNote: 'Illustrative mockups with fully generic labels and placeholder data — not real production screenshots.',
    },
    7: {
      title: 'beU Delivery — Marketing Website',
      category: 'Next.js · TypeScript · Tailwind',
      role: 'Full-Stack Developer (Solo)',
      timeframe: '2026',
      tools: ['Next.js (App Router, static export)', 'TypeScript', 'Tailwind CSS v4', 'npm workspaces'],
      url: 'https://beudelivery.com',
      overview:
        'The live public marketing site for beU delivery — food, grocery, courier, and pharmacy delivery in Addis Ababa — built as a fast static site.',
      challenge:
        'The company needed a fast, SEO/AEO-ready public site that could run on ordinary shared hosting with no Node runtime, plus working Partner and Contact forms without standing up a backend.',
      solution:
        'I built a statically-exported Next.js site in an npm-workspaces monorepo (with a shared TypeScript types package), with schema.org structured data, sitemap/robots, and Open Graph metadata for SEO, plus an asset-optimization script for images. Partner and Contact forms deliver straight to the team without a separate backend.',
      impact: [
        'Gave the company a fast, cheaply-hosted public presence with no server to maintain.',
        'SEO/structured-data setup makes the site directly readable by search engines and AI crawlers.',
        'Organized as a monorepo so the site can grow with the product.',
      ],
      images: [beuWebsiteReal],
    },
    8: {
      title: 'Bank SMS Parser',
      category: 'Python',
      role: 'Personal project',
      timeframe: '2026',
      tools: ['Python', 'per-bank parser modules'],
      overview:
        'A Python pipeline that turns exported bank and mobile-money SMS into clean per-bank spreadsheets plus one merged ledger — and automatically flags transactions whose SMS never arrived.',
      challenge:
        'Personal bank and mobile-money SMS comes from many senders (Telebirr, CBE, BOA, Awash, Enat, StarPay, COOPay, and others), each wording amounts, balances, and receipt links differently — and some transactions never generate an SMS at all, silently breaking a running balance.',
      solution:
        'I designed one shared schema (Date, Bank, Type, Sender, Receiver, Reason, Account, Transaction_No, Link, Amount, Balance) with a parser/config per bank, a local receipts cache so reasons already fetched are reused instead of re-downloaded, and a balance-reconstruction pass: when a jump in the running balance has no matching SMS, it’s inserted as a flagged placeholder row instead of silently disappearing.',
      impact: [
        'Automated what used to be manual reconciliation of personal SMS records into one merge-ready ledger.',
        'Month-filterable exports (CSV/XLSX) per bank plus a combined sheet.',
        'Missing-transaction detection catches gaps that would otherwise go unnoticed.',
      ],
      images: [],
    },
    9: {
      title: 'WhatsApp Campaign Sender',
      category: 'Python',
      role: 'Personal project',
      timeframe: '2026',
      tools: ['Python', 'pywhatkit', 'Pillow', 'fpdf2'],
      overview:
        'A reusable Python tool that sends personalized WhatsApp messages — with optional mail-merge images — to a CSV list of recipients from your own WhatsApp account.',
      challenge:
        'Sending an invite or announcement to a list of contacts one by one is slow and error-prone — the wrong name in a template, or a forgotten recipient.',
      solution:
        'I built a CSV-driven sender (name, phone, optional per-row message) with a message template that supports placeholders from any column, and three image modes: draw each person’s name onto one template image, use a per-row image path, or send text-only — all through one reusable send function.',
      impact: [
        'Reused across multiple contact-list campaigns without rewriting the script each time.',
        'Mail-merge image mode turns a plain invite into a personalized one at no extra manual effort.',
      ],
      images: [],
    },
    10: {
      title: 'Tableau — Restaurant Operations (4 Kilo Ertib House)',
      category: 'Tableau',
      role: 'Tableau-Certified — practice portfolio',
      timeframe: '2026',
      tools: ['Tableau Desktop', 'LOD expressions', 'Parameters', 'What-if analysis'],
      overview:
        'A three-dashboard Tableau workbook for a single-location restaurant, covering day-to-day sales health, menu profitability, and cost structure — built from raw data with no starter template. One of five workbooks in a practice portfolio spanning unrelated industries; see the others under the Tableau filter.',
      challenge:
        'A single-location restaurant needed to see, in one place, whether the business is healthy day to day, which menu items are actually worth keeping, and where its cost structure is under control.',
      solution:
        'Sales Pulse tracks revenue trend, a 7-day moving average, transaction volume, and a day-of-week × item heatmap. Menu Profitability pairs a Menu-Price-vs-Ingredient-Cost bullet chart with a units-vs-margin scatter plot, a cost-composition treemap, and a live what-if price simulator — drag a parameter, watch projected margin recalculate. Cost Structure breaks fixed vs. running costs and tracks cumulative revenue against cumulative supply cost.',
      impact: [
        '397,728 in revenue across 2,249 transactions (176.8 average order value) tracked live in Sales Pulse.',
        'The Cost Structure dashboard\'s "Owner Review Flag" surfaces a concrete, dollar-quantified finding directly on the dashboard — not buried in a footnote: 41 of 55 "Other Cash Out" entries (74.5%) were tagged "Uncategorized," totaling 129,915 in unclassified spend.',
        'The what-if price simulator lets the owner test a menu price change and see projected margin (e.g., 0.6459) update instantly.',
      ],
      images: [restaurant1, restaurant2, restaurant3],
    },
    11: {
      title: 'Tableau — National Retail Performance',
      category: 'Tableau',
      role: 'Tableau-Certified — practice portfolio',
      timeframe: '2026',
      tools: ['Tableau Desktop', 'FIXED LOD expressions', 'Parameters', 'Geographic mapping'],
      overview:
        'A three-dashboard Tableau workbook covering regional sales performance, customer segmentation, and forecasting for a national retail dataset. One of five workbooks in a practice portfolio spanning unrelated industries.',
      challenge:
        'Standard retail-analytics territory, done properly: where is the business strong regionally, which customers actually drive revenue, and is the trend moving the right direction.',
      solution:
        'Sales & Regional Performance maps state-level sales with a parameter toggle to switch the color/size metric between Sales, Profit, and Order Count. Customer Segmentation isolates a top-20%-by-spend customer tier via a FIXED LOD percentile calculation and plots a Pareto customer-concentration curve. Sales Forecast tracks month-over-month variance against the trailing month, computed live.',
      impact: [
        '2,297,201 in total sales, 286,397 total profit, and 5,009 orders tracked across the mapped US regions.',
        'Top-20%-by-spend customer tier isolated with a FIXED LOD calculation, independent of whatever else is on the view.',
        'Month-over-month sales variance (e.g., -0.2923) computed live rather than hard-coded.',
      ],
      images: [retail1, retail2, retail3],
    },
    12: {
      title: 'Tableau — Geography Explorer',
      category: 'Tableau',
      role: 'Tableau-Certified — practice portfolio',
      timeframe: '2026',
      tools: ['Tableau Desktop', 'Custom geocoding', 'FIXED LOD expressions', 'Parameters'],
      overview:
        'A geographic analytics dashboard built on a raw world-cities reference table with no official indicator series — mapping 236 countries and 34,021 cities. One of five workbooks in a practice portfolio spanning unrelated industries.',
      challenge:
        'This one started as a constraint, not a clean brief: the source data had no official World Bank/UN indicator series to work with, just a raw world-cities table. Could a genuinely useful geographic analysis still come out of that?',
      solution:
        'Regional Indicator Explorer maps country-level metrics with a parameter-driven color toggle (derived City Count vs. Subregion Count) and a territory-vs-global-average comparison built on a FIXED LOD expression. Trend Comparison substitutes six custom territory-group small multiples for a missing time dimension.',
      impact: [
        '236 countries and 34,021 cities mapped, averaging 12.37 subregions per country.',
        'A footnote states plainly that City Count/Subregion Count stand in for the missing official indicator series, with a one-line note on how to re-point the calculation once real indicator data is available — honest about the data limitation rather than faking numbers.',
      ],
      images: [geo1, geo2],
    },
    13: {
      title: 'Tableau — Sports Analytics (England, 1872–2026)',
      category: 'Tableau',
      role: 'Tableau-Certified — practice portfolio',
      timeframe: '2026',
      tools: ['Tableau Desktop', 'Context filters', 'Clustering', 'Tableau Story'],
      overview:
        '154 years of England football results (1,098 matches) analyzed across three dashboards: league performance, opponent clustering, and a season story. One of five workbooks in a practice portfolio spanning unrelated industries.',
      challenge:
        '154 years of match results — what does England\'s competitive record actually look like, and how does form vary by opponent and by era?',
      solution:
        'League Performance tracks headline KPIs against a live Excel connection filtered down to England\'s matches via a CONTEXT FILTER, so every other filter and LOD calc computes against the pre-filtered ~1,098-row set instead of re-scanning the full ~49,520-row source on every interaction. Opponent Clustering reframes clustering at the team level — since no player-level data exists, each mark is one of the 90 countries England has played, positioned and colored by performance profile. Season Story Overview turns the numbers into a 4-panel narrative.',
      impact: [
        '57.5% career win rate across 1,098 matches (631 W, 259 D, 208 L) — 2,401 goals for vs. 1,053 against.',
        'Best-ever decade identified as the 1890s (24 W–4 D–2 L, 80% win rate); standout result a 13–0 win over Northern Ireland (18 Feb 1882), England\'s largest-ever win margin.',
        'A documented performance note on using a context filter to keep every interaction fast against a live ~49.5K-row source.',
      ],
      images: [sports1, sports2, sports3],
    },
    14: {
      title: 'Tableau — Global Economic Indicators',
      category: 'Tableau',
      role: 'Tableau-Certified — practice portfolio',
      timeframe: '2026',
      tools: ['Tableau Desktop', 'Parameters', 'Correlation analysis'],
      overview:
        'A Gapminder-style economic analysis dashboard spanning 142 countries across 5 continents, 1952–2007. One of five workbooks in a practice portfolio spanning unrelated industries.',
      challenge:
        'Show macro-level economic trends — GDP per capita and life expectancy — across continents and five decades in one readable view, without it turning into a wall of numbers.',
      solution:
        'One dashboard combines headline KPIs, a GDP-by-continent distribution view, an indicator trend by continent from 1952–2007, and a GDP-vs-life-expectancy correlation scatter with a trend line — with parameters exposed to swap the year and the scatter\'s Y-axis metric.',
      impact: [
        '142 countries tracked; 2007 averages of 67.01 years life expectancy and 11,680 GDP per capita.',
        'Latest year-over-year GDP-per-capita change (0.1777) computed live rather than hard-coded.',
      ],
      images: [econ1],
    },
    3: {
      title: 'Personal Portfolio Website',
      category: 'React · Web Development',
      role: 'Full-Stack Developer',
      timeframe: '2024 – Present',
      tools: ['React', 'JavaScript', 'GitHub Pages'],
      overview:
        'This site — a fast, discoverable personal portfolio designed and built from scratch in React to showcase my data and product work and attract remote opportunities.',
      challenge:
        'A single-page React app is invisible to search engines and AI crawlers that do not run JavaScript, and heavy images make first load slow. I needed the site to be both machine-readable and fast.',
      solution:
        'I added schema.org Person structured data, Open Graph metadata, and a crawlable content fallback so search engines and AI tools read real content instead of an empty page. I optimized every image and lazy-loaded below-the-fold assets, then deployed to GitHub Pages.',
      impact: [
        'Fully machine-readable by search engines and AI crawlers.',
        'Cut total image weight by ~80% for a noticeably faster first load.',
        'Zero-cost hosting with a simple one-command deploy.',
      ],
      images: [website],
    },
    4: {
      title: 'YeBen Endowment Fund',
      category: 'Full-Stack Web · Flutter Mobile',
      role: 'Full-Stack Developer (Solo)',
      timeframe: '2024 – Present',
      tools: ['React', 'JavaScript', 'Flutter / Dart', 'Web'],
      overview:
        'YeBen Endowment Fund (yebenfund.org) is a nonprofit that helps college students in Ethiopia overcome financial barriers through financial aid, life-changing training, and innovation grants. I built and launched the organization’s full web platform and a companion mobile app end-to-end, on my own.',
      challenge:
        'A new endowment fund needed a credible online home to reach students, share programs and news (YeBen Talk, public-speaking training, graduations), and accept donations — with no in-house engineering team and a limited budget. It had to work well on the phones most students actually use.',
      solution:
        'I owned the full product lifecycle solo: design, front-end and back-end development, and ongoing iteration. I built the responsive website (Home, About, Services, News, Students, Contact, and a Donate flow) and a companion mobile app in Flutter/Dart to extend the platform’s reach to mobile-first users.',
      impact: [
        'Gave the fund a professional public presence to attract students, donors, and partners.',
        'Extended reach with a cross-platform Flutter mobile app from a single codebase.',
        'Demonstrated end-to-end ownership — from concept and design to deployment and iteration.',
      ],
      images: [yebenfund],
    },
    5: {
      title: 'PS House Tracker — Gaming Lounge PWA',
      category: 'Progressive Web App · Business Tool',
      role: 'Full-Stack Developer (Solo)',
      timeframe: '2026',
      tools: ['Vanilla JavaScript', 'PWA / Service Worker', 'Google Sheets', 'Google Apps Script'],
      url: 'https://game-tracker-iqxc.onrender.com/',
      overview:
        'An offline-first Progressive Web App that runs the day-to-day of a PlayStation rental shop in Ethiopia — staff time console rentals and sell snacks, while the owner gets a PIN-protected revenue dashboard. It is a self-contained front end (HTML/CSS/vanilla JS, no framework, no build step) synced to a Google Sheet, with prices in Birr and Ethiopian payment methods (Cash, CBE, TeleBirr, BOA).',
      challenge:
        'It started as a conversation with a friend who ran the shop with nothing but a notebook and a pen — every session crossed out by hand, no customer history, no way to see daily revenue by payment method, no reports. The underlying problem: two revenue streams (per-console play time across 5 PlayStations and snack sales) had to be tracked on cheap phones with unreliable internet, without paying for POS hardware or a database. It had to keep working fully offline, sync across every counter device to one shared source of truth, and never double-count a sale. The owner also needed private access to the numbers that could not be bypassed by inspecting the code.',
      solution:
        'I built a two-tier single-page app. The open staff view shows 5 console cards with live countdown timers, progress bars, an audio alarm and counting-up overtime when a session expires, back-to-back sessions that accumulate into one visit, and split-payment collection with live balance validation — plus a snack-sale panel. The PIN-protected owner dashboard pulls its PIN live from a Google Sheet cell (never stored in the app, so login requires being online) and shows revenue metrics, a by-payment-method breakdown, a sessions-per-console chart, a filterable visit log, item management, date filtering, and CSV export. Every action saves to localStorage first, then a retry-on-reconnect sync queue pushes it to Google Sheets via an Apps Script backend; unique per-record UIDs and a guarded flush make syncing idempotent so no row is ever duplicated. A service worker caches the app shell for offline install while always letting sync calls reach the network.',
      impact: [
        'Replaced manual paper tracking with live per-console timing, split-payment collection, and automatic daily totals.',
        'Works fully offline and installs to a phone home screen, syncing every counter device to one shared Google Sheet.',
        'Idempotent UID-based sync eliminated a real duplicate-row bug, keeping owner revenue numbers trustworthy at near-zero running cost.',
      ],
      images: [gametracker1, gametracker2, gametracker3],
    },
  };

  const project = projectDetails[id];
  const pageTitle = project ? project.title : null;

  useEffect(() => {
    if (!pageTitle) return undefined;
    document.title = `${pageTitle} — Muse Teshome`;
    return () => {
      document.title = 'Muse Teshome Dejene — Product Manager';
    };
  }, [pageTitle]);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const imageCount = project ? project.images.length : 0;

  const showNext = () => setLightboxIndex((i) => (i + 1) % imageCount);
  const showPrev = () => setLightboxIndex((i) => (i - 1 + imageCount) % imageCount);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight' && imageCount > 1) {
        setLightboxIndex((i) => (i + 1) % imageCount);
      }
      if (e.key === 'ArrowLeft' && imageCount > 1) {
        setLightboxIndex((i) => (i - 1 + imageCount) % imageCount);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIndex, imageCount]);

  if (!project) {
    return (
      <div className="wrap">
        <Nav />
        <main className="page">
          <div className="details-col">
            <p>The project you are looking for does not exist.</p>
            <Link to="/" className="details-back">&larr; Back to all projects</Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="wrap">
      <Nav />
      <main className="page">
        <div className="details-top">
          <Link to="/#portfolio" className="details-back">&larr; Back to all projects</Link>

          <div className="details-header">
            <h1>{project.title}</h1>
            <div className="details-meta">{project.category}{project.timeframe ? ` · ${project.timeframe}` : ''}</div>
          </div>
        </div>

        <div className="details-layout">
          <div className="details-gallery-col">
            {project.images.length > 0 && (
              <div className="details-gallery">
                {project.images.map((image, index) => (
                  <img
                    key={index}
                    src={image}
                    alt={`${project.title} — screenshot ${index + 1}`}
                    loading={index === 0 ? 'eager' : 'lazy'}
                    onClick={() => setLightboxIndex(index)}
                  />
                ))}
                {project.imagesNote && <p className="images-note"><em>{project.imagesNote}</em></p>}
              </div>
            )}
          </div>

          <div className="details-text-col">
            <dl className="details-info-grid">
              <div>
                <dt>Category</dt>
                <dd>{project.category}</dd>
              </div>
              {project.role && (
                <div>
                  <dt>Role</dt>
                  <dd>{project.role}</dd>
                </div>
              )}
              {project.timeframe && (
                <div>
                  <dt>Timeframe</dt>
                  <dd>{project.timeframe}</dd>
                </div>
              )}
              {project.tools && (
                <div>
                  <dt>Tools</dt>
                  <dd>{project.tools.join(', ')}</dd>
                </div>
              )}
              {project.url && (
                <div>
                  <dt>Live Site</dt>
                  <dd>
                    <a href={project.url} target="_blank" rel="noopener noreferrer">
                      Visit <i className="bi bi-box-arrow-up-right"></i>
                    </a>
                  </dd>
                </div>
              )}
            </dl>

            <div className="details-body">
              <p>{project.overview}</p>
              {project.challenge && (
                <>
                  <h4>The Challenge</h4>
                  <p>{project.challenge}</p>
                </>
              )}
              {project.solution && (
                <>
                  <h4>{project.solutionHeading || 'What I Built'}</h4>
                  <p>{project.solution}</p>
                </>
              )}
              {project.impact && (
                <>
                  <h4>Impact</h4>
                  <ul>
                    {project.impact.map((point, i) => (
                      <li key={i}>{point}</li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </div>
        </div>
      </main>
      <footer className="site-footer">
        © 2026 Muse Teshome. Built with React.
      </footer>

      {lightboxIndex !== null && (
        <div className="lightbox-overlay" onClick={() => setLightboxIndex(null)}>
          <button
            type="button"
            className="lightbox-close"
            aria-label="Close full-screen image"
            onClick={() => setLightboxIndex(null)}
          >
            <i className="bi bi-x-lg"></i>
          </button>
          {imageCount > 1 && (
            <button
              type="button"
              className="lightbox-nav lightbox-prev"
              aria-label="Previous image"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
            >
              <i className="bi bi-chevron-left"></i>
            </button>
          )}
          <img
            src={project.images[lightboxIndex]}
            alt={`${project.title} — screenshot ${lightboxIndex + 1} of ${imageCount}`}
            onClick={(e) => e.stopPropagation()}
          />
          {imageCount > 1 && (
            <button
              type="button"
              className="lightbox-nav lightbox-next"
              aria-label="Next image"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
            >
              <i className="bi bi-chevron-right"></i>
            </button>
          )}
          {imageCount > 1 && (
            <div className="lightbox-counter">{lightboxIndex + 1} / {imageCount}</div>
          )}
        </div>
      )}
    </div>
  );
}

export default PortfolioDetails;
