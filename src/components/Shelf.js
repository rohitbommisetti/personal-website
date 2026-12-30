import React from 'react';
import books from '../data/books';
import styles from './Site.module.css';

// Cloth, not covers: the colours are picked to sit well together, not to match any edition.
const CLOTH = ['navy', 'bone', 'brick', 'moss', 'slate', 'ochre', 'ink'];
const ORDER = [0, 1, 2, 3, 1, 4, 5, 6, 1, 0, 2, 1, 3, 5, 6, 1, 4, 2];

// Tall enough for its title, and never quite the height of its neighbour.
const height = (title, i) => Math.max(168 + ((i * 37) % 5) * 11, Math.round(title.length * 7.1) + 34);

// The books, standing up. The list under it says the same thing in words, so this is for looking at.
const Shelf = ({ active, onPick }) => (
  <div className={styles.shelf} aria-hidden="true" onPointerLeave={onPick && (() => onPick(null))}>
    {books.map(({ title }, i) => (
      <span
        key={title}
        className={styles.spine}
        data-cloth={CLOTH[ORDER[i % ORDER.length]]}
        data-serif={i % 3 !== 1 || undefined}
        data-active={active === i || undefined}
        style={{ '--h': `${height(title, i)}px`, '--w': 26 + ((i * 7) % 4) * 3 }}
        onPointerEnter={onPick && (() => onPick(i))}
      >
        <span>{title}</span>
      </span>
    ))}
  </div>
);

export default Shelf;
