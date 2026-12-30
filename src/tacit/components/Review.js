import React, { useId, useState } from 'react';
import { nudge, reviews, rules } from '../content/reviews';
import { passes } from '../lib/review';

const STEP = 13;
const WORDS = ['None', 'One', 'Two', 'Three'];

// Serious points are tall strokes, minor ones short. A failure is an empty place, circled.
const Tally = ({ points }) => (
  <svg className="tally" width={points.length * STEP + 10} height="46" aria-hidden="true">
    {points.map(([name, held, minor], i) => {
      const x = 11 + i * STEP;
      const top = minor ? 23 : 10;
      return held ? (
        <path key={name} d={`M${x + 0.6} 37L${x - 0.6} ${top}`} />
      ) : (
        <g key={name} className="is-missed">
          <path strokeDasharray="1.5 3" d={`M${x} 37V${top}`} />
          <path d={`M${x + 5} ${top - 2}C${x - 9} ${top - 9} ${x - 9} 44 ${x + 1} 43S${x + 9} ${top + 2} ${x - 2} ${top - 5}`} />
        </g>
      );
    })}
  </svg>
);

const inWords = (names) => (names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`);

const describe = (points, rule) => {
  const failed = points.filter(([, held]) => !held).map(([name]) => name);
  if (!failed.length) return rule.clean;
  return failed.length === points.length ? `${rule.fault} all ${WORDS[failed.length].toLowerCase()}` : `${rule.fault} ${inWords(failed)}`;
};

const ReviewFigure = () => {
  const [ruleId, setRule] = useState(rules[0].id);
  const group = useId();
  const rule = rules.find((r) => r.id === ruleId);
  const passing = reviews.filter((review) => passes(review, ruleId));

  return (
    <figure className="figure review">
      <span className="hand figure-aside">{nudge}</span>
      <fieldset>
        <legend>An AI review is good if</legend>
        {rules.map((r) => (
          <label key={r.id}>
            <input type="radio" name={group} value={r.id} checked={r.id === ruleId} onChange={() => setRule(r.id)} />
            <span>{r.label[0].toLowerCase() + r.label.slice(1)}</span>
          </label>
        ))}
      </fieldset>
      <table>
        <caption className="sr-only">Three fictional AI tools, judged by: {rule.label}</caption>
        <thead className="sr-only">
          <tr><th>Tool</th><th>What it got right and wrong</th><th>Result</th></tr>
        </thead>
        <tbody>
          {reviews.map((review) => {
            const points = review.tests[ruleId];
            const pass = passes(review, ruleId);
            return (
              <tr key={review.id}>
                <th scope="row">{review.id}</th>
                <td>
                  <Tally points={points} />
                  <span className="review-facts">{describe(points, rule)}</span>
                </td>
                <td className={`review-result ${pass ? 'is-pass' : 'is-fail'}`}>{pass ? 'passes' : 'fails'}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <p className="review-verdict" aria-live="polite">
        <strong>{WORDS[passing.length]} of three, or {Math.round((passing.length / reviews.length) * 100)}%.</strong> {rule.verdict}
      </p>
      <figcaption>Each stroke is one point on the test, short if it’s minor, and a circled gap is a failure.</figcaption>
    </figure>
  );
};

export default ReviewFigure;
