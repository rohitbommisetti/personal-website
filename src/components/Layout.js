import React, { useEffect, useState } from 'react';
import Link from './Link';
import ThemeToggle from './ThemeToggle';
import Seasonal from './Seasonal';
import { currentSeason } from '../lib/seasons';
import styles from './Site.module.css';

const formatTime = () =>
  new Date().toLocaleTimeString('en-US', {
    timeZone: 'America/New_York',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

const Layout = ({ home, children }) => {
  const [time, setTime] = useState(formatTime);
  const [season] = useState(currentSeason);

  useEffect(() => {
    const timer = setInterval(() => setTime(formatTime()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <header className={`${styles.header} ${styles.in}`} style={{ '--i': 0 }}>
          {home ? (
            <h1 className={styles.name}>Rohit Bommisetti</h1>
          ) : (
            <Link to="/" className={styles.name}>Rohit Bommisetti</Link>
          )}
          <span className={styles.headRight}>
            <span>
              Philadelphia{season && <span className={styles.seasonLabel}> · {season.label}</span>}
            </span>
            <span className={styles.time}>{time}</span>
            <ThemeToggle />
          </span>
        </header>
        {children}
      </main>

      {season && <Seasonal season={season.id} />}
    </div>
  );
};

export default Layout;
