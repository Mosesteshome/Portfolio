import React, { useEffect, useState } from 'react';
import profileImg from './assets/img/my-profile-img.webp';

const Intro = () => {
  const [lightbox, setLightbox] = useState(false);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightbox(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox]);

  return (
    <section id="hero" className="block intro">
      <div className="intro-head">
        <img
          src={profileImg}
          alt="Muse Teshome Dejene"
          className="avatar"
          onClick={() => setLightbox(true)}
        />
        <div>
          <h1>Muse Teshome Dejene</h1>
          <p className="role">Product Manager</p>
          <p className="role-sub">who can also build the system and analyse the data</p>
        </div>
      </div>
      <p className="meta">Addis Ababa, Ethiopia</p>
      <p className="bio">
        I manage a delivery platform with <strong>500,000+ app downloads</strong>,
        leading launches, payment integrations with Ethiopia's largest providers,
        and user research. I'm also a software engineer and data analyst, so I can
        build any system the team needs and analyse the data that shows whether it
        works. Wherever the problem lives (strategy, code or data), I can own it
        end to end.
      </p>
      <div className="hire">
        <span className="hire-dot" aria-hidden="true"></span>
        <span>Open to remote roles</span>
        <a href="mailto:mosesteshomework@gmail.com" className="hire-link">Get in touch</a>
      </div>
      <div className="social-row">
        <a href="https://www.linkedin.com/in/moses-teshome/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
          <i className="bi bi-linkedin"></i>
        </a>
        <a href="https://github.com/Mosesteshome" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
          <i className="bi bi-github"></i>
        </a>
        <a href="mailto:mosesteshomework@gmail.com" aria-label="Email">
          <i className="bi bi-envelope"></i>
        </a>
      </div>

      {lightbox && (
        <div className="lightbox-overlay" onClick={() => setLightbox(false)}>
          <button
            type="button"
            className="lightbox-close"
            aria-label="Close full-screen image"
            onClick={() => setLightbox(false)}
          >
            <i className="bi bi-x-lg"></i>
          </button>
          <img src={profileImg} alt="Muse Teshome Dejene — full screen" onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </section>
  );
};

export default Intro;
