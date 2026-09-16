import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const getInitialTheme = () => {
  try {
    const saved = localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') return saved;
  } catch (e) {}
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
};

const navItems = [
  { hash: 'about', label: 'About' },
  { hash: 'resume', label: 'Experience' },
  { hash: 'portfolio', label: 'Projects' },
  { hash: 'contact', label: 'Contact' },
];

const Nav = () => {
  const [theme, setTheme] = useState(getInitialTheme);
  const location = useLocation();
  const isHome = location.pathname === '/';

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
          {navItems.map((item) =>
            isHome ? (
              <a key={item.hash} href={`#${item.hash}`}>{item.label}</a>
            ) : (
              <Link key={item.hash} to={`/#${item.hash}`}>{item.label}</Link>
            )
          )}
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
