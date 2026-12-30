import React, { useEffect, useState } from 'react';
import profile from '../data/profile';
import books from '../data/books';
import { fetchPosts, readPosts } from '../lib/posts';
import Link from '../components/Link';
import { Posts } from '../components/Rows';
import Shelf from '../components/Shelf';
import styles from '../components/Site.module.css';

const formatTime = () =>
  new Date().toLocaleTimeString('en-US', { timeZone: 'America/New_York', hour: 'numeric', minute: '2-digit' }).toLowerCase();

const Clock = () => {
  const [time, setTime] = useState(formatTime);
  useEffect(() => {
    const timer = setInterval(() => setTime(formatTime()), 5000);
    return () => clearInterval(timer);
  }, []);
  return <p className={styles.place}>{profile.location}, <span>{time}</span></p>;
};

let greeted = false; // the entrance plays once a visit, not every time you come home

const Home = () => {
  const [posts, setPosts] = useState(readPosts);
  const [entering] = useState(!greeted);

  useEffect(() => {
    greeted = true;
    fetchPosts().then(setPosts).catch(() => setPosts([]));
  }, []);

  return (
    <div className={`${styles.home} ${entering ? styles.entering : ''}`}>
      <div className={styles.cover}>
        <h1>{profile.name}</h1>
        <Clock />
        <div className={styles.bio}>
          {profile.bio.map((paragraph, i) => (
            <p key={i}>
              {paragraph.map((piece, j) => (typeof piece === 'string' ? piece : <a key={j} href={piece.href}>{piece.text}</a>))}
            </p>
          ))}
        </div>
      </div>

      <div className={styles.page}>
        <section>
          <h2><Link to="/writing">Writing</Link></h2>
          {posts && <Posts posts={posts.slice(0, 4)} />}
        </section>

        <section>
          <h2><Link to="/bookshelf">Bookshelf</Link></h2>
          <Link to="/bookshelf" className={styles.shelfLink} aria-label={`Bookshelf: ${books.length} books I recommend`}>
            <Shelf />
            <span className={styles.shelfNote}>{books.length} books I recommend</span>
          </Link>
        </section>

        <nav className={styles.elsewhere} aria-label="Elsewhere">
          <a href="https://twitter.com/rohitbommisetti" target="_blank" rel="noopener noreferrer">X</a>
          <a href="https://www.linkedin.com/in/rohitbommisetti" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </nav>
      </div>
    </div>
  );
};

export default Home;
