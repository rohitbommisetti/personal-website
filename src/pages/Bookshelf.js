import React, { useState } from 'react';
import books, { lastUpdated } from '../data/books';
import Shelf from '../components/Shelf';
import styles from '../components/Site.module.css';

const updated = new Date(lastUpdated).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

// Point at a book and its line answers; point at a line and its book does.
const Bookshelf = () => {
  const [active, setActive] = useState(null);
  return (
    <div className={`${styles.page} ${styles.inner}`}>
      <h1>Bookshelf</h1>
      <Shelf active={active} onPick={setActive} />
      <ul className={styles.books} onPointerLeave={() => setActive(null)}>
        {books.map(({ title, author }, i) => (
          <li key={title} data-active={active === i || undefined} onPointerEnter={() => setActive(i)}>
            <span>{title}</span>
            <span className={styles.author}>{author}</span>
          </li>
        ))}
      </ul>
      <p className={styles.quiet}>Last updated {updated}</p>
    </div>
  );
};

export default Bookshelf;
