import React from 'react';

const Experience = () => (
  <section id="resume" className="block">
    <div className="section-heading">Experience</div>

    <div className="exp-item">
      <div className="exp-head">
        <h3>Product Manager</h3>
        <span className="exp-date">Jul 2026 – Present</span>
      </div>
      <p className="exp-org">beU Delivery — Addis Ababa</p>
      <ul>
        <li>Own product strategy across beU delivery's platforms, promoted into the role after building the company's core analytics infrastructure as a Data Analyst.</li>
        <li>Make product decisions grounded in data I built and trust myself, bridging engineering, operations, and business teams instead of relying on secondhand dashboards.</li>
        <li>Continue shipping dashboards and automation beyond the formal scope of the role when it makes reporting faster and clearer for the team.</li>
        <li>Lead end-to-end execution from technical pipelines to executive-level roadmaps.</li>
      </ul>
    </div>

    <div className="exp-item">
      <div className="exp-head">
        <h3>Data Analyst</h3>
        <span className="exp-date">Feb 2025 – Jul 2026</span>
      </div>
      <p className="exp-org">beU Delivery — Addis Ababa</p>
      <ul>
        <li>Architected a cross-departmental Tableau dashboard ecosystem delivering near-real-time insights to 32+ users across all business units, enabling daily product and operational decisions.</li>
        <li>Engineered automated reporting pipelines using Python and Streamlit, eliminating 5+ hours of manual work per department per week and providing 24/7 access to live data.</li>
        <li>Designed and deployed 9+ scalable analytics solutions covering logistics (driver tracking, risk zones), payments (refund detection), and business development (cancellation intelligence).</li>
        <li>Wrote and optimized SQL queries to extract, clean, and transform large transactional datasets — directly informing KPI tracking and business development strategy.</li>
        <li>Led end-to-end Tableau adoption cycle: feasibility assessment, stakeholder alignment, license procurement, and self-serve analytics rollout.</li>
      </ul>
    </div>

    <div className="exp-item">
      <div className="exp-head">
        <h3>Python Code Reviewer &amp; AI Trainer (Contractor)</h3>
        <span className="exp-date">Dec 2024 – Jan 2025</span>
      </div>
      <p className="exp-org">Meta AI</p>
      <ul>
        <li>Reviewed and debugged Python code samples to identify errors, improve code quality, and contribute to training data for large language model development.</li>
        <li>Applied strong Python knowledge to evaluate code correctness, logic, and best practices, ensuring high-quality labeled data for AI model improvement.</li>
      </ul>
    </div>

    <div className="exp-item">
      <div className="exp-head">
        <h3>Data Analyst</h3>
        <span className="exp-date">Feb 2023 – Jan 2025</span>
      </div>
      <p className="exp-org">Zerihun Association — Addis Ababa</p>
      <ul>
        <li>Collected, cleaned, and analyzed data from digital surveys, CRM-equivalent systems, and field reports for large-scale workforce readiness programs serving NGO clients.</li>
        <li>Wrote MySQL and Python (Pandas) scripts to reconcile and transform large structured and open-text datasets, ensuring high data integrity across projects.</li>
        <li>Conducted user segmentation and cohort-style analysis on employment outcomes, translating findings into donor-ready reports and internal strategy recommendations.</li>
        <li>Designed and deployed 10+ advanced digital surveys via SurveyCTO; trained and supervised field data collection teams.</li>
        <li>Built Power BI dashboards with live data integration to enhance monitoring and evaluation (M&amp;E) efficiency.</li>
        <li>Led qualitative thematic analysis on employment barriers, synthesizing findings for donor reporting and internal strategic planning.</li>
      </ul>
    </div>

    <div className="resume-sub">Education</div>
    <div className="exp-item">
      <div className="exp-head">
        <h3>BSc, Software Engineering</h3>
        <span className="exp-date">2018 – 2022</span>
      </div>
      <p className="exp-org">Addis Ababa Science and Technology University</p>
    </div>

    <div className="resume-sub">Certifications</div>
    <div className="cert-item">
      <p>Tableau Fundamentals — Tableau eLearning</p>
    </div>
    <div className="cert-item">
      <p>CCNA: Enterprise Networking, Security, and Automation — Cisco</p>
    </div>
    <div className="cert-item">
      <p>Data Analysis with R Programming — Coursera</p>
    </div>
    <div className="cert-item">
      <p>Process Data from Dirty to Clean — Google &amp; Coursera</p>
    </div>
    <div className="cert-item">
      <p>Fundamentals of Digital Marketing — Google Digital Garage</p>
    </div>
    <div className="cert-item">
      <p>IDAAP Training — Mastercard Foundation &amp; Dereja</p>
    </div>
    <div className="cert-item">
      <p>ACPC — Extreme Programmers</p>
    </div>

    <div className="resume-sub">Leadership &amp; Volunteering</div>
    <div className="exp-item">
      <div className="exp-head">
        <h3>Secretary &amp; Fundraising Director</h3>
        <span className="exp-date">2024 – Present</span>
      </div>
      <p className="exp-org">Rotaract Club of Lewet</p>
      <ul>
        <li>Lead structured reporting and documentation processes to support board decision-making and member accountability.</li>
        <li>Direct strategic fundraising and resource mobilization efforts for community projects.</li>
      </ul>
    </div>
    <div className="exp-item">
      <div className="exp-head">
        <h3>Soft Skills Trainer</h3>
        <span className="exp-date">Guest session</span>
      </div>
      <p className="exp-org">Addis Ababa University — in collaboration with YeBen Endowment Fund</p>
      <ul>
        <li>Delivered a soft-skills training session (communication, adaptability, emotional intelligence) to university students, in partnership with YeBen Endowment Fund.</li>
      </ul>
    </div>

    <div className="resume-sub">Projects</div>
    <div className="exp-item">
      <div className="exp-head">
        <h3>Full-Stack Developer — YebenFund</h3>
        <span className="exp-date">2024 – Present · yebenfund.org</span>
      </div>
      <ul>
        <li>Built and launched a full website from scratch end-to-end, handling all development independently.</li>
        <li>Developed a companion mobile app in Flutter/Dart and managed the full product lifecycle.</li>
      </ul>
    </div>
  </section>
);

export default Experience;
