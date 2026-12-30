import React from 'react';
import { contact } from '../content/site';
import { EXPLORE, HOME } from '../lib/library';
import Link from './Link';
import Wordmark from './Wordmark';
import { useApp } from './context';
import { chooseTheme, useTheme } from '../lib/theme';

export const SectionLinks = ({ className }) => (
  <nav className={className} aria-label="Sections">
    <Link href={`${HOME}#writing`}>Writing</Link>
    <Link href={`${HOME}#work`}>Work</Link>
    <Link href={`${HOME}#background`}>Background</Link>
    {/* A file, so not a <Link>, which would look for a page of that name. */}
    {contact.resume && <a href={contact.resume} target="_blank" rel="noreferrer">Résumé</a>}
  </nav>
);

// A disc, half inked.
const ThemeToggle = () => {
  const other = useTheme() === 'dark' ? 'light' : 'dark';
  return (
    <button type="button" className="theme-toggle" aria-label={`Switch to ${other} mode`} title={`Switch to ${other} mode`} onClick={() => chooseTheme(other)}>
      <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
        <path d="M10 2.200C14.600 2 18 5.500 17.900 10.100 17.800 14.500 14.400 18 9.900 17.900 5.400 17.700 2.100 14.400 2.200 9.900 2.300 5.500 5.600 2.400 10 2.200Z" />
        <path className="theme-half" d="M10 2.200C14.600 2 18 5.500 17.900 10.100 17.800 14.500 14.400 18 9.900 17.900 10.300 12.600 9.700 7.400 10 2.200Z" />
      </svg>
    </button>
  );
};

// The title page has its own wordmark, so the small one waits until that has scrolled away.
const Header = ({ mode, onCover }) => {
  const { switchTo } = useApp();
  return (
    <header className={`site-header is-${mode}${onCover ? ' on-cover' : ''}${mode === 'explore' ? ' night' : ''}`}>
      <Link href={HOME} className="header-wordmark" aria-label="Rohit at Tacit, home" tabIndex={onCover ? -1 : undefined}>
        <Wordmark />
      </Link>
      <SectionLinks className="header-nav" />
      <nav className="mode" aria-label="Interface">
        <Link href={HOME} title="Read (R)" aria-current={mode === 'read' ? 'true' : undefined} onNavigate={() => switchTo('read')}>
          Read
        </Link>
        <span aria-hidden="true">/</span>
        <Link href={EXPLORE} title="Explore (E)" aria-current={mode === 'explore' ? 'true' : undefined} onNavigate={() => switchTo('explore')}>
          Explore
        </Link>
      </nav>
      <ThemeToggle />
      <div className="progress" aria-hidden="true" />
    </header>
  );
};

export default Header;
