import { marked } from 'marked';

// Drafts are hidden on the live site; add ?drafts to any URL (or run `npm start`) to see them.
export const showDrafts = () =>
  process.env.NODE_ENV === 'development' || new URLSearchParams(window.location.search).has('drafts');

export const formatDate = (iso) => {
  if (!iso) return '';
  const date = new Date(`${iso}T12:00:00`);
  return Number.isNaN(date.getTime())
    ? iso
    : date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
};

export const formatMonth = (iso) => {
  if (!iso) return '';
  const date = new Date(`${iso}T12:00:00`);
  return Number.isNaN(date.getTime()) ? iso : date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
};

const parseValue = (raw) => {
  const value = raw.trim();
  if (value === 'true') return true;
  if (value === 'false') return false;
  if (value.startsWith('"')) {
    try {
      return JSON.parse(value);
    } catch (e) {
      return value.slice(1, -1);
    }
  }
  return value;
};

const parse = (source) => {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(source);
  if (!match) return { meta: {}, body: source };
  const meta = {};
  match[1].split(/\r?\n/).forEach((line) => {
    const i = line.indexOf(':');
    if (i > 0) meta[line.slice(0, i).trim()] = parseValue(line.slice(i + 1));
  });
  return { meta, body: match[2] };
};

// Posts are kept once read, so going back to a page never waits for it.
let index = null;
const kept = {};
export const readPosts = () => index;
export const readPost = (slug) => kept[slug];

// Turns paragraphs that hold only a photograph into figures, captioned with the words written for
// them, and sets neighbours side by side at the same height.
const FIGURE = '<p>\\s*<img [^>]*>\\s*</p>';
const layOut = (html, sizes = {}) => {
  const headings = [];
  const withIds = html.replace(/<h2>([\s\S]*?)<\/h2>/g, (all, words) => {
    const name = words.replace(/<[^>]+>/g, '').split(':')[0];
    const id = name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    headings.push([id, name]);
    return `<h2 id="${id}">${words}</h2>`;
  });
  const out = withIds.replace(new RegExp(`(?:${FIGURE}\\s*)+`, 'g'), (run) => {
    const figures = run.match(new RegExp(FIGURE, 'g')).map((p) => {
      const src = /src="([^"]*)"/.exec(p)[1];
      const alt = (/alt="([^"]*)"/.exec(p) || [])[1] || '';
      const [w, h] = sizes[src] || [4, 3];
      return `<figure style="--ratio:${(w / h).toFixed(4)}"><img src="${src}" alt="${alt}" width="${w}" height="${h}" loading="lazy">${alt ? `<figcaption aria-hidden="true">${alt}</figcaption>` : ''}</figure>`;
    });
    const rows = [];
    if (figures.length % 2) rows.push([figures.shift()]);
    while (figures.length) rows.push(figures.splice(0, 2));
    return `<div class="photographs">${rows.map((row) => `<div class="pictures">${row.join('')}</div>`).join('')}</div>\n`;
  });
  return { html: out, headings };
};

export const fetchPosts = async () => {
  const res = await fetch('/posts/index.json', { cache: 'no-cache' });
  if (!res.ok) return [];
  const posts = await res.json();
  index = showDrafts() ? posts : posts.filter((post) => !post.draft);
  return index;
};

export const fetchPost = async (slug) => {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  if (kept[slug]) return kept[slug];
  const res = await fetch(`/posts/${slug}.md`, { cache: 'no-cache' });
  const type = res.headers.get('content-type') || '';
  // Unknown paths fall through to index.html on Vercel, so check we really got Markdown back.
  if (!res.ok || type.includes('text/html')) return null;
  const { meta, body } = parse(await res.text());
  if (meta.draft === true && !showDrafts()) return null;
  const entry = (index || (await fetchPosts().catch(() => []))).find((post) => post.slug === slug) || {};
  kept[slug] = { ...entry, slug, ...meta, ...layOut(marked.parse(body), entry.sizes) };
  return kept[slug];
};
