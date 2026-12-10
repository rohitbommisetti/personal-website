import React from 'react';
import Link from './Link';
import styles from './Site.module.css';

// A labelled group: dim label in the left column, rows on the right.
export const Section = ({ label, to, i = 1, children, as: Tag = 'h2' }) => (
  <section className={`${styles.section} ${styles.in}`} style={{ '--i': i }}>
    <Tag className={styles.label}>{to ? <Link to={to} className={styles.labelLink}>{label}</Link> : label}</Tag>
    <ul className={styles.list}>{children}</ul>
  </section>
);

// One row: name, a dim note after a comma, and a dim value on the right.
export const Row = ({ name, note, when, to, href, badge }) => {
  const body = (
    <>
      <span>{name}</span>
      {note && (
        <>
          <span className={styles.comma}>, </span>
          <span className={styles.note}>{note}</span>
        </>
      )}
      {badge}
    </>
  );
  let label;
  if (to) label = <Link to={to} className={styles.row}>{body}</Link>;
  else if (href) label = <a href={href} className={styles.row} target="_blank" rel="noopener noreferrer">{body}</a>;
  else label = <span className={styles.row}>{body}</span>;

  return (
    <li>
      <div className={styles.line}>
        {label}
        {when && <span className={styles.when}>{when}</span>}
      </div>
    </li>
  );
};

// Heading for inner pages, with an optional dim value on the right.
export const PageHead = ({ title, aside, intro }) => (
  <div className={styles.in} style={{ '--i': 1 }}>
    <div className={styles.pageHead}>
      <h1>{title}</h1>
      {aside && <span className={styles.when}>{aside}</span>}
    </div>
    {intro && <p className={styles.intro}>{intro}</p>}
  </div>
);

export const Back = ({ to = '/', label = '← Back', aside, i = 9 }) => (
  <div className={`${styles.pageFoot} ${styles.in}`} style={{ '--i': i }}>
    <Link to={to} className={styles.back}>{label}</Link>
    {aside && <span>{aside}</span>}
  </div>
);
