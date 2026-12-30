import { useCallback, useEffect, useRef } from 'react';
import { useIsomorphicLayoutEffect } from '../lib/router';
import { prefersReducedMotion } from '../lib/transition';

const TRAVEL = 900; // a little longer than the slowest object's move in tacit.css

// Keeps every line attached to the words at its ends, including while the words are travelling.
// Lines are measured from the page itself, so the layouts can live entirely in CSS.
export const useInk = (stage, svg, dependencies) => {
  const frame = useRef(0);

  const draw = useCallback(() => {
    if (!stage.current || !svg.current) return;
    const origin = svg.current.getBoundingClientRect();
    const boxes = {};
    stage.current.querySelectorAll('[data-node]').forEach((el) => {
      const r = el.getBoundingClientRect();
      boxes[el.dataset.node] = { x: r.left + r.width / 2 - origin.left, y: r.top + r.height / 2 - origin.top, w: r.width / 2 + 5, h: r.height / 2 + 1 };
    });
    svg.current.querySelectorAll('path[data-from]').forEach((path) => {
      const a = boxes[path.dataset.from];
      const b = boxes[path.dataset.to];
      if (!a || !b) return;
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      // Bow each line slightly, always to the same side whichever end it is drawn from.
      const side = path.dataset.from < path.dataset.to ? 1 : -1;
      const c = { x: (a.x + b.x) / 2 - dy * 0.07 * side, y: (a.y + b.y) / 2 + dx * 0.07 * side };
      const edge = (from) => {
        const ex = c.x - from.x;
        const ey = c.y - from.y;
        const t = Math.min(ex ? from.w / Math.abs(ex) : Infinity, ey ? from.h / Math.abs(ey) : Infinity, 0.9);
        return { x: from.x + ex * t, y: from.y + ey * t };
      };
      const p = edge(a);
      const q = edge(b);
      path.setAttribute('d', `M${p.x.toFixed(1)} ${p.y.toFixed(1)}Q${c.x.toFixed(1)} ${c.y.toFixed(1)} ${q.x.toFixed(1)} ${q.y.toFixed(1)}`);
    });
  }, [stage, svg]);

  const follow = useCallback(() => {
    cancelAnimationFrame(frame.current);
    draw();
    if (prefersReducedMotion()) return;
    const end = performance.now() + TRAVEL;
    const step = () => {
      draw();
      if (performance.now() < end) frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  }, [draw]);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useIsomorphicLayoutEffect(follow, dependencies);

  useEffect(() => {
    const observer = 'ResizeObserver' in window ? new ResizeObserver(draw) : null;
    if (observer) observer.observe(stage.current);
    if (document.fonts) document.fonts.ready.then(draw);
    return () => {
      cancelAnimationFrame(frame.current);
      if (observer) observer.disconnect();
    };
  }, [draw, stage]);
};
