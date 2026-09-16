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
      I am a data analyst and software engineer with 3+ years of experience
      turning complex, multi-source data into actionable product and
      business insights. At beU Delivery I built self-hosted and Tableau
      dashboards used by dozens of daily users and automated Python
      reporting pipelines that save hours of manual work per department each
      week. I work fluently across SQL, Python, Tableau, Power BI,
      Metabase, and BigQuery, and bring the same data-first thinking to
      full-stack product development and stakeholder communication.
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
