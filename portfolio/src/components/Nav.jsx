import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const getInitialTheme = () => {
  try {
    const saved = localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') return saved;
  } catch (e) {}
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
};

const Nav = () => {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('theme', theme);
    } catch (e) {}
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));

  return (
    <div className="nav-outer">
      <header className="site-header">
        <Link to="/" className="brand">Muse Teshome</Link>
        <nav className="site-nav">
          <a href="/#about">About</a>
          <a href="/#resume">Experience</a>
          <a href="/#portfolio">Projects</a>
          <a href="/#contact">Contact</a>
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
          >
            <i className={theme === 'dark' ? 'bi bi-sun' : 'bi bi-moon'}></i>
          </button>
        </nav>
      </header>
    </div>
  );
};

export default Nav;
