import React, { useEffect, useRef } from 'react';
import { conceptById } from '../lib/library';
import { plainText } from '../lib/markup';

const GAP = 14;
const WIDTHS = [220, 290, 360];
const pointOn = (line, length) => {
  const { x, y } = line.getPointAtLength(length);
  return { x, y };
};

// The note between two words, written on the map beside the line that joins them. It takes the
// emptiest spot it can find, and if there isn't one, it leaves the note to the reading panel.
const Slip = ({ stage, steps, view }) => {
  const slip = useRef(null);
  const lastView = useRef(view);

  useEffect(() => {
    const el = slip.current;
    if (!el) return undefined;
    const place = () => {
      const lines = stage.current.querySelectorAll('.edge.is-drawn');
      const middle = lines[Math.floor((lines.length - 1) / 2)];
      if (!middle || !middle.getTotalLength || !el.offsetWidth) return;
      const { x, y } = middle.getPointAtLength(middle.getTotalLength() / 2);
      const origin = stage.current.getBoundingClientRect();
      const words = [...stage.current.querySelectorAll('[data-node]')].map((n) => {
        const r = n.getBoundingClientRect();
        return { l: r.left - origin.left, r: r.right - origin.left, t: r.top - origin.top, b: r.bottom - origin.top };
      });
      // Points along every line, so that the note isn't written across one.
      const ink = [...stage.current.querySelectorAll('.edge')].flatMap((line) => {
        const length = line.getTotalLength();
        const weight = line.classList.contains('is-drawn') ? 90 : line.classList.contains('is-near') ? 40 : 12;
        return Array.from({ length: Math.ceil(length / 14) }, (_, i) => ({ ...pointOn(line, i * 14), weight }));
      });
      let best = null;
      WIDTHS.forEach((width) => {
        el.style.width = `${width}px`;
        const w = el.offsetWidth;
        const h = el.offsetHeight;
        for (let dx = -w - 110; dx <= 110; dx += 12) {
          for (let dy = -h - 110; dy <= 110; dy += 12) {
            const l = x + dx;
            const t = y + dy;
            if (l < 8 || t < 4 || l + w > origin.width - 8 || t + h > origin.height - 4) continue;
            const over = words.reduce((sum, n) => sum + Math.max(0, Math.min(l + w + 6, n.r) - Math.max(l - 6, n.l)) * Math.max(0, Math.min(t + h + 4, n.b) - Math.max(t - 4, n.t)), 0);
            const crossed = ink.reduce((sum, p) => sum + (p.x > l - 6 && p.x < l + w + 6 && p.y > t - 4 && p.y < t + h + 4 ? p.weight : 0), 0);
            const away = Math.hypot(Math.max(l - x, 0, x - l - w), Math.max(t - y, 0, y - t - h));
            const cost = over * 4 + crossed + Math.abs(away - GAP) * 6;
            if (!best || cost < best.cost) best = { l, t, width, over, cost };
          }
        }
      });
      if (!best || best.over > 60) return;
      el.style.width = `${best.width}px`;
      el.style.left = `${best.l}px`;
      el.style.top = `${best.t}px`;
      el.dataset.placed = true;
    };
    delete el.dataset.placed;
    // Wait for the line, and for the words if they are moving to another arrangement.
    const timer = setTimeout(place, lastView.current === view ? 420 : 960);
    lastView.current = view;
    return () => clearTimeout(timer);
  }, [stage, steps, view]);

  if (!steps.length) return null;
  const between = steps.slice(1).map((s) => conceptById[s.from].name);
  return (
    <p className="hand slip" ref={slip} aria-hidden="true">
      {steps.length === 1 ? plainText(steps[0].note) : `No direct line, but you can get there through ${between.join(' and ')}.`}
    </p>
  );
};

export default Slip;
