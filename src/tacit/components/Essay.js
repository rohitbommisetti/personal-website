import React, { useEffect, useState } from 'react';
import { conceptById, essays, EXPLORE, HOME } from '../lib/library';
import { readPosition, savePosition } from '../lib/memory';
import { Blocks } from './Text';
import Link from './Link';
import Photographs from './Photographs';

// Offers the way back to where a returning reader stopped. Never moves the page uninvited.
const Bookmark = ({ slug }) => {
  const [saved, setSaved] = useState(null);

  useEffect(() => {
    const position = readPosition(slug);
    setSaved(position > 0.12 && position < 0.9 && window.scrollY < 200 ? position : null);
    let timer;
    const onScroll = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        const room = document.documentElement.scrollHeight - window.innerHeight;
        if (room > 0 && window.scrollY > 200) savePosition(slug, Number((window.scrollY / room).toFixed(3)));
      }, 250);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
    };
  }, [slug]);

  if (!saved) return null;
  const jump = () => {
    window.scrollTo(0, saved * (document.documentElement.scrollHeight - window.innerHeight));
    setSaved(null);
  };
  return <button type="button" className="quiet bookmark" onClick={jump}>Pick up where you stopped</button>;
};

const Essay = ({ essay }) => {
  const others = essays.filter((e) => e !== essay);
  const guesses = essay.blocks.some((b) => b.hypothesis);
  return (
    <main id="content" className="page essay">
      <article>
        <header>
          <p className="back"><Link href={`${HOME}#writing`}><svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M9.750 4 5.750 8l4 4" /></svg>Writing</Link></p>
          <h1>{essay.title}</h1>
          <p className="subtitle">{essay.description}</p>
          <p className="facts">Rohit Bommisetti, {essay.date}, {essay.minutes} min</p>
          <Bookmark slug={essay.slug} />
        </header>
        <div className="prose">
          {guesses && <p className="legend">A wavy line in the margin marks a guess.</p>}
          <Photographs photos={essay.photographs} />
          <Blocks section={essay} addressable />
        </div>
      </article>
      <footer className="onward">
        <p>
          <Link href={`${EXPLORE}?concept=${essay.concept}`}>Find {conceptById[essay.concept].name.toLowerCase().replace('india', 'India')} on the map</Link>{others.length > 0 ? ', or keep reading:' : '.'}
        </p>
        {others.length > 0 && (
          <ul>
            {others.map((e) => (
              <li key={e.slug}><Link href={e.path}>{e.title}</Link></li>
            ))}
          </ul>
        )}
      </footer>
    </main>
  );
};

export default Essay;
