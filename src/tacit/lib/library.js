// Joins the content files into one addressable document. Both Read and Explore render from here.
import { intro, letter } from '../content/site';
import { background, chronology } from '../content/background';
import projectList from '../content/projects';
import essayList from '../content/essays';
import conceptList from '../content/concepts';
import { parseBlocks, readingMinutes } from './markup';

export const HOME = '/tacit';
export const EXPLORE = '/tacit/explore';
export const essayPath = (slug) => `/tacit/writing/${slug}`;

const section = (id, content, extra) => ({ notes: {}, ...content, ...extra, id, blocks: parseBlocks(content.body) });

export const introSection = section('intro', intro, { source: 'Introduction', path: HOME, anchor: 'intro' });
export const backgroundSection = section('background', background, { source: 'A little about me', path: HOME, anchor: 'background' });
export const letterSection = section('letter', letter, { source: letter.heading, path: HOME, anchor: 'why' });

export const projects = projectList.map((p) => section(`project:${p.id}`, p, { source: p.title, path: HOME, anchor: `project-${p.id}`, slug: p.id }));

export const essays = essayList.map((e) => {
  const s = section(`essay:${e.slug}`, e, { source: e.title, path: essayPath(e.slug), anchor: '' });
  return { ...s, minutes: readingMinutes(s.blocks) };
});

const sections = Object.fromEntries([introSection, backgroundSection, letterSection, ...projects, ...essays].map((s) => [s.id, s]));

// Only some sections give their paragraphs an address on the page. The rest are reached as a whole.
const whereIs = (section, blockId) => {
  const addressed = section.path !== HOME || section === introSection || section === backgroundSection;
  const anchor = addressed && section.blocks.some((b) => b.id === blockId) ? blockId : section.anchor;
  return { source: section.source, href: anchor ? `${section.path}#${anchor}` : section.path };
};
// The same for a paragraph a reader has marked, which may since have been removed.
export const placeOf = (block) => {
  const [id, blockId] = block.split('#');
  return sections[id] ? whereIs(sections[id], blockId) : null;
};

// 'essay:slug#memory' -> the section, the blocks it covers, and where to find it in Read mode.
export const resolvePassage = (ref) => {
  const [id, blockId] = ref.split('#');
  const from = sections[id];
  if (!from) throw new Error(`Unknown passage: ${ref}`);
  const blocks = blockId ? from.blocks.filter((b) => b.id === blockId) : from.blocks;
  if (!blocks.length) throw new Error(`Unknown paragraph: ${ref}`);
  return { ref, section: from, blocks, whole: !blockId, href: whereIs(from, blockId).href };
};

export const concepts = conceptList.map((c) => ({
  ...c,
  // How the concept reads in a sentence; the wordmark words are only capitals on the map.
  name: c.label === c.label.toUpperCase() ? c.label[0] + c.label.slice(1).toLowerCase() : c.label,
  dates: (chronology.find((entry) => entry.id === c.id) || {}).when,
  chronology: chronology.find((entry) => entry.id === c.id),
}));

export const conceptById = Object.fromEntries(concepts.map((c) => [c.id, c]));

// The reverse index: which concept a passage belongs to, so that Read mode knows where on the map
// the reader currently is. A concept's first passage wins over someone else's second.
const byPassage = {};
[0, 1, 2, 3].forEach((rank) =>
  concepts.forEach((c) => {
    const ref = c.passages[rank];
    if (ref && !byPassage[ref]) byPassage[ref] = c.id;
  })
);
export const conceptAt = (ref) => byPassage[ref];

// The word on the map that a marked paragraph falls under: its own, or else its section's.
export const conceptFor = (block) => {
  const [id] = block.split('#');
  const from = sections[id] || {};
  const own = conceptAt(block) || conceptAt(id) || from.concept || from.slug;
  if (conceptById[own]) return own;
  return from === letterSection ? 'tacit' : 'rohit';
};
