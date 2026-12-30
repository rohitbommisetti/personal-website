import React, { useEffect, useState } from 'react';
import Link from './Link';
import ThemeToggle from './ThemeToggle';
import Seasonal from './Seasonal';
import { currentSeason } from '../lib/seasons';
import styles from './Site.module.css';

const PAGES = [
  ['/', 'Home'],
  ['/writing', 'Writing'],
  ['/bookshelf', 'Bookshelf'],
];

// The home page has the name in full, so the small one waits until that has scrolled away.
const useOnCover = (home) => {
  const [onCover, setOnCover] = useState(home);
  useEffect(() => {
    const look = () => setOnCover(home && window.scrollY < 160);
    look();
    window.addEventListener('scroll', look, { passive: true });
    return () => window.removeEventListener('scroll', look);
  }, [home]);
  return onCover;
};

const Layout = ({ at, home, children }) => {
  const [season] = useState(currentSeason);
  const onCover = useOnCover(home);

  return (
    <div className={styles.site}>
      <header className={`${styles.header} ${onCover ? styles.onCover : ''}`}>
        <Link to="/" className={styles.name} tabIndex={onCover ? -1 : undefined} aria-hidden={onCover || undefined}>Rohit Bommisetti</Link>
        <nav className={styles.segmented} aria-label="Pages" style={{ '--n': PAGES.length, '--at': at }}>
          <span className={styles.pill} aria-hidden="true" />
          {PAGES.map(([to, name], i) => (
            <Link key={to} to={to} aria-current={i === at ? 'page' : undefined}>{name}</Link>
          ))}
        </nav>
        <ThemeToggle />
      </header>
      <main>{children}</main>
      {season && <Seasonal season={season.id} />}
    </div>
  );
};

export default Layout;
