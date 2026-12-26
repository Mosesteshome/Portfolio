import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import RHISN1 from './assets/img/portfolio/RHISNproject/1.webp';
import website from './assets/img/portfolio/website-portfolio.webp';
import streamlitMockup from './assets/img/portfolio/Streamlit/streamlit-mockup.png';
import flaskOverview from './assets/img/portfolio/beu-ops-dashboard/1-overview-trend.png';
import beuWebsiteReal from './assets/img/portfolio/beu-website/beu-website-real.webp';
import restaurant1 from './assets/img/portfolio/tableau/restaurant/1-sales-pulse.webp';
import retail1 from './assets/img/portfolio/tableau/retail/1-sales-regional.webp';
import geo1 from './assets/img/portfolio/tableau/geography/1-regional-indicator-explorer.webp';
import sports1 from './assets/img/portfolio/tableau/sports/1-league-performance.webp';
import econ1 from './assets/img/portfolio/tableau/economic/1-economic-indicator-analysis.webp';
import yebenfund from './assets/img/portfolio/yebenfund.webp';
import gametracker1 from './assets/img/portfolio/game-tracker/1.png';
import beuRelaunch from './assets/img/portfolio/beu-app-relaunch/timeline.webp';

const projects = [
  {
    id: 15,
    title: 'beU 3.0 — Customer App Relaunch',
    cat: 'Product Management · Mobile App',
    desc: 'Led a full rebuild of the customer app for a 500,000+ download delivery platform, from wireframes to a staged iOS and Android release in about five months.',
    filter: 'product',
    img: beuRelaunch,
    alt: 'Product timeline of the beU 3.0 customer app relaunch led by Muse Teshome',
  },
  {
    id: 1,
    title: 'Workforce Readiness Dashboard',
    cat: 'Power BI · M&E Analytics',
    desc: 'Interactive Power BI reporting system tracking employment outcomes across a multi-site NGO workforce program.',
    filter: 'dashboard',
    img: RHISN1,
    alt: 'Power BI dashboard built by Muse Teshome',
  },
  {
    id: 3,
    title: 'Portfolio Website',
    cat: 'Website Project',
    desc: 'This site — a fast, SEO-ready personal portfolio designed and built from scratch in React.',
    filter: 'website',
    img: website,
    alt: 'Portfolio website project by Muse Teshome',
  },
  {
    id: 4,
    title: 'YeBen Endowment Fund',
    cat: 'Full-Stack Web',
    desc: 'Full web platform and companion Flutter mobile app for a nonprofit helping Ethiopian college students, built and launched solo.',
    filter: 'website',
    img: yebenfund,
    alt: 'YeBen Endowment Fund website and mobile app built by Muse Teshome',
  },
  {
    id: 5,
    title: 'PS House Tracker',
    cat: 'Progressive Web App · JS',
    desc: 'Offline-first PWA that runs console rentals, snack sales, and a PIN-protected revenue dashboard for a gaming lounge.',
    filter: 'website',
    img: gametracker1,
    alt: 'PS House PlayStation lounge management system built by Muse Teshome',
  },
  {
    id: 2,
    title: 'beU Delivery Streamlit Dashboard',
    cat: 'Python · SQL · Streamlit',
    desc: 'Self-serve Streamlit reporting tool with 60+ report views across operations, logistics, support, and payments.',
    filter: 'dashboard',
    filter2: 'python',
    img: streamlitMockup,
    alt: 'Illustrative mockup of the Streamlit reporting dashboard built by Muse Teshome (sample data)',
  },
  {
    id: 6,
    title: 'beU Ops Dashboard (Flask)',
    cat: 'Python · Flask · SQL · ECharts',
    desc: 'In-house operations platform: 8 department dashboards, a finance suite, shift scheduler and watchlist, replacing paid BI licences.',
    filter: 'dashboard',
    filter2: 'python',
    img: flaskOverview,
    alt: 'Illustrative mockup of the Flask ops reporting dashboard built by Muse Teshome (sample data)',
  },
  {
    id: 7,
    title: 'beU Delivery — Marketing Website',
    cat: 'Next.js · TypeScript · Tailwind',
    desc: 'The live public marketing site for beU delivery, built as a fast statically-exported Next.js site.',
    filter: 'website',
    img: beuWebsiteReal,
    alt: 'beU delivery marketing website built by Muse Teshome',
  },
  {
    id: 8,
    title: 'Bank SMS Parser',
    cat: 'Python',
    desc: 'Python pipeline turning bank and mobile-money SMS into clean spreadsheets, with missing-transaction detection.',
    filter: 'python',
    icon: 'bi-bank',
  },
  {
    id: 9,
    title: 'WhatsApp Campaign Sender',
    cat: 'Python',
    desc: 'Reusable Python tool for sending personalized WhatsApp messages, with optional mail-merge images, to a CSV list.',
    filter: 'python',
    icon: 'bi-whatsapp',
  },
  {
    id: 10,
    title: 'Tableau — Restaurant Operations',
    cat: 'Tableau',
    desc: 'Three-dashboard workbook covering day-to-day sales health, menu profitability, and cost structure.',
    filter: 'dashboard',
    img: restaurant1,
    alt: 'Tableau restaurant operations dashboard built by Muse Teshome',
  },
  {
    id: 11,
    title: 'Tableau — National Retail Performance',
    cat: 'Tableau',
    desc: 'Three-dashboard workbook covering regional sales performance, customer segmentation, and forecasting.',
    filter: 'dashboard',
    img: retail1,
    alt: 'Tableau national retail performance dashboard built by Muse Teshome',
  },
  {
    id: 12,
    title: 'Tableau — Geography Explorer',
    cat: 'Tableau',
    desc: 'Geographic analytics dashboard mapping 236 countries and 34,021 cities from a raw world-cities table.',
    filter: 'dashboard',
    img: geo1,
    alt: 'Tableau geography explorer dashboard built by Muse Teshome',
  },
  {
    id: 13,
    title: 'Tableau — Sports Analytics',
    cat: 'Tableau',
    desc: '154 years of England football results analyzed across league performance, opponent clustering, and a season story.',
    filter: 'dashboard',
    img: sports1,
    alt: 'Tableau sports analytics dashboard built by Muse Teshome',
  },
  {
    id: 14,
    title: 'Tableau — Global Economic Indicators',
    cat: 'Tableau',
    desc: 'Gapminder-style economic dashboard spanning 142 countries and 5 continents, 1952–2007.',
    filter: 'dashboard',
    img: econ1,
    alt: 'Tableau global economic indicators dashboard built by Muse Teshome',
  },
];

const filters = [
  { key: 'all', label: 'All' },
  { key: 'product', label: 'Product' },
  { key: 'dashboard', label: 'Dashboard' },
  { key: 'website', label: 'Website' },
  { key: 'python', label: 'Python' },
];

const Projects = () => {
  const [active, setActive] = useState('all');

  const visible = projects.filter(
    (p) => active === 'all' || p.filter === active || p.filter2 === active
  );

  return (
    <section id="portfolio" className="block">
      <div className="section-heading">Projects</div>
      <div className="project-filters">
        {filters.map((f) => (
          <button
            key={f.key}
            type="button"
            className={active === f.key ? 'active' : ''}
            onClick={() => setActive(f.key)}
          >
            {f.label}
          </button>
        ))}
      </div>
      <div className="project-list">
        {visible.map((p) => (
          <Link to={`/portfolio-details/${p.id}`} className="project-row" key={p.id}>
            <div className={p.img ? 'thumb' : 'thumb icon-tile'}>
              {p.img ? <img src={p.img} alt={p.alt} loading="lazy" /> : <i className={`bi ${p.icon}`}></i>}
            </div>
            <div className="info">
              <h3>{p.title}</h3>
              <p className="project-cat">{p.cat}</p>
              <p className="project-desc">{p.desc}</p>
              <span className="row-cta">View project <i className="bi bi-arrow-right"></i></span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default Projects;
