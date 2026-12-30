import { useCallback, useRef, useState } from 'react';
import { drag } from '../lib/drag';

const REACH = 12; // how near a word the pen has to come

const wordAt = (stage, { x, y }, except) => {
  let best = null;
  let nearest = Infinity;
  stage.querySelectorAll('[data-node]').forEach((el) => {
    if (el.dataset.node === except) return;
    const r = el.getBoundingClientRect();
    const away = Math.hypot(Math.max(r.left - x, 0, x - r.right), Math.max(r.top - y, 0, y - r.bottom));
    if (away <= REACH && away < nearest) [best, nearest] = [el.dataset.node, away];
  });
  return best;
};

// The hand's own path, with the corners taken off.
const smooth = (points) =>
  points.reduce((d, p, i) => {
    if (i === 0) return `M${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
    const q = points[i - 1];
    return `${d}Q${q.x.toFixed(1)} ${q.y.toFixed(1)} ${((p.x + q.x) / 2).toFixed(1)} ${((p.y + q.y) / 2).toFixed(1)}`;
  }, '');

// Draw a line from one word to another, and see what the first has to do with the second.
export const useLine = (stage, onJoin) => {
  const path = useRef(null);
  const [line, setLine] = useState({ from: null, to: null });

  const onPointerDown = useCallback(
    (e) => {
      const el = e.target.closest('[data-node]');
      if (!el) return;
      const from = el.dataset.node;
      const origin = path.current.ownerSVGElement.getBoundingClientRect();
      const r = el.getBoundingClientRect();
      const points = [{ x: r.left + r.width / 2 - origin.left, y: r.top + r.height / 2 - origin.top }];
      let to = null;
      drag(e, {
        onStart: () => {
          path.current.classList.remove('is-lifted');
          setLine({ from, to });
        },
        onMove: (at) => {
          const p = { x: at.x - origin.left, y: at.y - origin.top };
          const q = points[points.length - 1];
          if (Math.hypot(p.x - q.x, p.y - q.y) > 4) points.push(p);
          path.current.setAttribute('d', `${smooth(points)}L${p.x.toFixed(1)} ${p.y.toFixed(1)}`);
          const next = wordAt(stage.current, at, from);
          if (next !== to) {
            to = next;
            setLine({ from, to });
          }
        },
        onEnd: ({ cancelled }) => {
          if (path.current) path.current.classList.add('is-lifted');
          setLine({ from: null, to: null });
          if (to && !cancelled) onJoin(from, to);
        },
      });
    },
    [stage, onJoin]
  );

  return { path, line, onPointerDown };
};
