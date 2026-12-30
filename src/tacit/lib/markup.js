// The small notation that all copy is written in. Turns a string into blocks, and a line of text
// into inline tokens. No HTML ever passes through, so there is nothing to sanitize.

export const parseBlocks = (source) =>
  source
    .trim()
    .split(/\n\s*\n/)
    .map((raw) => {
      let text = raw.trim().replace(/\s*\n\s*/g, ' ');
      if (text.startsWith(':::')) return { type: 'figure', name: text.slice(3).trim() };
      if (text.startsWith('## ')) return { type: 'heading', text: text.slice(3) };
      const block = { type: 'paragraph' };
      if (text.startsWith('?? ')) {
        block.hypothesis = true;
        text = text.slice(3);
      }
      const id = /^\{#([\w-]+)\}\s*/.exec(text);
      if (id) {
        block.id = id[1];
        text = text.slice(id[0].length);
      }
      return { ...block, text };
    });

const INLINE = /\[\[([\w-]+)(?:\|([^\]]+))?\]\]|\[\^([\w-]+)\]|\[([^\]]+)\]\(([^)\s]+)\)|\*([^*]+)\*/g;

const curly = (text) =>
  text
    .replace(/(^|[\s(“])'/g, '$1‘')
    .replace(/'/g, '’')
    .replace(/(^|[\s(])"/g, '$1“')
    .replace(/"/g, '”');

export const parseInline = (text) => {
  const tokens = [];
  let last = 0;
  const push = (from, to) => {
    if (to > from) tokens.push({ type: 'text', text: curly(text.slice(from, to)) });
  };
  for (const m of text.matchAll(INLINE)) {
    push(last, m.index);
    last = m.index + m[0].length;
    if (m[1]) tokens.push({ type: 'concept', id: m[1], text: m[2] ? curly(m[2]) : m[1].replace(/-/g, ' ') });
    else if (m[3]) tokens.push({ type: 'note', key: m[3] });
    else if (m[4]) tokens.push({ type: 'link', text: curly(m[4]), href: m[5] });
    else tokens.push({ type: 'em', text: curly(m[6]) });
  }
  push(last, text.length);
  return tokens;
};

export const plainText = (text) =>
  parseInline(text)
    .map((t) => t.text || '')
    .join('');

export const readingMinutes = (blocks) => {
  const words = blocks.map((b) => (b.text ? plainText(b.text).split(/\s+/).length : b.type === 'figure' ? 150 : 0)).reduce((a, b) => a + b, 0);
  return Math.max(1, Math.round(words / 220));
};

// 'The costs that move indoors' -> 'the-costs-that-move-indoors'
export const headingId = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
