// What a reader has highlighted: stretches of text inside paragraphs, remembered in this browser
// by paragraph and position. Notes in the margin live inside paragraphs too, and aren't counted.
const ASIDE = '.note, .note-ref, .sr-only, .comment-box';

const textNodes = (el) => {
  const nodes = [];
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) if (!walker.currentNode.parentElement.closest(ASIDE)) nodes.push(walker.currentNode);
  return nodes;
};
export const textOf = (el) => textNodes(el).map((n) => n.data).join('');

// The part of a selection that falls inside one paragraph, as offsets into its text. Half a word
// becomes a whole one.
export const spanWithin = (el, range) => {
  let at = 0;
  let start = null;
  let end = null;
  textNodes(el).forEach((n) => {
    if (range.intersectsNode(n)) {
      const a = n === range.startContainer ? range.startOffset : 0;
      const b = n === range.endContainer ? range.endOffset : n.length;
      if (b > a) {
        if (start === null) start = at + a;
        end = at + b;
      }
    }
    at += n.length;
  });
  if (start === null) return null;
  const text = textOf(el);
  while (start < end && /\s/.test(text[start])) start += 1;
  while (end > start && /\s/.test(text[end - 1])) end -= 1;
  if (end <= start) return null;
  while (start > 0 && /[^\s—]/.test(text[start - 1])) start -= 1;
  while (end < text.length && /[^\s—]/.test(text[end])) end += 1;
  return { start, end };
};

// The ranges a mark covers now, one for each piece of text, so notes stay unmarked. If the
// paragraph has been edited since, look for the same words; if they are gone, so is the mark.
export const rangesFor = (el, mark) => {
  const text = textOf(el);
  const start = text.slice(mark.start, mark.end) === mark.text ? mark.start : text.indexOf(mark.text);
  if (start < 0) return [];
  const end = start + mark.text.length;
  const ranges = [];
  let at = 0;
  textNodes(el).forEach((n) => {
    const a = Math.max(start - at, 0);
    const b = Math.min(end - at, n.length);
    if (b > a) {
      const range = document.createRange();
      range.setStart(n, a);
      range.setEnd(n, b);
      ranges.push(range);
    }
    at += n.length;
  });
  return ranges;
};

export const overlaps = (a, b) => a.block === b.block && a.start < b.end && b.start < a.end;

// Adds a mark, joining it to any it runs into. `text` is the whole paragraph.
export const withMark = (marks, { block, start, end }, text) => {
  const next = { block, start, end };
  const rest = marks.filter((m) => {
    if (m.block !== block || m.start > next.end || next.start > m.end) return true;
    next.start = Math.min(next.start, m.start);
    next.end = Math.max(next.end, m.end);
    return false;
  });
  return [...rest, { ...next, text: text.slice(next.start, next.end) }];
};
