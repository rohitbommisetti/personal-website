import connections from '../content/connections';

const neighbours = {};
connections.forEach(([a, b, note]) => {
  (neighbours[a] = neighbours[a] || {})[b] = note;
  (neighbours[b] = neighbours[b] || {})[a] = note;
});

export const edges = connections.map(([a, b, note]) => ({ a, b, note, key: `${a}--${b}` }));
export const connectedTo = (id) => Object.keys(neighbours[id] || {});
export const noteBetween = (a, b) => (neighbours[a] || {})[b];

// The shortest chain of authored notes from one idea to another, as [{ from, to, note }].
export const route = (from, to) => {
  if (!from || !to || from === to) return [];
  const cameFrom = { [from]: null };
  const queue = [from];
  while (queue.length) {
    const here = queue.shift();
    if (here === to) break;
    connectedTo(here).forEach((next) => {
      if (!(next in cameFrom)) {
        cameFrom[next] = here;
        queue.push(next);
      }
    });
  }
  if (!(to in cameFrom)) return [];
  const steps = [];
  for (let at = to; cameFrom[at]; at = cameFrom[at]) steps.unshift({ from: cameFrom[at], to: at, note: noteBetween(cameFrom[at], at) });
  return steps;
};
