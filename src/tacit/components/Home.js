import React, { useEffect, useRef } from 'react';
import { site, contact, intro, writing, work, letter, colophon } from '../content/site';
import { background, photographs } from '../content/background';
import { EXPLORE, HOME, introSection, backgroundSection, letterSection, projects, essays } from '../lib/library';
import { parseBlocks } from '../lib/markup';
import { Blocks, Inline } from './Text';
import { figures } from './figures';
import Illustration from './illustrations';
import Link from './Link';
import Photographs from './Photographs';
import Wordmark from './Wordmark';
import { useApp } from './context';

const links = [
  contact.email && { text: 'Email', href: `mailto:${contact.email}` },
  contact.linkedin && { text: 'LinkedIn', href: contact.linkedin },
  contact.resume && { text: 'Résumé', href: contact.resume },
  contact.website && { text: 'bommisetti.org', href: contact.website },
].filter(Boolean);

const ContactLinks = () => (
  <ul className="contact">
    {links.map(({ text, href }) => (
      <li key={text}><a href={href}>{text}</a></li>
    ))}
  </ul>
);

const Home = ({ onCover }) => {
  const cover = useRef(null);
  const { switchTo } = useApp();

  // While the title page is in view the header is part of it.
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    const observer = new IntersectionObserver(([entry]) => onCover(entry.isIntersecting), { rootMargin: '0px 0px -95% 0px' });
    observer.observe(cover.current);
    return () => observer.disconnect();
  }, [onCover]);

  return (
    <main id="content" className="home">
      <header className="cover" ref={cover}>
        <div className="cover-art" aria-hidden="true"><div className="cover-print" /></div>
        <Wordmark as="h1" className="is-large" carried />
        <p className="subtitle">{site.subtitle}</p>
        <p className="ways">
          <Link href={`${HOME}#intro`}>Start reading</Link>
          <Link href={EXPLORE} onNavigate={() => switchTo('explore')}>Open the map <kbd>E</kbd></Link>
        </p>
        <p className="facts">
          {site.author}, {site.date}. {site.place}.<br />
          {site.independence}
        </p>
      </header>

      <div className="page">
        <section id="intro" className="intro">
          <div className="margin portrait">
            <figure className="polaroid">
              <img src={intro.portrait.src} width={intro.portrait.width} height={intro.portrait.height} alt={intro.portrait.alt} />
              <figcaption className="hand">{intro.portrait.caption}</figcaption>
            </figure>
            <p className="hand aside">{intro.aside}</p>
          </div>
          <div className="prose">
            <Blocks section={introSection} addressable />
            <p className="hand signature">{intro.signature}</p>
          </div>
        </section>

        <section id="writing" aria-labelledby="writing-heading">
          <h2 id="writing-heading">{writing.heading}</h2>
          <ol className="essays">
            {essays.map((essay) => (
              <li key={essay.slug} data-at={essay.concept}>
                <div>
                  <h3><Link href={essay.path}>{essay.title}</Link></h3>
                  <p>{essay.description}</p>
                  <p className="facts">{essay.date}, {essay.minutes} min</p>
                </div>
                <Illustration name={essay.illustration} />
              </li>
            ))}
          </ol>
        </section>

        <section id="work" aria-labelledby="work-heading">
          <h2 id="work-heading">{work.heading}</h2>
          {projects.map((project) => {
            const Demo = project.demo && figures[project.demo];
            return (
              <article key={project.slug} id={project.anchor} className="project" data-at={project.concept || project.slug}>
                <h3>{project.title}</h3>
                <p className="facts">{project.where}, {project.when}</p>
                <div className="prose">
                  <Blocks section={project} />
                  {Demo && <Demo />}
                </div>
              </article>
            );
          })}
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
          <ContactLinks />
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
