import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

const at = (path) => {
  window.history.pushState({}, '', path);
  render(<App />);
};

beforeEach(() => {
  window.scrollTo = jest.fn();
  global.fetch = jest.fn(() => Promise.resolve({ ok: true, json: () => Promise.resolve([]) }));
});

test('the home page links to every page', async () => {
  at('/');
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Rohit Bommisetti');
  const pages = screen.getByRole('navigation', { name: 'Pages' });
  [['Home', '/'], ['Writing', '/writing'], ['Bookshelf', '/bookshelf']].forEach(([name, href]) => {
    expect([...pages.querySelectorAll('a')].find((a) => a.textContent === name)).toHaveAttribute('href', href);
  });
  expect(await screen.findByText('New writing is on the way.')).toBeInTheDocument();
});

test('pointing at a book on the list lifts it off the shelf', () => {
  at('/bookshelf');
  const row = screen.getByText('Robert A. Caro').closest('li');
  fireEvent.pointerEnter(row);
  expect(row).toHaveAttribute('data-active');
});
