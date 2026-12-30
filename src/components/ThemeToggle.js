import React, { useEffect, useState } from 'react';
import styles from './Site.module.css';

const BG = { light: '#fcfcfa', dark: '#14161b' };

const readSaved = () => {
  try {
    return localStorage.getItem('theme');
  } catch (e) {
    return null;
  }
};

const apply = (theme) => {
  const root = document.documentElement;
  root.classList.add('is-switching'); // every colour at once, not each at its own pace
  root.dataset.theme = theme;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = BG[theme];
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('is-switching')));
};

// A disc, half inked.
const ThemeToggle = () => {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'light');

  // Follow the system setting until the visitor picks a theme themselves.
  useEffect(() => {
    if (!window.matchMedia) return undefined;
    const query = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e) => {
      if (readSaved()) return;
      const next = e.matches ? 'dark' : 'light';
      apply(next);
      setTheme(next);
    };
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    apply(next);
    setTheme(next);
    try {
      localStorage.setItem('theme', next);
    } catch (e) {
      // Private mode or blocked storage: the choice just won't persist.
    }
  };

  return (
    <button
      type="button"
      className={styles.themeToggle}
      onClick={toggle}
      aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
    >
      <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
        <circle cx="10" cy="10" r="7.25" />
        <path d="M10 2.75a7.25 7.25 0 0 1 0 14.5Z" />
      </svg>
    </button>
  );
};

export default ThemeToggle;
