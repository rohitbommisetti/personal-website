// Pulling a word off the page. As it comes, the rest of the text lets go of it, until only the
// words that are on the map are left; then the map comes up under them, and they find their places. Let go early and it all
// settles back; let go late and you are on the map.
import { flushSync } from 'react-dom';
import { drag } from './drag';
import { prefersReducedMotion, visibleConcepts } from './transition';

const FREE = 8; // pixels of travel before anything shows
const REACH = 210; // and the travel at which the page has gone
export const ENOUGH = 0.55;
const clamp = (n) => Math.min(1, Math.max(0, n));
const textAt = (p) => clamp(1 - p * 2.6); // the text goes first, so two pages of it never overlap
const mapAt = (p) => clamp((p - 0.32) / 0.42);
export const looseness = (dx, dy) => clamp((Math.hypot(dx, dy) - FREE) / REACH);

const mix = (a, b, t) => a + (b - a) * t;
const middle = (r) => ({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
const nearestRect = (el, { x, y }) => {
  const away = (r) => Math.hypot(Math.max(r.left - x, 0, x - r.right), Math.max(r.top - y, 0, y - r.bottom));
  return [...el.getClientRects()].sort((a, b) => away(a) - away(b))[0] || el.getBoundingClientRect();
};

const LOOKS = ['font', 'color', 'letterSpacing', 'padding', 'backgroundColor', 'backgroundImage', 'borderRadius'];
const copyOf = (el, text) => {
  const span = document.createElement('span');
  const style = window.getComputedStyle(el);
  LOOKS.forEach((key) => {
    span.style[key] = style[key];
  });
  span.textContent = text;
  return span;
};
// The word itself, without the visited mark or anything else pinned to it.
const wordOf = (el) => (el.dataset.node ? el.firstChild.textContent : el.textContent);

let busy = false;

// `lift(id)` puts the map under the page, `land(id)` goes there, `drop()` takes the map away again.
export const pullWord = (e, id, { lift, land, drop }) => {
  if (busy) return;
  const el = e.currentTarget;
  let words = [];
  let held;
  let layer;
  let label;
  let start;
  let grip;
  let p = 0;
  let at;
  const root = document.documentElement;

  const paint = () => {
    root.style.setProperty('--text', textAt(p).toFixed(3));
    root.style.setProperty('--map', mapAt(p).toFixed(3));
    words.forEach((w) => {
      const home = middle(w === held ? w.el.getClientRects()[w.line] || w.el.getBoundingClientRect() : w.el.getBoundingClientRect());
      const spot = w === held ? at : { x: mix(home.x, w.goal.x, p), y: mix(home.y, w.goal.y, p) };
      w.flyer.style.transform = `translate(${spot.x.toFixed(1)}px, ${spot.y.toFixed(1)}px)`;
      w.flyer.firstChild.style.opacity = 1 - mapAt(p);
      w.flyer.lastChild.style.opacity = mapAt(p);
    });
    label.style.opacity = p > ENOUGH ? 1 : 0;
  };
  const finish = () => {
    words.forEach((w) => {
      w.el.style.visibility = '';
      if (w.node) w.node.style.visibility = '';
    });
    layer.remove();
    root.style.removeProperty('--text');
    root.style.removeProperty('--map');
    busy = false;
  };
  // Carry everything the rest of the way, or all the way back.
  const settle = (goal, spot, then) => {
    label.remove();
    const from = { p, ...at };
    const began = performance.now();
    const length = prefersReducedMotion() || document.hidden ? 0 : 340;
    const step = () => {
      const t = length ? Math.min(1, (performance.now() - began) / length) : 1;
      const eased = 1 - (1 - t) ** 3;
      const to = spot();
      p = mix(from.p, goal, eased);
      at = { x: mix(from.x, to.x, eased), y: mix(from.y, to.y, eased) };
      paint();
      if (t < 1) requestAnimationFrame(step);
      else then();
    };
    step();
  };

  drag(e, {
    threshold: FREE,
    // On a touch screen up and down still scroll the page.
    accept: ({ dx, dy, pointerType }) => pointerType !== 'touch' || Math.abs(dx) > Math.abs(dy),
    onStart: (from) => {
      busy = true;
      start = from;
      const rect = nearestRect(el, from);
      const line = [...el.getClientRects()].findIndex((r) => r.top === rect.top && r.left === rect.left);
      grip = middle(rect);
      at = grip;
      const loose = visibleConcepts().filter(([other]) => other !== id);
      root.classList.add('is-pulling');
      flushSync(() => lift(id));
      const map = document.querySelector('.underlay');
      const nodeFor = (other) => map.querySelector(`[data-node="${other}"]`);
      layer = document.createElement('div');
      layer.className = 'flyers';
      layer.setAttribute('aria-hidden', 'true');
      words = [...loose, [id, el]].map(([other, source]) => {
        const node = nodeFor(other);
        const flyer = document.createElement('div');
        flyer.append(copyOf(source, wordOf(source)), copyOf(node, wordOf(node)));
        if (other !== id) flyer.lastChild.style.background = 'none';
        layer.append(flyer);
        return { el: source, node, flyer, goal: middle(node.getBoundingClientRect()) };
      });
      held = words[words.length - 1];
      held.line = Math.max(0, line);
      held.flyer.className = 'is-held';
      label = document.createElement('p');
      label.className = 'hand';
      label.textContent = 'let go, and it’s on the map';
      held.flyer.insertBefore(label, held.flyer.lastChild);
      document.body.append(layer);
      words.forEach((w) => {
        w.el.style.visibility = 'hidden';
        w.node.style.visibility = 'hidden';
      });
      paint();
    },
    onMove: ({ x, y }) => {
      at = { x: grip.x + x - start.x, y: grip.y + y - start.y };
      p = looseness(x - start.x, y - start.y);
      paint();
    },
    onEnd: ({ cancelled }) => {
      if (!cancelled && p > ENOUGH) {
        settle(1, () => held.goal, () => {
          flushSync(() => land(id));
          finish();
          setTimeout(() => root.classList.remove('is-pulling'), 700);
        });
      } else {
        settle(0, () => middle(held.el.getClientRects()[held.line] || held.el.getBoundingClientRect()), () => {
          flushSync(drop);
          finish();
          root.classList.remove('is-pulling');
        });
      }
    },
  });
};
