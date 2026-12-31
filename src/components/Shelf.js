import React from 'react';
import books from '../data/books';
import styles from './Site.module.css';

// Cloth, not covers: the colours are picked to sit well together, not to match any edition.
const CLOTH = ['navy', 'bone', 'brick', 'moss', 'slate', 'ochre', 'ink'];
const ORDER = [0, 1, 2, 3, 1, 4, 5, 6, 1, 0, 2, 1, 3, 5, 6, 1, 4, 2];

// Tall enough for its title, and never quite the height of its neighbour.
const height = (title, i) => Math.max(168 + ((i * 37) % 5) * 11, Math.round(title.length * 7.1) + 34);
const TALLEST = Math.max(...books.map(({ title }, i) => height(title, i)));

// The books, standing up. The list under it says the same thing in words, so the spines are for
// looking at. Open one and it turns to show its real cover, as tall as the tallest book, so the
// shelf never grows.
const Shelf = ({ active, onPick, open, onOpen }) => (
  <div className={styles.shelf} onPointerLeave={onPick && (() => onPick(null))}>
    {books.map(({ title, cover, shape }, i) => (
      <span
        key={title}
        className={styles.spine}
        aria-hidden={open !== i || undefined}
        data-cloth={CLOTH[ORDER[i % ORDER.length]]}
        data-serif={i % 3 !== 1 || undefined}
        data-active={active === i || undefined}
        data-open={open === i || undefined}
        style={{ '--h': `${open === i ? TALLEST : height(title, i)}px`, '--w': 26 + ((i * 7) % 4) * 3, '--face': `${Math.round(TALLEST * shape)}px` }}
        onPointerEnter={onPick && (() => onPick(i))}
        onClick={onOpen && (() => onOpen(i))}
      >
        <span aria-hidden="true">{title}</span>
        {onOpen && <img src={`/images/books/${cover}.jpg`} alt={`The cover of ${title}`} />}
      </span>
    ))}
  </div>
);

export default Shelf;
