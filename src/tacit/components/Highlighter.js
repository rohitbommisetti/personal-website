import React, { useCallback, useEffect, useRef, useState } from 'react';
import { changeMarks, useMarks } from '../lib/memory';
import { overlaps, rangesFor, spanWithin, textOf, withMark } from '../lib/marks';
import { conceptById, conceptFor, EXPLORE } from '../lib/library';
import Link from './Link';
import { useApp } from './context';

const canPaint = () => typeof window !== 'undefined' && 'Highlight' in window && !!(window.CSS && window.CSS.highlights);
const paragraphs = () => [...document.querySelectorAll('[data-block]')];

// What is selected, paragraph by paragraph.
const selected = () => {
  const selection = window.getSelection();
  if (!selection.rangeCount || selection.isCollapsed) return null;
  const range = selection.getRangeAt(0);
  const spans = paragraphs()
    .filter((el) => range.intersectsNode(el))
    .map((el) => ({ el, block: el.dataset.block, ...spanWithin(el, range) }))
    .filter((s) => s.end - s.start > 1);
  if (!spans.length) return null;
  const rects = [...range.getClientRects()].filter((r) => r.width);
  return rects.length ? { spans, rect: rects[rects.length - 1] } : null;
};

const isTouch = () => window.matchMedia('(pointer: coarse)').matches;
const beside = (rect) => ({
  left: Math.min(Math.max(rect.right, 90), window.innerWidth - 90),
  // Below the words on a touch screen, clear of the handles.
  top: Math.min(rect.bottom + (isTouch() ? 26 : 8), window.innerHeight - 48),
});

// The reader's own highlighter. Marks are kept in this browser and nowhere else, painted without
// touching the text, and turn up on the map under whichever word the paragraph belongs to.
const Highlighter = ({ place, mode }) => {
  const { pick } = useApp();
  const marks = useMarks();
  const [offer, setOffer] = useState(null); // { kind: 'add' | 'remove' | 'done', at, ... }
  const [said, setSaid] = useState('');
  const latest = useRef({});
  latest.current = { marks, offer };

  useEffect(() => {
    if (!canPaint()) return undefined;
    const all = paragraphs();
    const ranges = marks.flatMap((m) => all.filter((el) => el.dataset.block === m.block).flatMap((el) => rangesFor(el, m)))
      .filter((range) => !range.startContainer.parentElement.closest('.concept')); // those are already yellow
    window.CSS.highlights.set('reader', new window.Highlight(...ranges));
    return () => window.CSS.highlights.delete('reader');
  }, [marks, place]);

  useEffect(() => setOffer(null), [place]);

  const remove = useCallback((gone) => {
    changeMarks((list) => list.filter((m) => !gone.includes(m)));
    window.getSelection().removeAllRanges();
    setOffer(null);
    setSaid('Highlight removed.');
  }, []);

  const add = useCallback(
    ({ spans, at }) => {
      changeMarks((list) => spans.reduce((l, { el, block, start, end }) => withMark(l, { block, start, end }, textOf(el)), list));
      window.getSelection().removeAllRanges();
      const concept = conceptFor(spans[0].block);
      setSaid(`Highlighted. It’s on the map under ${conceptById[concept].name}.`);
      setOffer(mode === 'read' ? { kind: 'done', at, concept } : null);
    },
    [mode]
  );

  useEffect(() => {
    if (!canPaint()) return undefined;
    let timer;
    let pressed = false;
    const consider = () => {
      const found = selected();
      if (!found) {
        setOffer((o) => (o && o.kind === 'add' ? null : o));
        return;
      }
      const { marks: list } = latest.current;
      const under = list.filter((m) => found.spans.some((s) => overlaps(m, s)));
      const covered = found.spans.every((s) => under.some((m) => m.block === s.block && m.start <= s.start && m.end >= s.end));
      setOffer({ kind: covered ? 'remove' : 'add', at: beside(found.rect), spans: found.spans, marks: under });
    };
    const soon = (wait) => {
      clearTimeout(timer);
      timer = setTimeout(consider, wait);
    };
    const onSelection = () => !pressed && soon(220);
    const onDown = (e) => {
      if (e.target.closest && e.target.closest('.highlighter')) return;
      pressed = e.pointerType === 'mouse';
      setOffer(null);
    };
    const onUp = () => {
      pressed = false;
      soon(20);
    };
    // Tapping something already marked offers to take the mark away.
    const onClick = (e) => {
      if (e.defaultPrevented || !window.getSelection().isCollapsed || e.target.closest('a, button, input, [role="button"], .comment-box')) return;
      const el = e.target.closest('[data-block]');
      if (!el) return;
      const hit = latest.current.marks
        .filter((m) => m.block === el.dataset.block)
        .map((mark) => ({ mark, rect: rangesFor(el, mark).flatMap((r) => [...r.getClientRects()]).find((r) => e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) }))
        .find(({ rect }) => rect);
      if (!hit) return;
      clearTimeout(timer);
      setOffer({ kind: 'remove', at: beside({ right: e.clientX, bottom: hit.rect.bottom }), marks: [hit.mark] });
    };
    const onScroll = () => {
      setOffer((o) => (o && o.kind !== 'add' ? null : o));
      if (latest.current.offer && latest.current.offer.kind === 'add') soon(60);
    };
    document.addEventListener('selectionchange', onSelection);
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('pointerup', onUp);
    document.addEventListener('pointercancel', onUp);
    document.addEventListener('click', onClick);
    document.addEventListener('scroll', onScroll, { passive: true, capture: true });
    return () => {
      clearTimeout(timer);
      document.removeEventListener('selectionchange', onSelection);
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('pointerup', onUp);
      document.removeEventListener('pointercancel', onUp);
      document.removeEventListener('click', onClick);
      document.removeEventListener('scroll', onScroll, { capture: true });
    };
  }, []);

  useEffect(() => {
    if (!offer) return undefined;
    const onKeyDown = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
      if (e.key === 'Escape') {
        setOffer(null);
        e.preventDefault();
      } else if (e.key.toLowerCase() === 'h' && offer.kind !== 'done') {
        if (offer.kind === 'add') add(offer);
        else remove(offer.marks);
        e.preventDefault();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    const timer = offer.kind === 'done' ? setTimeout(() => setOffer(null), 5000) : 0;
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      clearTimeout(timer);
    };
  }, [offer, add, remove]);

  const keep = { onPointerDown: (e) => e.preventDefault(), onMouseDown: (e) => e.preventDefault() }; // keep the selection
  return (
    <>
      <p className="sr-only is-status" role="status">{said}</p>
      {offer && (
        <div className={`highlighter day is-${offer.kind}`} style={offer.at}>
          {offer.kind === 'add' && <button type="button" aria-keyshortcuts="h" {...keep} onClick={() => add(offer)}>Highlight <kbd>H</kbd></button>}
          {offer.kind === 'remove' && <button type="button" aria-keyshortcuts="h" {...keep} onClick={() => remove(offer.marks)}>Remove highlight</button>}
          {offer.kind === 'done' && (
            <Link href={`${EXPLORE}?concept=${offer.concept}`} onNavigate={() => pick(offer.concept)}>
              Now on the map, under {conceptById[offer.concept].name}
            </Link>
          )}
        </div>
      )}
    </>
  );
};

export default Highlighter;
