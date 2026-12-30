import React, { useEffect, useId, useRef, useState } from 'react';
import comments from '../content/comments';

// Beside the words and inside the column, below them unless there's only room above.
const placeFor = (el, { width: most, room }) => {
  const lines = el.getClientRects();
  const first = lines[0] || el.getBoundingClientRect();
  const last = lines[lines.length - 1] || first;
  const column = el.closest('p').getBoundingClientRect();
  const origin = (el.offsetParent || document.body).getBoundingClientRect();
  const width = Math.min(most, column.width);
  const left = Math.max(column.left, Math.min(last.left, column.right - width)) - origin.left;
  const panel = el.closest('.panel'); // on the map, which cuts off whatever is outside it
  const { top, bottom } = panel ? panel.getBoundingClientRect() : { top: 80, bottom: window.innerHeight };
  const above = last.bottom + room > bottom && first.top - top > room;
  const origin_ = `${Math.round(Math.max(12, Math.min(width - 12, last.left + Math.min(last.width, 80) / 2 - origin.left - left)))}px ${above ? '100%' : '0%'}`;
  return { width, left, transformOrigin: origin_, ...(above ? { bottom: origin.bottom - first.top + 8 } : { top: last.bottom - origin.top + 8 }) };
};

const Item = ({ name, site, link, term, figure, unit, years, about }) => (
  <span className="comment-item">
    <a href={link} target="_blank" rel="noreferrer">
      <span className="comment-name">{name}</span> <span className="comment-site">{site}</span>
    </a>
    {term && <span className="comment-term">{term}</span>}
    {figure && <span className="comment-figure"><b>{figure}</b> {unit}</span>}
    {years && (
      <span className="comment-years">
        {years.map((year) => (
          <span key={year}><b>1st</b> {year}</span>
        ))}
      </span>
    )}
    <span className="comment-about">{about}</span>
  </span>
);

const Photo = ({ photo, caption, more }) => (
  <span className="comment-photo">
    <img {...photo} alt={photo.alt} draggable="false" />
    <span className="comment-caption">
      <span className="hand">{caption}</span>
      {more && <a href={more.link} target="_blank" rel="noreferrer">{more.text}</a>}
    </span>
  </span>
);

let closeOther = null; // one comment open at a time

// Words with a comment on them. Resting on them opens it, a click or Enter keeps it open, and Escape
// or a click elsewhere puts it away. They're in content/comments.js.
const Comment = ({ name, children }) => {
  const comment = comments[name];
  const [open, setOpen] = useState(null); // 'resting' or 'kept'
  const [place, setPlace] = useState(null);
  const [leaving, setLeaving] = useState(false);
  const words = useRef(null);
  const box = useRef(null);
  const timer = useRef(0);
  const exit = useRef(0);
  const id = useId();

  const show = (how) => {
    clearTimeout(timer.current);
    clearTimeout(exit.current);
    setLeaving(false);
    if (!open) setPlace(placeFor(words.current, comment));
    setOpen(how);
  };
  const enter = (e) => {
    if (e.pointerType !== 'mouse') return;
    clearTimeout(timer.current);
    if (!open) timer.current = setTimeout(() => show('resting'), 120);
  };
  const leave = (e) => {
    if (e.pointerType !== 'mouse') return;
    clearTimeout(timer.current);
    if (open === 'resting') timer.current = setTimeout(() => setOpen(null), 280);
  };
  const toggle = () => (open === 'kept' ? setOpen(null) : show('kept'));

  useEffect(() => () => {
    clearTimeout(timer.current);
    clearTimeout(exit.current);
  }, []);
  // Keep the box for the length of its exit.
  const was = useRef(open);
  useEffect(() => {
    if (was.current && !open) {
      setLeaving(true);
      exit.current = setTimeout(() => setLeaving(false), 120);
    }
    was.current = open;
  }, [open]);
  useEffect(() => {
    if (!open) return undefined;
    const close = () => setOpen(null);
    const panel = open === 'kept' && words.current.closest('.panel');
    // Not scrollIntoView, which would move the map as well.
    if (panel) panel.scrollTop += Math.max(0, box.current.getBoundingClientRect().bottom + 16 - panel.getBoundingClientRect().bottom);
    if (closeOther) closeOther();
    closeOther = close;
    const outside = (e) => !words.current.contains(e.target) && !box.current.contains(e.target) && close();
    const key = (e) => {
      if (e.key !== 'Escape') return;
      e.stopPropagation(); // on the map, Escape would close the panel as well
      if (box.current.contains(document.activeElement)) words.current.focus();
      close();
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', key, true);
    window.addEventListener('resize', close);
    return () => {
      if (closeOther === close) closeOther = null;
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', key, true);
      window.removeEventListener('resize', close);
    };
  }, [open]);

  return (
    <>
      {/* Not a <button>, which can't break across lines. */}
      <span
        ref={words}
        role="button"
        tabIndex={0}
        className="commented"
        aria-expanded={!!open}
        aria-controls={open ? id : undefined}
        onClick={toggle}
        onKeyDown={(e) => {
          if (e.key !== 'Enter' && e.key !== ' ') return;
          e.preventDefault();
          toggle();
        }}
        onPointerEnter={enter}
        onPointerLeave={leave}
      >
        {children}
      </span>
      {(open || leaving) && (
        <span ref={box} id={id} role="note" aria-hidden={!open || undefined} className={`comment-box${open ? '' : ' is-leaving'}`} style={place} onPointerEnter={enter} onPointerLeave={leave}>
          {comment.photo ? <Photo {...comment} /> : comment.items.map((item) => <Item key={item.name} {...item} />)}
        </span>
      )}
    </>
  );
};

export default Comment;
