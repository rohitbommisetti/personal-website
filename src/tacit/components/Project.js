import React, { useEffect, useId, useState } from 'react';
import { Blocks } from './Text';
import { figures } from './figures';

// The first paragraph is the story; the rest is there for whoever wants it. Arriving from the map
// opens it, because the passage they came for may be further down.
const Project = ({ project }) => {
  const [open, setOpen] = useState(false);
  const [settled, setSettled] = useState(false); // once open, comments may spill out of the box
  const id = useId();
  const [first, ...rest] = project.blocks;
  const Demo = project.demo && figures[project.demo];

  useEffect(() => {
    if (window.location.hash === `#${project.anchor}`) {
      setOpen(true);
      setSettled(true);
    }
  }, [project.anchor]);

  useEffect(() => {
    if (!open) return undefined;
    const timer = setTimeout(() => setSettled(true), 320);
    return () => clearTimeout(timer);
  }, [open]);

  const toggle = () => {
    setSettled(false);
    setOpen(!open);
  };

  return (
    <article id={project.anchor} className="project" data-at={project.concept || project.slug} data-open={open || undefined} data-settled={settled || undefined}>
      <header>
        <h3>{project.title}</h3>
        <p className="when">{project.when}</p>
        <p className="where">{project.where}</p>
      </header>
      <div className="prose"><Blocks section={project} blocks={[first]} /></div>
      {(rest.length > 0 || Demo) && (
        <>
          <div className="more" id={id}>
            <div className="more-inner prose">
              <Blocks section={project} blocks={rest} />
              {Demo && <Demo />}
            </div>
          </div>
          <button type="button" className="unfold" aria-expanded={open} aria-controls={id} onClick={toggle}>
            <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M4 6.250 8 10.250l4-4" /></svg>
            {open ? 'Show less' : 'Read the rest'}
            <span className="sr-only"> of {project.title}</span>
          </button>
        </>
      )}
    </article>
  );
};

export default Project;
