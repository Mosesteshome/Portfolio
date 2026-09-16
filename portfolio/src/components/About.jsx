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
      I'm a Product Manager who came up through data analytics — which means
      I don't just read dashboards, I know how they're built, what they
      hide, and when to question them. At beU Delivery I built the
      analytics foundation the company runs on — a Tableau dashboard
      ecosystem and automated Python reporting pipelines used by dozens of
      daily users — and was promoted into Product Management there as a
      result. I make product decisions grounded in data I trust because I
      built the pipelines myself, and I work fluently across SQL, Python,
      Tableau, Power BI, Metabase, and BigQuery, bringing that same
      data-first thinking to full-stack product development and
      stakeholder communication.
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
