
import React from 'react';

const ResumeSection = () => (
  <section id="resume" className="resume section">
    <div className="container section-title" data-aos="fade-up">
      <h2>Resume</h2>
    </div>
    <div className="container">
      <div className="row">
        <div className="col-lg-6" data-aos="fade-up" data-aos-delay="100">
          <h3 className="resume-title">Summary</h3>
          <div className="resume-item pb-0">
            <h4>Muse Teshome</h4>
            <p>
              <em>
                Data Analyst &amp; Software Engineer with 3+ years of experience
                transforming complex, multi-source data into actionable product
                and business insights. Proficient in SQL (MySQL, PostgreSQL),
                Python, and data visualization tools including Tableau, Power
                BI, and Metabase. Proven track record of building real-time
                dashboards, automating reporting pipelines, and conducting
                cohort and retention analysis in fast-paced tech and NGO
                environments. Experienced in Python-based AI training
                workflows, full-stack web and mobile product development, and
                stakeholder-facing presentations.
              </em>
            </p>
          </div>
          <h3 className="resume-title">Education</h3>
          <div className="resume-item">
            <h4>BSc, Software Engineering</h4>
            <h5>2018 - 2022</h5>
            <p><em>Addis Ababa Science and Technology University</em></p>
          </div>
          <h3 className="resume-title">Skills</h3>
          <div className="resume-item">
            <p><em>SQL &amp; Databases: MySQL, PostgreSQL — complex queries, optimization, large dataset transformation, ETL pipelines</em></p>
            <p><em>Data Visualization: Tableau (Certified), Power BI, Metabase, Streamlit</em></p>
            <p><em>Python &amp; AI: Pandas, NumPy, Streamlit; Python code review for AI model training</em></p>
            <p><em>Cloud &amp; Big Data: BigQuery, cloud-based data pipelines and live integration</em></p>
            <p><em>Programming &amp; Frameworks: Python, JavaScript / React, Flutter / Dart, R, Stata</em></p>
            <p><em>Product &amp; User Analytics: KPI monitoring, cohort analysis, retention studies, A/B testing</em></p>
            <p><em>Field Research &amp; M&amp;E: SurveyCTO deployment, enumerator training, mixed-methods analysis</em></p>
            <p><em>Tools: Notion, Google Workspace, Airtable, Advanced Excel, Advanced PowerPoint</em></p>
          </div>
          <h3 className="resume-title">Certifications</h3>
          <div className="resume-item">
            <p><em>Tableau Fundamentals — Tableau eLearning</em></p>
            <p><em>Process Data from Dirty to Clean — Google &amp; Coursera</em></p>
            <p><em>Fundamentals of Digital Marketing — Google Digital Garage</em></p>
            <p><em>IDAAP Training — Mastercard Foundation &amp; Dereja</em></p>
            <p><em>ACPC — Extreme Programmers</em></p>
          </div>
          <h3 className="resume-title">Leadership &amp; Volunteering</h3>
          <div className="resume-item">
            <h4>Secretary &amp; Fundraising Director</h4>
            <h5>2024 - Present</h5>
            <p><em>Rotaract Club of Lewet</em></p>
            <ul>
              <li>Lead structured reporting and documentation processes to support board decision-making and member accountability.</li>
              <li>Direct strategic fundraising and resource mobilization efforts for community projects.</li>
            </ul>
          </div>
        </div>
        <div className="col-lg-6" data-aos="fade-up" data-aos-delay="200">
          <h3 className="resume-title">Professional Experience</h3>
          <div className="resume-item">
            <h4>Data Analyst</h4>
            <h5>Feb 2025 - Present</h5>
            <p><em>beU Delivery — Addis Ababa</em></p>
            <ul>
              <li>Architected a cross-departmental Tableau dashboard ecosystem delivering near-real-time insights to 32+ users across all business units, enabling daily product and operational decisions.</li>
              <li>Engineered automated reporting pipelines using Python and Streamlit, eliminating 5+ hours of manual work per department per week and providing 24/7 access to live data.</li>
              <li>Designed and deployed 9+ scalable analytics solutions covering logistics (driver tracking, risk zones), payments (refund detection), and business development (cancellation intelligence).</li>
              <li>Wrote and optimized SQL queries to extract, clean, and transform large transactional datasets — directly informing KPI tracking and business development strategy.</li>
              <li>Led end-to-end Tableau adoption cycle: feasibility assessment, stakeholder alignment, license procurement, and self-serve analytics rollout.</li>
            </ul>
          </div>
          <div className="resume-item">
            <h4>Python Code Reviewer &amp; AI Trainer (Contractor)</h4>
            <h5>Dec 2024 - Jan 2025</h5>
            <p><em>Meta AI</em></p>
            <ul>
              <li>Reviewed and debugged Python code samples to identify errors, improve code quality, and contribute to training data for large language model development.</li>
              <li>Applied strong Python knowledge to evaluate code correctness, logic, and best practices, ensuring high-quality labeled data for AI model improvement.</li>
            </ul>
          </div>
          <div className="resume-item">
            <h4>Data Analyst</h4>
            <h5>Feb 2023 - Jan 2025</h5>
            <p><em>Zerihun Association — Addis Ababa</em></p>
            <ul>
              <li>Collected, cleaned, and analyzed data from digital surveys, CRM-equivalent systems, and field reports for large-scale workforce readiness programs serving NGO clients.</li>
              <li>Wrote MySQL and Python (Pandas) scripts to reconcile and transform large structured and open-text datasets, ensuring high data integrity across projects.</li>
              <li>Conducted user segmentation and cohort-style analysis on employment outcomes, translating findings into donor-ready reports and internal strategy recommendations.</li>
              <li>Designed and deployed 10+ advanced digital surveys via SurveyCTO; trained and supervised field data collection teams.</li>
              <li>Built Power BI dashboards with live data integration to enhance monitoring and evaluation (M&E) efficiency.</li>
              <li>Led qualitative thematic analysis on employment barriers, synthesizing findings for donor reporting and internal strategic planning.</li>
            </ul>
          </div>
          <h3 className="resume-title">Projects</h3>
          <div className="resume-item">
            <h4>Full-Stack Developer — YebenFund</h4>
            <h5>2024 - Present · yebenfund.org</h5>
            <ul>
              <li>Built and launched a full website from scratch end-to-end, handling all development independently.</li>
              <li>Developed a companion mobile app in Flutter/Dart and managed the full product lifecycle.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default ResumeSection;
