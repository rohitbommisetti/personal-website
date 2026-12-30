// Read <-> Explore. The words on the page and the places on the map are the same objects, so each
// concept visible before the switch is given the same view-transition-name as its counterpart
// after it, and the browser carries one to the other. Without support (or with reduced motion)
// the switch is immediate.
import { flushSync } from 'react-dom';

export const visibleConcepts = () => {
  const seen = {};
  document.querySelectorAll('[data-concept]').forEach((el) => {
    const id = el.dataset.concept;
    if (seen[id]) return;
    const rects = el.getClientRects();
    if (rects.length !== 1) return; // hidden, or broken across two lines
    const { top, bottom, left, right } = rects[0];
    if (bottom < 56 || top > window.innerHeight || right < 0 || left > window.innerWidth) return;
    seen[id] = el;
  });
  return Object.entries(seen);
};

const name = (pairs) =>
  pairs.forEach(([id, el]) => {
    el.style.viewTransitionName = `concept-${id}`;
    el.style.viewTransitionClass = 'word';
  });
const unname = (pairs) =>
  pairs.forEach(([, el]) => {
    el.style.viewTransitionName = '';
    el.style.viewTransitionClass = '';
  });

export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const carryConcepts = (update, after = () => {}, instant = false) => {
  if (instant || !document.startViewTransition || prefersReducedMotion() || document.hidden) {
    flushSync(update);
    after();
    return;
  }
  const root = document.documentElement;
  root.classList.add('is-crossing');
  const before = visibleConcepts();
  let arrived = [];
  name(before);
  const transition = document.startViewTransition(() => {
    unname(before);
    flushSync(update);
    arrived = visibleConcepts();
    name(arrived);
    after();
  });
  const done = () => {
    unname(arrived);
    root.classList.remove('is-crossing');
  };
  transition.ready.catch(() => {});
  transition.finished.then(done, done);
};
