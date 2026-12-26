import React from 'react';

const skillGroups = [
  ['Product Management', 'Roadmaps, PRD/TRD, release planning, user research, test planning, payment and partner integrations'],
  ['Design & Testing', 'Figma (design systems, app screens), Playwright test automation, go-live test packs'],
  ['SQL & Databases', 'MySQL, PostgreSQL — complex queries, optimization, ETL pipelines'],
  ['Data Visualization', 'Tableau (Certified), Power BI, Metabase, Streamlit'],
  ['Python & AI', 'Pandas, NumPy, Streamlit, Flask; Python code review for AI model training'],
  ['Cloud & Big Data', 'BigQuery, cloud-based data pipelines and live integration'],
  ['Programming & Frameworks', 'Python, JavaScript / React, Flutter / Dart, R, Stata'],
  ['Product & User Analytics', 'KPI monitoring, cohort analysis, retention studies, A/B testing'],
  ['Field Research & M&E', 'SurveyCTO deployment, enumerator training, mixed-methods analysis'],
  ['Tools', 'Notion, Google Workspace, Airtable, Advanced Excel, Advanced PowerPoint'],
];

const About = () => (
  <section id="about" className="block">
    <div className="section-heading">About</div>
    <p>
      I'm a Product Manager at beU Delivery, a food, grocery and courier
      delivery platform with 500,000+ app downloads. I joined as a data
      analyst, built the analytics the company runs on, and was promoted to
      lead product. Since then I've shipped a full rebuild of the customer app,
      built a new courier service (release pending), led payment integrations
      with Telebirr, Chapa, ArifPay, StarPay and M-Pesa, and run research with drivers on the
      ground.
    </p>
    <p>
      My background is software engineering, so I can write a PRD, test a
      release, design a screen in Figma or build an internal dashboard myself.
      Outside work I build full-stack web and mobile products end to end,
      including a nonprofit's website and companion app.
    </p>
    <div style={{ marginTop: 20 }}>
      {skillGroups.map(([cat, desc]) => (
        <div className="skill-group" key={cat}>
          <div className="skill-cat">{cat}</div>
          <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: 14 }}>{desc}</p>
        </div>
      ))}
    </div>
  </section>
);

export default About;
