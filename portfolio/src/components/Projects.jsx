import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import RHISN1 from './assets/img/portfolio/RHISNproject/1.png';
import website from './assets/img/portfolio/website-portfolio.png';
import streamlitMockup from './assets/img/portfolio/Streamlit/streamlit-mockup.png';
import flaskOverview from './assets/img/portfolio/beu-ops-dashboard/1-overview-trend.png';
import beuWebsiteReal from './assets/img/portfolio/beu-website/beu-website-real.png';
import restaurant1 from './assets/img/portfolio/tableau/restaurant/1-sales-pulse.png';
import retail1 from './assets/img/portfolio/tableau/retail/1-sales-regional.png';
import geo1 from './assets/img/portfolio/tableau/geography/1-regional-indicator-explorer.png';
import sports1 from './assets/img/portfolio/tableau/sports/1-league-performance.png';
import econ1 from './assets/img/portfolio/tableau/economic/1-economic-indicator-analysis.png';
import yebenfund from './assets/img/portfolio/yebenfund.png';
import gametracker1 from './assets/img/portfolio/game-tracker/1.png';

const projects = [
  { id: 1, title: 'Workforce Readiness Dashboard', cat: 'Power BI · M&E Analytics', filter: 'dashboard', img: RHISN1, alt: 'Power BI dashboard built by Muse Teshome' },
  { id: 3, title: 'Portfolio Website', cat: 'Website Project', filter: 'website', img: website, alt: 'Portfolio website project by Muse Teshome' },
  { id: 4, title: 'YeBen Endowment Fund', cat: 'Full-Stack Web', filter: 'website', img: yebenfund, alt: 'YeBen Endowment Fund website and mobile app built by Muse Teshome' },
  { id: 5, title: 'PS House Tracker', cat: 'Progressive Web App · JS', filter: 'website', img: gametracker1, alt: 'PS House PlayStation lounge management system built by Muse Teshome' },
  { id: 2, title: 'beU Delivery Streamlit Dashboard', cat: 'Python · SQL · Streamlit', filter: 'dashboard', filter2: 'python', img: streamlitMockup, alt: 'Illustrative mockup of the Streamlit reporting dashboard built by Muse Teshome (sample data)' },
  { id: 6, title: 'beU Ops Dashboard (Flask)', cat: 'Python · Flask · SQL · ECharts', filter: 'dashboard', filter2: 'python', img: flaskOverview, alt: 'Illustrative mockup of the Flask ops reporting dashboard built by Muse Teshome (sample data)' },
  { id: 7, title: 'beU Delivery — Marketing Website', cat: 'Next.js · TypeScript · Tailwind', filter: 'website', img: beuWebsiteReal, alt: 'beU delivery marketing website built by Muse Teshome' },
  { id: 8, title: 'Bank SMS Parser', cat: 'Python', filter: 'python', icon: 'bi-bank' },
  { id: 9, title: 'WhatsApp Campaign Sender', cat: 'Python', filter: 'python', icon: 'bi-whatsapp' },
  { id: 10, title: 'Tableau — Restaurant Operations', cat: 'Tableau', filter: 'dashboard', img: restaurant1, alt: 'Tableau restaurant operations dashboard built by Muse Teshome' },
  { id: 11, title: 'Tableau — National Retail Performance', cat: 'Tableau', filter: 'dashboard', img: retail1, alt: 'Tableau national retail performance dashboard built by Muse Teshome' },
  { id: 12, title: 'Tableau — Geography Explorer', cat: 'Tableau', filter: 'dashboard', img: geo1, alt: 'Tableau geography explorer dashboard built by Muse Teshome' },
  { id: 13, title: 'Tableau — Sports Analytics', cat: 'Tableau', filter: 'dashboard', img: sports1, alt: 'Tableau sports analytics dashboard built by Muse Teshome' },
  { id: 14, title: 'Tableau — Global Economic Indicators', cat: 'Tableau', filter: 'dashboard', img: econ1, alt: 'Tableau global economic indicators dashboard built by Muse Teshome' },
];

const filters = [
  { key: 'all', label: 'All' },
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
      <div>
        {visible.map((p) => (
          <div className="project-row" key={p.id}>
            <Link to={`/portfolio-details/${p.id}`} style={{ display: 'flex', gap: 16, alignItems: 'center', flex: 1, minWidth: 0 }}>
              <div className={p.img ? 'thumb' : 'thumb icon-tile'}>
                {p.img ? <img src={p.img} alt={p.alt} loading="lazy" /> : <i className={`bi ${p.icon}`}></i>}
              </div>
              <div className="info">
                <h3>{p.title}</h3>
                <p className="project-cat">{p.cat}</p>
              </div>
              <span className="arrow"><i className="bi bi-arrow-right"></i></span>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
