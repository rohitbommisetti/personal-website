import React, { useRef, useState } from 'react';
import books, { lastUpdated } from '../data/books';
import Shelf from '../components/Shelf';
import styles from '../components/Site.module.css';

const updated = new Date(lastUpdated).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

// Point at a book and its line answers; point at a line and its book does. Click either and the
// book turns to show its cover; click again and it turns back.
const Bookshelf = () => {
  const [active, setActive] = useState(null);
  const [open, setOpen] = useState(null);
  const shelf = useRef(null);
  const turn = (i) => {
    setOpen(open === i ? null : i);
    if (open !== i) shelf.current.scrollIntoView?.({ block: 'nearest', behavior: 'smooth' });
  };
  return (
    <div className={`${styles.page} ${styles.inner}`}>
      <h1>Bookshelf</h1>
      <div ref={shelf} className={styles.shelfStage}>
        <Shelf active={active} onPick={setActive} open={open} onOpen={turn} />
      </div>
      <ul className={styles.books} onPointerLeave={() => setActive(null)}>
        {books.map(({ title, author }, i) => (
          <li key={title} data-active={active === i || undefined} onPointerEnter={() => setActive(i)}>
            <button type="button" className={styles.bookTitle} aria-pressed={open === i} onClick={() => turn(i)}>
              <span>{title}</span>
            </button>
            <span className={styles.author}>{author}</span>
          </li>
        ))}
      </ul>
      <p className={styles.quiet}>Last updated {updated}</p>
    </div>
  );
};

export default Bookshelf;
