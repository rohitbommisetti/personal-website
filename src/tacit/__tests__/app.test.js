import { act, fireEvent, render, screen, within, waitFor } from '@testing-library/react';
import TacitApp from '../TacitApp';
import { changeMarks } from '../lib/memory';

const open = (url) => {
  window.history.replaceState(null, '', url);
  return render(<TacitApp initialPath={window.location.pathname} />);
};
const node = (name) => within(screen.getByRole('group', { name: 'Concepts' })).getByRole('button', { name: new RegExp(`^${name}\\s*(visited)?$`) }); // visited words gain a mark

beforeEach(() => {
  window.localStorage.clear();
  window.scrollTo = jest.fn();
  window.matchMedia = () => ({ matches: true }); // reduced motion, so switches are immediate
});

test('E and R move between the two interfaces', () => {
  open('/tacit');
  fireEvent.keyDown(document.body, { key: 'e' });
  expect(window.location.pathname).toBe('/tacit/explore');
  fireEvent.keyDown(document.body, { key: 'r', metaKey: true }); // reloading the page is not a shortcut
  expect(window.location.pathname).toBe('/tacit/explore');
  fireEvent.keyDown(document.body, { key: 'r' });
  expect(window.location.pathname).toBe('/tacit');
});

test('picking a word in the text opens it on the map, and Read returns to the same page', () => {
  open('/tacit/writing/things-we-never-write-down');
  fireEvent.click(screen.getByRole('link', { name: 'fund and portfolio records' }));
  expect(window.location.search).toBe('?concept=institutional-memory');
  expect(node('Institutional memory')).toHaveAttribute('aria-pressed', 'true');
  fireEvent.keyDown(document.body, { key: 'r' });
  expect(window.location.pathname).toBe('/tacit/writing/things-we-never-write-down');
});

test('Read goes to the passage for whatever was picked last', () => {
  open('/tacit');
  fireEvent.keyDown(document.body, { key: 'e' });
  fireEvent.click(node('MindMaze'));
  fireEvent.keyDown(document.body, { key: 'r' });
  expect(window.location.hash).toBe('#project-mindmaze');
});

test('two picks show the note between them, and Escape puts everything away', () => {
  open('/tacit/explore');
  fireEvent.click(node('Renovus'));
  fireEvent.click(node('Tacit'));
  const panel = within(screen.getByRole('complementary', { name: 'Reading panel' })); // the note is on the map as well
  expect(panel.getByText(/performing expert work well enough to trust it/)).toBeInTheDocument();
  fireEvent.keyDown(document.body, { key: 'Escape' });
  expect(window.location.search).toBe('');
  expect(screen.getByText('The same document, unfolded.')).toBeInTheDocument();
});

test('an unconnected pair is given a route instead of an error', () => {
  open('/tacit/explore?concept=evaluation&with=colab');
  expect(screen.getByText(/no direct line from CoLab to Evaluation/)).toBeInTheDocument();
});

test.each(['Rohit', 'India', 'Inspirit AI', 'CoLab', 'Renovus', 'Evaluation', 'Coordination', 'Tacit'])('%s opens its passage', (name) => {
  open('/tacit/explore');
  fireEvent.click(node(name));
  expect(screen.getAllByText('From', { exact: false }).length).toBeGreaterThan(0);
});

test('back and forward replay the exploration', async () => {
  open('/tacit/explore');
  fireEvent.click(node('India'));
  fireEvent.click(node('CoLab'));
  await act(async () => {
    window.history.back();
    await new Promise((resolve) => setTimeout(resolve, 50));
  });
  expect(node('India')).toHaveAttribute('aria-pressed', 'true');
});

test('changing the test changes the pass rate', () => {
  open('/tacit');
  expect(screen.getByText('Two of three, or 67%.')).toBeInTheDocument();
  fireEvent.click(screen.getByLabelText('it still gets it right when the deal changes'));
  expect(screen.getByText('One of three, or 33%.')).toBeInTheDocument();
});

test('the résumé opens as a file, not as a page of the site', () => {
  open('/tacit');
  const [inBar] = screen.getAllByRole('link', { name: 'Résumé' });
  expect(inBar).toHaveAttribute('href', '/tacit/rohit-bommisetti-resume.pdf');
  expect(inBar).toHaveAttribute('target', '_blank');
  expect(require('fs').existsSync('public/tacit/rohit-bommisetti-resume.pdf')).toBe(true);
});

test('links without an address are left out instead of left dead', () => {
  open('/tacit');
  document.querySelectorAll('a').forEach((a) => expect(a.getAttribute('href')).toMatch(/^(\/|https:|mailto:.+@|#content)/));
});

// jsdom has no PointerEvent, so a mouse event stands in for one.
const pointer = (target, type, clientX, clientY, pointerType = 'mouse') => {
  const event = new MouseEvent(type, { bubbles: true, cancelable: true, button: 0, clientX, clientY });
  Object.assign(event, { pointerId: 1, isPrimary: true, pointerType });
  fireEvent(target, event);
};
const aMoment = () => act(() => new Promise((done) => setTimeout(done, 5))); // the click after a drag is ignored

test('a line drawn from one word to another opens the note between them', async () => {
  open('/tacit/explore');
  screen.getAllByRole('button').forEach((el, i) => {
    el.getBoundingClientRect = () => ({ left: 0, right: 10, top: i * 100, bottom: i * 100 + 10, width: 10, height: 10 });
  });
  const y = node('Tacit').getBoundingClientRect().top + 5;
  pointer(node('Renovus'), 'pointerdown', 5, 5);
  pointer(window, 'pointermove', 40, y);
  pointer(window, 'pointermove', 5, y);
  pointer(window, 'pointerup', 5, y);
  expect(window.location.search).toBe('?concept=tacit&with=renovus');
  await aMoment();
});

test('a word pulled far enough lands on the map, and one let go early stays where it was', async () => {
  open('/tacit/writing/things-we-never-write-down');
  const word = screen.getByRole('link', { name: 'fund and portfolio records' });
  const pull = (distance, type) => {
    pointer(word, 'pointerdown', 0, 0, type);
    pointer(window, 'pointermove', 20, 0, type);
    pointer(window, 'pointermove', distance, 0, type);
    pointer(window, 'pointerup', distance, 0, type);
  };
  pull(60);
  expect(window.location.pathname).toBe('/tacit/writing/things-we-never-write-down');
  expect(word).toBeVisible();
  await aMoment();
  pull(200, 'touch');
  expect(window.location.search).toBe('?concept=institutional-memory');
  expect(node('Institutional memory')).toHaveAttribute('aria-pressed', 'true');
  await aMoment();
});

test('what a reader highlights is listed on the map, and can be removed there', () => {
  act(() => changeMarks(() => [{ block: 'intro#hello', start: 0, end: 3, text: 'Hi,' }, { block: 'gone#gone', start: 0, end: 3, text: 'Old' }]));
  open('/tacit/explore?concept=rohit');
  const yours = within(screen.getByRole('region', { name: 'Your highlights' }));
  expect(yours.getByText('Hi,')).toBeInTheDocument();
  expect(yours.queryByText('Old')).not.toBeInTheDocument();
  fireEvent.click(yours.getByRole('button', { name: /Remove highlight/ }));
  expect(screen.queryByRole('region', { name: 'Your highlights' })).not.toBeInTheDocument();
});

test('a project unfolds and folds again', () => {
  open('/tacit');
  const button = screen.getByRole('button', { name: /^Read the rest of Giving a firm a memory/ });
  expect(button).toHaveAttribute('aria-expanded', 'false');
  fireEvent.click(button);
  expect(button).toHaveAttribute('aria-expanded', 'true');
  expect(button).toHaveTextContent(/^Show less/);
});

test('light and dark can be switched, and the choice is remembered', () => {
  open('/tacit');
  fireEvent.click(screen.getByRole('button', { name: 'Switch to dark mode' }));
  expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
  expect(window.localStorage.getItem('tacit:theme')).toBe('"dark"');
  fireEvent.click(screen.getByRole('button', { name: 'Switch to light mode' }));
  expect(document.documentElement).toHaveAttribute('data-theme', 'light');
});

test('the two companies open from the words about them, and Escape puts them away', () => {
  open('/tacit');
  const words = screen.getByRole('button', { name: 'two portfolio companies on AI strategies of their own' });
  fireEvent.keyDown(words, { key: 'Enter' });
  expect(screen.getByRole('link', { name: /Opensity/ })).toHaveAttribute('href', 'https://opensitysolutions.com');
  expect(screen.getByRole('link', { name: /F2 Strategy/ })).toHaveAttribute('href', 'https://f2strategy.com');
  fireEvent.keyDown(document.body, { key: 'Escape' });
  expect(screen.queryByRole('link', { name: /Opensity/ })).toBeNull();
  expect(words).toHaveAttribute('aria-expanded', 'false');
});

test('the ranking opens from the words about it, and links to HEC Paris', async () => {
  open('/tacit');
  fireEvent.click(screen.getByRole('button', { name: 'the best-performing small buyout firm in the world' }));
  expect(screen.getAllByText('1st')).toHaveLength(4);
  fireEvent.click(screen.getByRole('button', { name: /^two portfolio companies/ })); // one at a time
  await waitFor(() => expect(screen.queryAllByText('1st')).toHaveLength(0)); // after its exit
  fireEvent.click(screen.getByRole('button', { name: 'the best-performing small buyout firm in the world' }));
  await waitFor(() => expect(screen.queryByRole('link', { name: /Opensity/ })).toBeNull());
  expect(screen.getByRole('link', { name: /HEC Paris/ }).href).toMatch(/^https:\/\/www\.hec\.edu\//);
});
