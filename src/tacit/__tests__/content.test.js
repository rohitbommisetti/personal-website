import concepts, { invitations } from '../content/concepts';
import comments from '../content/comments';
import connections from '../content/connections';
import { reviews, rules } from '../content/reviews';
import { views } from '../content/layouts';
import { conceptById, essays, projects, introSection, backgroundSection, letterSection, resolvePassage } from '../lib/library';
import { noteBetween, route } from '../lib/graph';
import { parseInline, plainText } from '../lib/markup';
import { passes } from '../lib/review';

const ids = concepts.map((c) => c.id);
const sections = [introSection, backgroundSection, letterSection, ...projects, ...essays];

test('every concept points at paragraphs that exist, and has a place in every arrangement', () => {
  concepts.forEach((c) => {
    c.passages.forEach((ref) => expect(resolvePassage(ref).blocks.length).toBeGreaterThan(0));
    views.forEach((v) => {
      const spot = v.positions[c.id];
      expect(spot).toHaveLength(2);
      spot.flat().forEach((n) => expect(n >= 0 && n <= 100).toBe(true));
    });
  });
});

test('links, notes and paragraph names in the copy all resolve', () => {
  sections.forEach((section) => {
    const names = section.blocks.map((b) => b.id).filter(Boolean);
    expect(new Set(names).size).toBe(names.length);
    const used = new Set();
    section.blocks.filter((b) => b.text).forEach((b) =>
      parseInline(b.text).forEach((t) => {
        if (t.type === 'concept') expect(ids).toContain(t.id);
        if (t.type === 'note') {
          expect(section.notes[t.key]).toBeTruthy();
          used.add(t.key);
        }
      })
    );
    expect(Object.keys(section.notes).sort()).toEqual([...used].sort());
  });
  const home = [introSection, backgroundSection, letterSection].flatMap((s) => s.blocks.map((b) => b.id));
  expect(new Set(home).size).toBe(home.length);
});

test('connections join real concepts, once each', () => {
  const seen = new Set();
  connections.forEach(([a, b, note]) => {
    expect(ids).toContain(a);
    expect(ids).toContain(b);
    expect(note.length).toBeGreaterThan(20);
    const key = [a, b].sort().join();
    expect(seen.has(key)).toBe(false);
    seen.add(key);
  });
  invitations.forEach(([a, b]) => expect(noteBetween(a, b)).toBeTruthy());
});

test('any two concepts have a way through of at most five steps', () => {
  ids.forEach((a) =>
    ids.filter((b) => b !== a).forEach((b) => {
      const steps = route(a, b);
      expect(steps.length).toBeGreaterThan(0);
      expect(steps.length).toBeLessThanOrEqual(5);
      expect(steps[0].from).toBe(a);
      expect(steps[steps.length - 1].to).toBe(b);
      steps.forEach((s) => expect(s.note).toBeTruthy());
    })
  );
});

test('the fictional tools support what the text says about them', () => {
  const winners = (rule) => reviews.filter((r) => passes(r, rule)).map((r) => r.id).join('');
  expect(rules.map((r) => winners(r.id))).toEqual(['AB', 'BC', 'C']);
});

test('essays stay between 400 and 750 words', () => {
  essays.forEach((essay) => {
    const words = essay.blocks.filter((b) => b.text).map((b) => plainText(b.text)).join(' ').split(/\s+/).length;
    expect({ essay: essay.slug, ok: words >= 400 && words <= 750, words }).toMatchObject({ ok: true });
  });
});

test('wordmark names read as names', () => {
  expect(conceptById.rohit.name).toBe('Rohit');
  expect(conceptById.moshi.name).toBe('MoSHI Lab');
});

test('every comment in the copy exists, and every comment is used', () => {
  const texts = [...sections.flatMap((section) => section.blocks.map((b) => b.text)), ...connections.map(([, , note]) => note)];
  const used = texts.flatMap((text) => (text ? parseInline(text) : [])).filter((t) => t.type === 'link' && t.href.startsWith('comment:')).map((t) => t.href.slice(8));
  expect([...new Set(used)].sort()).toEqual(Object.keys(comments).sort());
});
