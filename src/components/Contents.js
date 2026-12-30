import React, { useEffect, useRef, useState } from 'react';
import styles from './Site.module.css';

// Where you are in a long post, and where else you could be. Lives in the left margin when there is one.
const Contents = ({ places }) => {
  const [at, setAt] = useState(-1);
  const frame = useRef(0);

  useEffect(() => {
    const look = () => {
      frame.current = 0;
      let found = -1;
      places.forEach(([id], i) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) found = i;
      });
      setAt(found);
    };
    const soon = () => {
      if (!frame.current) frame.current = requestAnimationFrame(look);
    };
    look();
    window.addEventListener('scroll', soon, { passive: true });
    window.addEventListener('resize', soon);
    return () => {
      cancelAnimationFrame(frame.current);
      window.removeEventListener('scroll', soon);
      window.removeEventListener('resize', soon);
    };
  }, [places]);

  return (
    <nav className={styles.contents} aria-label="In this post" style={{ '--at': Math.max(at, 0) }}>
      <span className={styles.contentsMark} data-shown={at >= 0 || undefined} aria-hidden="true" />
      <ol>
        {places.map(([id, name], i) => (
          <li key={id}><a href={`#${id}`} aria-current={i === at ? 'location' : undefined}>{name}</a></li>
        ))}
      </ol>
    </nav>
  );
};

export default Contents;
