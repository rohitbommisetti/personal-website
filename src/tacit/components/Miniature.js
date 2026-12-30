import React from 'react';
import { concepts, conceptById, EXPLORE } from '../lib/library';
import { views } from '../content/layouts';
import Link from './Link';
import { useApp } from './context';

const { positions } = views[0];

// The map, folded small, in the corner of the page. The coloured stroke is where you are in it.
const Miniature = ({ here }) => {
  const { switchTo } = useApp();
  const concept = conceptById[here];
  return (
    <Link
      href={here ? `${EXPLORE}?concept=${here}` : EXPLORE}
      className="miniature"
      aria-label={concept ? `See ${concept.name} on the map` : 'See the map'}
      onNavigate={() => switchTo('explore')}
    >
      <span className="miniature-name" aria-hidden="true">{concept ? concept.name : 'the map'}</span>
      <svg viewBox="0 0 150 96" width="150" height="96" aria-hidden="true">
        {concepts.map((c) => {
          const [x, y] = positions[c.id][0];
          const half = c.label.length * (c.kind === 'person' || c.kind === 'destination' ? 1.1 : 0.55);
          const cx = 6 + x * 1.38;
          const cy = 4 + y * 0.92;
          return <path key={c.id} className={c.id === here ? 'is-here' : c.kind} d={`M${cx - half} ${cy}h${half * 2}`} />;
        })}
      </svg>
    </Link>
  );
};

export default Miniature;
