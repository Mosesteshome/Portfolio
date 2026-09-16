import React from 'react';

const skillGroups = [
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
      I take on whatever a tech product needs — managing the roadmap,
      building the website or system, or doing the data analysis that
      tells you whether it's working. At beU Delivery I built the
      analytics foundation the company runs on — a Tableau dashboard
      ecosystem and automated Python reporting pipelines used by dozens of
      daily users — and was promoted into Product Management there as a
      result. Outside of that I ship full-stack web and mobile products
      solo, end to end: a nonprofit's website and companion app, a
      point-of-sale-style system for a local business, internal dashboards
      that replace paid software. I work fluently across SQL, Python,
      Tableau, Power BI, Metabase, BigQuery, React, and Flutter — I'd
      rather be the person who can pick up whichever piece is missing
      than the person who only does one thing.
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
