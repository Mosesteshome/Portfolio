import React from 'react';
import profileImg from './assets/img/my-profile-img.jpg';

const Intro = () => (
  <section id="hero" className="block intro">
    <div className="intro-head">
      <img src={profileImg} alt="Muse Teshome Dejene" className="avatar" />
      <div>
        <h1>Muse Teshome Dejene</h1>
        <p className="role">Data Analyst &amp; Software Engineer</p>
      </div>
    </div>
    <p className="meta">Addis Ababa, Ethiopia · Open to remote roles</p>
    <p className="bio">
      I turn complex, multi-source data into actionable product and business
      insights — dashboards, automated reporting pipelines, and full-stack
      products, built end to end.
    </p>
    <div className="social-row">
      <a href="https://www.linkedin.com/in/moses-teshome/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
        <i className="bi bi-linkedin"></i>
      </a>
      <a href="https://github.com/Mosesteshome" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
        <i className="bi bi-github"></i>
      </a>
      <a href="mailto:mosesteshome@gmail.com" aria-label="Email">
        <i className="bi bi-envelope"></i>
      </a>
    </div>
  </section>
);

export default Intro;
