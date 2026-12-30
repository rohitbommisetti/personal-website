import React, { useEffect, useRef, useState } from 'react';
import { contact } from '../content/site';
import { HOME } from '../lib/library';
import Link from './Link';

const PLACES = [
  ['intro', 'Introduction'],
  ['writing', 'Writing'],
  ['work', 'Work'],
  ['background', 'Background'],
  ['why', 'Why Tacit'],
];

// The one piece of wayfinding: where you are, and where else you could be. It stands in for the
// section links, the progress line and the miniature map.
const Contents = () => {
  const [at, setAt] = useState(0);
  const frame = useRef(0);

  useEffect(() => {
    const look = () => {
      frame.current = 0;
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      let found = 0;
      PLACES.forEach(([id], i) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) found = i;
      });
      setAt(atEnd ? PLACES.length - 1 : found);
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
  }, []);

  return (
    <nav className="contents" aria-label="Sections" style={{ '--at': at }}>
      <span className="contents-mark" aria-hidden="true" />
      <ol>
        {PLACES.map(([id, name], i) => (
          <li key={id}><Link href={`${HOME}#${id}`} aria-current={i === at ? 'location' : undefined}>{name}</Link></li>
        ))}
      </ol>
      {contact.resume && <a className="contents-file" href={contact.resume} target="_blank" rel="noreferrer">Résumé</a>}
    </nav>
  );
};

export default Contents;
