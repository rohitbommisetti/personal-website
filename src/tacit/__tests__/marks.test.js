/* eslint-disable testing-library/no-node-access */
import { rangesFor, spanWithin, textOf, withMark } from '../lib/marks';

const paragraph = () => {
  document.body.innerHTML = '<p>Good judgment is <a>rarely written</a> down.<span class="note">1 A note.</span> It is kept.</p>';
  return document.body.firstChild;
};

test('a selection becomes whole words, and skips the notes', () => {
  const p = paragraph();
  const range = document.createRange();
  range.setStart(p.firstChild, 7);
  range.setEnd(p.lastChild, 5);
  const span = spanWithin(p, range);
  expect(textOf(p).slice(span.start, span.end)).toBe('judgment is rarely written down. It is');
});

test('a mark is found again after the words before it change, and dropped once its own words do', () => {
  const p = paragraph();
  const read = (mark) => rangesFor(p, mark).map(String).join('|');
  expect(read({ start: 100, end: 114, text: 'is rarely written' })).toBe('is |rarely written');
  expect(read({ start: 0, end: 4, text: 'Poor' })).toBe('');
});

test('marks that touch become one', () => {
  const text = 'one two three four';
  const first = withMark([], { block: 'a', start: 0, end: 7 }, text);
  const both = withMark(first, { block: 'a', start: 4, end: 13 }, text);
  expect(both).toEqual([{ block: 'a', start: 0, end: 13, text: 'one two three' }]);
  expect(withMark(both, { block: 'b', start: 0, end: 3 }, text)).toHaveLength(2);
});
