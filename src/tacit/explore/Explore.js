import React, { useCallback, useEffect, useMemo, useRef } from 'react';
import { concepts, conceptById, conceptFor } from '../lib/library';
import { views } from '../content/layouts';
import { connectedTo, edges, route } from '../lib/graph';
import { markVisited, useMarks, useVisited } from '../lib/memory';
import { useSelectionInView } from './scroll';
import { useApp } from '../components/context';
import { useInk } from './useInk';
import { useLine } from './useLine';
import Panel from './Panel';
import Rulings from './Rulings';
import Slip from './Slip';

const DIRECTIONS = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowDown: [0, 1], ArrowUp: [0, -1] };

// Arrow keys move between words the way the eye would: the nearest one in that direction.
const neighbourOf = (el, [dx, dy]) => {
  const from = el.getBoundingClientRect();
  const x = from.left + from.width / 2;
  const y = from.top + from.height / 2;
  let best = null;
  let bestCost = Infinity;
  el.parentElement.querySelectorAll('[data-node]').forEach((other) => {
    if (other === el) return;
    const r = other.getBoundingClientRect();
    const ox = r.left + r.width / 2 - x;
    const oy = r.top + r.height / 2 - y;
    const along = ox * dx + oy * dy;
    const across = Math.abs(ox * dy) + Math.abs(oy * dx);
    if (along < 4) return;
    const cost = along + across * 2.2;
    if (cost < bestCost) [best, bestCost] = [other, cost];
  });
  return best;
};

// `preview` is the map as it shows under a page that is being pulled away: all looks, no manners.
const Explore = ({ state, preview = false }) => {
  const { pick, pair, setView, closePanel } = useApp();
  const stage = useRef(null);
  const svg = useRef(null);
  const visited = useVisited();
  const marks = useMarks();
  const view = views.find((v) => v.id === state.view) || views[0];
  const selected = state.concept;
  const steps = useMemo(() => route(state.from, selected), [state.from, selected]);
  const near = useMemo(() => new Set(selected ? connectedTo(selected) : []), [selected]);
  const onRoute = new Set(steps.flatMap((s) => [s.from, s.to]));

  const join = useCallback(
    (from, to) => {
      if (from !== state.from || to !== state.concept) pair(from, to);
    },
    [pair, state.from, state.concept]
  );
  const { path: hand, line, onPointerDown } = useLine(stage, join);

  useInk(stage, svg, [view.id, selected, state.from]);
  useSelectionInView(stage, selected);

  useEffect(() => {
    if (selected && !preview) markVisited(selected);
  }, [selected, preview]);

  const onKeyDown = (e) => {
    const direction = DIRECTIONS[e.key];
    if (!direction || e.metaKey || e.ctrlKey || e.altKey || !e.target.dataset.node) return;
    const next = neighbourOf(e.target, direction);
    if (next) next.focus();
    e.preventDefault();
  };

  const kindClass = (id) => {
    if (id === line.to || id === line.from) return ' is-joining';
    if (id === selected) return ' is-selected';
    if (onRoute.has(id)) return ' is-on-route';
    if (near.has(id)) return ' is-near';
    return '';
  };

  const Sheet = preview ? 'div' : 'main';
  return (
    <Sheet id={preview ? undefined : 'content'} className={`explore night${selected ? ' has-selection' : ''}`}>
      {!preview && <h1 className="sr-only">Explore: a map of the same document</h1>}
      <div className="desk">
        <div className="arrange">
          <div role="group" aria-label="Arrange by" className="arrange-views">
            <span aria-hidden="true">Arrange by</span>
            {views.map((v) => (
              <button key={v.id} type="button" className="textual" aria-pressed={v.id === view.id} onClick={() => setView(v.id)}>
                {v.label.toLowerCase()}
              </button>
            ))}
          </div>
          <p className="caption">{view.caption}</p>
        </div>
        <div className="stage-frame">
          {/* Clicking bare paper puts things away; the Close button and Escape do the same. */}
          {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions */}
          <div className="stage" ref={stage} data-view={view.id} data-anchor={view.anchor} onClick={(e) => e.target === e.currentTarget && closePanel()}>
            <Rulings view={view.id} />
            <svg className="ink" ref={svg} aria-hidden="true">
              {edges.map(({ a, b, key }) => (
                <path key={key} data-from={a} data-to={b} className={selected && (a === selected || b === selected) ? 'edge is-near' : 'edge'} />
              ))}
              {steps.map(({ from, to }, i) => (
                <path key={`${from}>${to}`} data-from={from} data-to={to} className="edge is-drawn" pathLength="1" style={{ '--i': i }} />
              ))}
              <path className="by-hand" ref={hand} />
            </svg>
            <Slip stage={stage} steps={steps} view={view.id} />
            <div className="nodes" role="group" aria-label="Concepts" onKeyDown={onKeyDown} onPointerDown={onPointerDown}>
              {concepts.map((c, i) => {
                const [wide, narrow] = view.positions[c.id];
                return (
                  <button
                    key={c.id}
                    type="button"
                    data-node={c.id}
                    data-concept={c.id}
                    className={`node is-${c.kind}${kindClass(c.id)}`}
                    aria-pressed={c.id === selected}
                    style={{ '--wx': wide[0], '--wy': wide[1], '--cx': narrow[0], '--cy': narrow[1], '--i': i }}
                    onClick={() => pick(c.id)}
                  >
                    {c.label}
                    {marks.some((m) => conceptFor(m.block) === c.id) && <span className="reader-stroke"><span className="sr-only"> has your highlights</span></span>}
                    {visited.includes(c.id) && (
                      <svg className="visited" viewBox="0 0 12 12" width="12" height="12" role="img" aria-label="visited">
                        <path d="M1.500 6.500C3 7.500 4 9 4.500 10.500 6 6.500 8 3.500 11 1.500" />
                      </svg>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      <Panel selected={conceptById[selected] ? selected : null} steps={steps} onPick={pick} onPair={pair} />
    </Sheet>
  );
};

export default Explore;
