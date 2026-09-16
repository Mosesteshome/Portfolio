import React from 'react';
import '../styles/theme.css';

import Nav from './Nav';
import Intro from './Intro';
import About from './About';
import Experience from './Experience';
import Projects from './Projects';
import Contact from './Contact';

function IndexPage() {
  return (
    <div className="wrap">
      <Nav />
      <main className="page">
        <Intro />
        <About />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <footer className="site-footer">
        © 2026 Muse Teshome. Built with React.
      </footer>
    </div>
  );
}

export default IndexPage;
