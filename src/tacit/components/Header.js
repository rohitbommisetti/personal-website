import React from 'react';
import { EXPLORE, HOME } from '../lib/library';
import Link from './Link';
import Segmented from './Segmented';
import { useApp } from './context';
import { chooseTheme, useTheme } from '../lib/theme';

// A disc, half inked.
const ThemeToggle = () => {
  const other = useTheme() === 'dark' ? 'light' : 'dark';
  return (
    <button type="button" className="theme-toggle" aria-label={`Switch to ${other} mode`} title={`Switch to ${other} mode`} onClick={() => chooseTheme(other)}>
      <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
        <circle cx="10" cy="10" r="7.25" />
        <path className="theme-half" d="M10 2.750a7.250 7.250 0 0 1 0 14.500Z" />
      </svg>
    </button>
  );
};

// The title page has its own title, so the small one waits until that has scrolled away.
const Header = ({ mode, onCover }) => {
  const { switchTo } = useApp();
  return (
    <header className={`site-header is-${mode}${onCover ? ' on-cover' : ''}`}>
      <Link href={HOME} className="header-title" tabIndex={onCover ? -1 : undefined} aria-hidden={onCover || undefined}>Rohit at Tacit</Link>
      <Segmented as="nav" label="Interface" at={mode === 'explore' ? 1 : 0}>
        <Link href={HOME} title="Read (R)" aria-current={mode === 'read' ? 'true' : undefined} onNavigate={() => switchTo('read')}>Read</Link>
        <Link href={EXPLORE} title="Map (E)" aria-current={mode === 'explore' ? 'true' : undefined} onNavigate={() => switchTo('explore')}>Map</Link>
      </Segmented>
      <ThemeToggle />
    </header>
  );
};

export default Header;
