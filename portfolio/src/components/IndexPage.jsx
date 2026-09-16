import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import '../styles/theme.css';

import Nav from './Nav';
import Intro from './Intro';
import About from './About';
import Experience from './Experience';
import Projects from './Projects';
import Contact from './Contact';

function IndexPage() {
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) return;
    const el = document.getElementById(location.hash.slice(1));
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, [location.hash, location.key]);

  return (
    <div className="wrap">
      <Nav />
      <main className="page">
        <div className="layout">
          <div className="intro-col">
            <Intro />
          </div>
          <div className="content-col">
            <About />
            <Experience />
            <Projects />
            <Contact />
          </div>
        </div>
      </main>
      <footer className="site-footer">
        © 2026 Muse Teshome. Built with React.
      </footer>
    </div>
  );
}

export default IndexPage;
