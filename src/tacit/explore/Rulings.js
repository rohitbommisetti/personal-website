import React from 'react';
import { chronology } from '../content/background';
import { AXIS, EARLY, YEARS, onNarrowScale, onWideScale, views } from '../content/layouts';

const time = views.find((v) => v.id === 'time').positions;
const vars = (wide, narrow) => ({
  '--wx': wide[0], '--wy': wide[1], '--ww': wide[2] || 0, '--wh': wide[3] || 0,
  '--cx': narrow[0], '--cy': narrow[1], '--cw': narrow[2] || 0, '--ch': narrow[3] || 0,
});

// Each arrangement rules the paper differently: years for Time, two folds for Interest, and a
// blank sheet for Connections.
const TimeRuling = () => (
  <>
    <i className="axis" style={vars([3, AXIS.wide, 93, 0], [AXIS.narrow, 3, 0, 94])} />
    <span className="year" style={vars([3, AXIS.wide], [2, EARLY.narrow[0] + 3])}>first decade</span>
    {YEARS.map((year) => (
      <span key={year} className="year has-tick" style={vars([onWideScale(year), AXIS.wide], [2, onNarrowScale(year)])}>{year}</span>
    ))}
    {chronology.filter((entry) => entry.spans).flatMap(({ id, spans }) => {
      const row = time[id][0][1] + 3.6;
      const bars = spans.map((span, i) => {
        const [a, b] = span === 'early' ? EARLY.wide : span.map(onWideScale);
        const [c, d] = span === 'early' ? EARLY.narrow : span.map(onNarrowScale);
        return <i key={`${id}${i}`} className="span" style={vars([a, row, b - a, 0], [AXIS.narrow, c, 0, d - c])} />;
      });
      if (spans.length > 1) {
        // One thread through every stretch in the same place.
        bars.unshift(<i key={`${id}-thread`} className="thread" style={vars([EARLY.wide[0], row, onWideScale(spans[spans.length - 1][1]) - EARLY.wide[0], 0], [0, 0, 0, 0])} />);
      }
      return bars;
    })}
  </>
);

const InterestRuling = () => (
  <>
    <i className="fold" style={vars([4, 50, 92, 0], [4, 45, 92, 0])} />
    <i className="fold" style={vars([50, 4, 0, 92], [50, 2, 0, 96])} />
  </>
);

const Rulings = ({ view }) => (
  <>
    <div className="ruling" data-shown={view === 'time' || undefined} aria-hidden="true"><TimeRuling /></div>
    <div className="ruling" data-shown={view === 'interest' || undefined} aria-hidden="true"><InterestRuling /></div>
  </>
);

export default Rulings;
