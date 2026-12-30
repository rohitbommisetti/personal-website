import React, { useEffect, useRef } from 'react';
import { site, contact, intro, writing, work, letter, colophon } from '../content/site';
import { background, photographs } from '../content/background';
import { EXPLORE, introSection, backgroundSection, letterSection, projects, essays } from '../lib/library';
import { parseBlocks } from '../lib/markup';
import { Blocks, Inline } from './Text';
import Contents from './Contents';
import Link from './Link';
import Photographs from './Photographs';
import Project from './Project';
import { useApp } from './context';

const links = [
  contact.email && { text: 'Email', href: `mailto:${contact.email}` },
  contact.resume && { text: 'Résumé', href: contact.resume, file: true },
  contact.linkedin && { text: 'LinkedIn', href: contact.linkedin },
  contact.website && { text: 'bommisetti.org', href: contact.website },
].filter(Boolean);
const newTab = { target: '_blank', rel: 'noreferrer' };

let arrived = false; // the entrance plays once a visit, not on every return from the map

const Home = ({ onCover }) => {
  const cover = useRef(null);
  const entering = useRef(!arrived);
  const { switchTo } = useApp();

  useEffect(() => {
    arrived = true;
  }, []);

  // While the title page is in view the header is part of it.
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    const observer = new IntersectionObserver(([entry]) => onCover(entry.isIntersecting), { rootMargin: '-84px 0px 0px 0px' });
    observer.observe(cover.current.querySelector('h1'));
    return () => observer.disconnect();
  }, [onCover]);

  return (
    <main id="content" className={`home${entering.current ? ' is-entering' : ''}`}>
      <Contents />
      <header className="cover" ref={cover}>
        <div className="fern" aria-hidden="true" />
        <h1 aria-label="Rohit at Tacit">
          <span data-concept="rohit">Rohit</span> at <span data-concept="tacit">Tacit</span>
        </h1>
        <p className="subtitle">{site.subtitle}</p>
        <p className="actions">
          <Link href={EXPLORE} className="button" onNavigate={() => switchTo('explore')}>Open the map</Link>
          {contact.resume && <a className="button is-quiet" href={contact.resume} {...newTab}>Résumé</a>}
        </p>
      </header>

      <div className="page">
        <section id="intro" className="intro" aria-label="Introduction">
          <div className="margin portrait">
            <figure>
              <img className="picture" src={intro.portrait.src} width={intro.portrait.width} height={intro.portrait.height} alt={intro.portrait.alt} />
              <figcaption>{intro.portrait.caption}</figcaption>
            </figure>
            <p>{intro.aside}</p>
          </div>
          <div className="prose">
            <Blocks section={introSection} addressable />
          </div>
        </section>

        <section id="writing" aria-labelledby="writing-heading">
          <h2 id="writing-heading">{writing.heading}</h2>
          <ol className="essays">
            {essays.map((essay) => (
              <li key={essay.slug} data-at={essay.concept}>
                <Link href={essay.path} className="row">
                  <span className="row-title">{essay.title}</span>
                  <span className="when">{essay.minutes} min</span>
                  <span className="row-about">{essay.description}</span>
                </Link>
              </li>
            ))}
          </ol>
        </section>

        <section id="work" aria-labelledby="work-heading">
          <h2 id="work-heading">{work.heading}</h2>
          {projects.map((project) => <Project key={project.slug} project={project} />)}
        </section>

        <section id="background" aria-labelledby="background-heading">
          <h2 id="background-heading">{background.heading}</h2>
          <div className="prose illustrated">
            <Photographs photos={photographs} />
            <Blocks section={backgroundSection} addressable />
          </div>
        </section>

        <section id="why" className="letter" aria-labelledby="why-heading" data-at="tacit">
          <h2 id="why-heading">{letter.heading}</h2>
          <div className="prose">
            <Blocks section={letterSection} />
            <p className="hand signature">{letter.signature}</p>
          </div>
          <ul className="contact">
            {links.map(({ text, href, file }) => (
              <li key={text}><a href={href} {...(file ? newTab : {})}>{text}</a></li>
            ))}
          </ul>
        </section>

        <footer className="colophon">
          <p>{colophon.line}</p>
          <details>
            <summary>Colophon</summary>
            {parseBlocks(colophon.body).map((b, i) => <p key={i}><Inline text={b.text} /></p>)}
          </details>
        </footer>
      </div>
    </main>
  );
};

export default Home;
