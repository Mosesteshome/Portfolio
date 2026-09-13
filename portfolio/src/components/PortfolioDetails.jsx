import React from 'react';
import { useParams, Link } from 'react-router-dom';
import './assets/styles/main.css';
import my_profile_img from './assets/img/my-profile-img.jpg';
import RHISN1 from './assets/img/portfolio/RHISNproject/1.png';
import RHISN2 from './assets/img/portfolio/RHISNproject/2.png';
import RHISN3 from './assets/img/portfolio/RHISNproject/3.png';
import RHISN4 from './assets/img/portfolio/RHISNproject/4.png';
import RHISN5 from './assets/img/portfolio/RHISNproject/5.png';
import website from './assets/img/portfolio/website-portfolio.png';
import streamlitMockup from './assets/img/portfolio/Streamlit/streamlit-mockup.png';
import streamlitOverview from './assets/img/portfolio/Streamlit/streamlit-overview.png';
import streamlitDetail from './assets/img/portfolio/Streamlit/streamlit-detail.png';
import flaskMockup from './assets/img/portfolio/beu-ops-dashboard/flask-mockup.png';
import flaskTrend from './assets/img/portfolio/beu-ops-dashboard/flask-trend.png';
import flaskReports from './assets/img/portfolio/beu-ops-dashboard/flask-reports.png';
import beuWebsiteReal from './assets/img/portfolio/beu-website/beu-website-real.png';
import tableau1 from './assets/img/portfolio/tableau/tableau-1.png';
import tableau2 from './assets/img/portfolio/tableau/tableau-2.png';
import yebenfund from './assets/img/portfolio/yebenfund.png';
import gametracker1 from './assets/img/portfolio/game-tracker/1.png';
import gametracker2 from './assets/img/portfolio/game-tracker/2.png';
import gametracker3 from './assets/img/portfolio/game-tracker/3.png';

function PortfolioDetails() {
  const { id } = useParams();

  const projectDetails = {
    1: {
      title: 'Workforce Readiness Survey Dashboard',
      category: 'Power BI · M&E Analytics',
      role: 'Data Analyst — Zerihun Association',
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
      tools: ['Python', 'Streamlit', 'SQL (read replica)'],
      overview:
        'A broad, self-serve Streamlit reporting tool — 60+ parameterized report views spanning order cancellations, driver availability and ratings, delivery-timing SLAs, CRM/call-center activity, and payments across multiple channels (Telebirr, cards, mobile money, POS) — part of the analytics foundation now used by 32+ people daily at beU Delivery.',
      challenge:
        'Every department kept asking one-off questions against the same production data — a specific order’s timeline, a driver’s availability gap, a campaign’s signups, a payment channel’s cancellation rate — and each one used to mean a new manual SQL query.',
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
      role: 'Data Analyst → Product Manager — beU Delivery',
      timeframe: '2026',
      tools: ['Flask 3', 'SQLAlchemy / PyMySQL', 'Jinja', 'ECharts', 'cPanel / Passenger WSGI'],
      overview:
        'A second-generation internal admin/reporting tool: daily KPIs, a 2-year trend view, and live-recomputed department-level insights (Business Developer, Logistics, Marketing, Call Center/CRM, Cash Allocators, Finance, Quality & Risk), plus a large on-demand reports catalog — all running against a read-only replica of the production database.',
      challenge:
        'The Streamlit tool worked, but as more departments came on board it needed a faster, cache-first architecture that could serve everyone from one place on ordinary shared hosting, without hammering the production database on every page load.',
      solution:
        'I built a Flask app with hand-written SQL per department (no ORM models), server-rendered Jinja templates, and ECharts for charts. Almost every page reads from a JSON cache written by a nightly refresh job rather than querying live; a small, deliberate set of pages query live where freshness matters more than speed. Deployed on shared cPanel hosting via Passenger WSGI, with cron-driven refresh and an automatic retry job if the nightly run fails.',
      impact: [
        'Consolidated department-level reporting into a single faster internal tool.',
        'Cache-first design keeps every page fast without adding load to production.',
        'Documented architecture (README, codebase walkthrough, refresh-architecture notes) for easy handoff.',
      ],
      images: [flaskMockup, flaskTrend, flaskReports],
      imagesNote: 'Illustrative mockups with placeholder data — not real production screenshots.',
    },
    7: {
      title: 'beU Delivery — Marketing Website',
      category: 'Next.js · TypeScript · Tailwind',
      role: 'Full-Stack Developer (Solo)',
      timeframe: '2026',
      tools: ['Next.js (App Router, static export)', 'TypeScript', 'Tailwind CSS v4', 'npm workspaces'],
      url: 'https://beudelivery.com',
      overview:
        'The live public marketing site for beU delivery — food, grocery, parcel, and pharmacy delivery in Addis Ababa — built as a fast static site and structured as the foundation for a future dynamic ordering platform.',
      challenge:
        'The company needed a fast, SEO/AEO-ready public site that could run on ordinary shared hosting with no Node runtime, plus working Partner and Contact forms without standing up a backend.',
      solution:
        'I built a statically-exported Next.js site in an npm-workspaces monorepo (a shared TypeScript domain-types package, a reserved slot for a future ordering API), with schema.org structured data, sitemap/robots, and Open Graph metadata for SEO, plus an asset-optimization script for images. Forms deliver by email and by a lightweight PHP-to-Telegram forwarder, split into a sender file and a secrets file so the host’s malware scanner doesn’t flag the token.',
      impact: [
        'Gave the company a fast, cheaply-hosted public presence with no server to maintain.',
        'SEO/structured-data setup makes the site directly readable by search engines and AI crawlers.',
        'Laid the groundwork (shared types, reserved API app) for a future dynamic ordering backend.',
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
      title: 'Tableau Dashboard Ecosystem',
      category: 'Tableau',
      role: 'Tableau-Certified — practice portfolio + beU Delivery',
      timeframe: '2025 – 2026',
      tools: ['Tableau Desktop', 'LOD expressions', 'Parameters', 'Dashboard actions'],
      overview:
        'Five self-contained Tableau workbooks — restaurant operations, national retail performance, geography, sports analytics, and macroeconomics — each built from raw data with no starter template, to demonstrate that the underlying analytical skill transfers across domains. This is the same skill set behind the cross-departmental Tableau dashboard ecosystem I built at beU Delivery, used by 32+ people daily.',
      challenge:
        'Showing dashboard skill usually means either reusing one familiar dataset or hiding behind a company’s confidential data. Neither actually proves the skill transfers.',
      solution:
        'I built one consistent design system across five unrelated domains: a restaurant-operations dashboard with a live what-if price simulator, a national-retail dashboard with parameter-driven regional maps and Pareto customer segmentation, a geography explorer built on a raw world-cities table with no official indicator series, a 154-year sports-history dashboard, and a global-economic-indicators dashboard — using LOD expressions, running/cumulative table calculations, and dashboard actions throughout.',
      impact: [
        'On the restaurant dashboard, the cost-structure view surfaced a concrete, dollar-quantified finding: 41 of 55 "Other Cash Out" entries (74.5%) were tagged "Uncategorized," totaling $129,915 in unclassified spend — flagged directly on the dashboard as an owner-review callout, not buried in a footnote.',
        'At beU Delivery, the same skill set built a Tableau ecosystem now used by 32+ daily users across all business units.',
      ],
      images: [tableau1, tableau2],
      imagesNote: "Stylized representative mockups, not exports from the actual workbooks — this environment can't render .twbx files to images, so layouts and data here are illustrative of the workbooks' real content (see the write-up), not literal screenshots.",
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
        'A small gaming shop needed to track two revenue streams — per-console play time across 5 PlayStations and snack sales — on cheap phones with unreliable internet, without paying for POS hardware or a database. It had to keep working fully offline, sync across every counter device to one shared source of truth, and never double-count a sale. The owner also needed private access to the numbers that could not be bypassed by inspecting the code.',
      solution:
        'I built a two-tier single-page app. The open staff view shows 5 console cards with live countdown timers, progress bars, an audio alarm and counting-up overtime when a session expires, back-to-back sessions that accumulate into one visit, and split-payment collection with live balance validation — plus a snack-sale panel. The PIN-protected owner dashboard pulls its PIN live from a Google Sheet cell (never stored in the app, so login requires being online) and shows revenue metrics, a by-payment-method breakdown, a sessions-per-console chart, a filterable visit log, item management, date filtering, and CSV export. Every action saves to localStorage first, then a retry-on-reconnect sync queue pushes it to Google Sheets via an Apps Script backend; unique per-record UIDs and a guarded flush make syncing idempotent so no row is ever duplicated. A service worker caches the app shell for offline install while always letting sync calls reach the network.',
      impact: [
        'Replaced manual paper tracking with live per-console timing, split-payment collection, and automatic daily totals.',
        'Works fully offline and installs to a phone home screen, syncing every counter device to one shared Google Sheet.',
        'Idempotent UID-based sync eliminated a real duplicate-row bug, keeping owner revenue numbers trustworthy at near-zero running cost.',
      ],
      images: [gametracker1, gametracker2, gametracker3],
    },
    // Add more project details as needed
  };

  const project = projectDetails[id];

  if (!project) {
    return (
      <div className="portfolio-details-page">
        <header id="header" className="header dark-background d-flex flex-column">
          <i className="header-toggle d-xl-none bi bi-list"></i>
          <div className="profile-img">
            <img src={my_profile_img} alt="Muse Teshome Dejene" className="img-fluid rounded-circle" />
          </div>
          <div className="logo d-flex align-items-center justify-content-center">
            <h1 className="sitename">Muse Teshome</h1>
          </div>
          {/* <div className="social-links text-center">
            <a href="#" className="twitter"><i className="bi bi-twitter"></i></a>
            <a href="#" className="facebook"><i className="bi bi-facebook"></i></a>
            <a href="#" className="instagram"><i className="bi bi-instagram"></i></a>
            <a href="#" className="google-plus"><i className="bi bi-skype"></i></a>
            <a href="#" className="linkedin"><i className="bi bi-linkedin"></i></a>
          </div> */}
          <nav id="navmenu" className="navmenu">
            <ul>
              <li><Link to="/" className="active"><i className="bi bi-house navicon"></i> Home</Link></li>
              <li><Link to="/#about"><i className="bi bi-person navicon"></i> About</Link></li>
              <li><Link to="/#resume"><i className="bi bi-file-earmark-text navicon"></i> Resume</Link></li>
              <li><Link to="/#portfolio"><i className="bi bi-images navicon"></i> Portfolio</Link></li>
              <li><Link to="/#services"><i className="bi bi-hdd-stack navicon"></i> Services</Link></li>
              <li><Link to="/#contact"><i className="bi bi-envelope navicon"></i> Contact</Link></li>
            </ul>
          </nav>
        </header>
        <main className="main">
          <div className="page-title dark-background">
            <h1>Project Not Found</h1>
          </div>
          <section id="portfolio-details" className="portfolio-details section">
            <div className="container" data-aos="fade-up" data-aos-delay="100">
              <p>The project you are looking for does not exist.</p>
            </div>
          </section>
        </main>
        <footer id="footer" className="footer position-relative light-background">
          {/* ...existing code... */}
        </footer>
      </div>
    );
  }

  return (
    <div className="portfolio-details-page">
      <header id="header" className="header dark-background d-flex flex-column">
        <i className="header-toggle d-xl-none bi bi-list"></i>
        <div className="profile-img">
          <img src={my_profile_img} alt="Muse Teshome Dejene" className="img-fluid rounded-circle" />
        </div>
        <div className="logo d-flex align-items-center justify-content-center">
          <h1 className="sitename">Muse Teshome</h1>
        </div>
        {/* <div className="social-links text-center">
          <a href="#" className="twitter"><i className="bi bi-twitter"></i></a>
          <a href="#" className="facebook"><i className="bi bi-facebook"></i></a>
          <a href="#" className="instagram"><i className="bi bi-instagram"></i></a>
          <a href="#" className="google-plus"><i className="bi bi-skype"></i></a>
          <a href="#" className="linkedin"><i className="bi bi-linkedin"></i></a>
        </div> */}
        <nav id="navmenu" className="navmenu">
          <ul>
            <li><Link to="/" className="active"><i className="bi bi-house navicon"></i> Home</Link></li>
            <li><Link to="/#about"><i className="bi bi-person navicon"></i> About</Link></li>
            <li><Link to="/#resume"><i className="bi bi-file-earmark-text navicon"></i> Resume</Link></li>
            <li><Link to="/#portfolio"><i className="bi bi-images navicon"></i> Portfolio</Link></li>
            <li><Link to="/#services"><i className="bi bi-hdd-stack navicon"></i> Services</Link></li>
            <li><Link to="/#contact"><i className="bi bi-envelope navicon"></i> Contact</Link></li>
          </ul>
        </nav>
      </header>
      <main className="main">
        <div className="page-title dark-background">
          <h1>{project.title}</h1>
        </div>
        <section id="portfolio-details" className="portfolio-details section">
          <div className="container" data-aos="fade-up" data-aos-delay="100">
            <div className="row gy-4">
              {project.images.length > 0 && (
                <div className="col-lg-8">
                  <div className="portfolio-details-slider">
                    {project.images.map((image, index) => (
                      <img key={index} src={image} alt={`${project.title} — screenshot ${index + 1}`} className="img-fluid" loading={index === 0 ? 'eager' : 'lazy'} />
                    ))}
                  </div>
                  {project.imagesNote && <p className="images-note"><em>{project.imagesNote}</em></p>}
                </div>
              )}
              <div className={project.images.length > 0 ? 'col-lg-4' : 'col-lg-8 mx-auto'}>
                <div className="portfolio-info" data-aos="fade-up" data-aos-delay="200">
                  <h3>Project Information</h3>
                  <ul>
                    <li><strong>Category</strong>: {project.category}</li>
                    {project.role && <li><strong>Role</strong>: {project.role}</li>}
                    {project.timeframe && <li><strong>Timeframe</strong>: {project.timeframe}</li>}
                    {project.tools && <li><strong>Tools</strong>: {project.tools.join(', ')}</li>}
                    {project.url && (
                      <li>
                        <strong>Live Site</strong>:{' '}
                        <a href={project.url} target="_blank" rel="noopener noreferrer">
                          Visit <i className="bi bi-box-arrow-up-right"></i>
                        </a>
                      </li>
                    )}
                  </ul>
                </div>
                <div className="portfolio-description" data-aos="fade-up" data-aos-delay="300">
                  <h2>{project.title}</h2>
                  <p>{project.overview}</p>
                  {project.challenge && (
                    <>
                      <h4>The Challenge</h4>
                      <p>{project.challenge}</p>
                    </>
                  )}
                  {project.solution && (
                    <>
                      <h4>What I Built</h4>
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
          </div>
        </section>
      </main>
      <footer id="footer" className="footer position-relative light-background">
        {/* ...existing code... */}
      </footer>
    </div>
  );
}

export default PortfolioDetails;




