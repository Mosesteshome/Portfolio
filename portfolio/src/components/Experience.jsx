import React from 'react';

const Experience = () => (
  <section id="resume" className="block">
    <div className="section-heading">Experience</div>

    <div className="exp-item">
      <div className="exp-head">
        <h3>Product Manager</h3>
        <span className="exp-date">May 2026 – Present</span>
      </div>
      <p className="exp-org">beU Delivery — Addis Ababa</p>
      <p className="exp-summary">
        Lead product for a food, grocery and courier delivery platform with <strong>500,000+ app downloads</strong>, across the customer app, rider app, restaurant tools and admin platform. Delivered <strong>120+ features, releases and fixes in 7 months</strong>.
      </p>
      <ul>
        <li>Shipped <strong>beU 3.0</strong>, a full rebuild of the customer app for iOS and Android, and built <strong>beU 3.1</strong>, which adds a courier service (release pending).</li>
        <li>Led payment integrations with Ethiopia's largest providers: the <strong>Telebirr mini app</strong> (launched), Chapa, ArifPay, StarPay and M-Pesa.</li>
        <li>Ran a <strong>platform-wide driver survey</strong> and field interviews to understand riders' day-to-day reality, shaping the rider app redesign.</li>
        <li>Owned release quality with a <strong>6,700+ check go-live test pack</strong>, mobile test cases and Playwright automation.</li>
        <li>Built the in-house <strong>operations dashboard</strong> covering 8 departments and finance, replacing paid BI licences.</li>
      </ul>
    </div>

    <div className="exp-item">
      <div className="exp-head">
        <h3>Data Analyst</h3>
        <span className="exp-date">Feb 2026 – Apr 2026</span>
      </div>
      <p className="exp-org">beU Delivery — Addis Ababa</p>
      <ul>
        <li>Promoted from Junior Data Analyst after 13 months, based on measurable impact on business operations.</li>
        <li>Led end-to-end Tableau adoption cycle: feasibility assessment, stakeholder alignment, license procurement, and self-serve analytics rollout.</li>
        <li>Maintained executive and operational KPI dashboards and delivered monthly business performance reports to department heads.</li>
      </ul>
    </div>

    <div className="exp-item">
      <div className="exp-head">
        <h3>Junior Data Analyst</h3>
        <span className="exp-date">Jan 2025 – Jan 2026</span>
      </div>
      <p className="exp-org">beU Delivery — Addis Ababa</p>
      <ul>
        <li>Architected a cross-departmental Tableau dashboard ecosystem delivering near-real-time insights to 32+ users across all business units, enabling daily product and operational decisions.</li>
        <li>Engineered automated reporting pipelines using Python and Streamlit, eliminating 5+ hours of manual work per department per week and providing 24/7 access to live data.</li>
        <li>Designed and deployed 9+ analytics solutions across logistics, payments and business development.</li>
        <li>Wrote and optimized SQL queries to extract, clean, and transform large transactional datasets — directly informing KPI tracking and business development strategy.</li>
      </ul>
    </div>

    <div className="exp-item">
      <div className="exp-head">
        <h3>Data Analyst</h3>
        <span className="exp-date">Feb 2023 – Jan 2025</span>
      </div>
      <p className="exp-org">Zerihun Associates LLC — Addis Ababa</p>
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
