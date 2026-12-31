import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';
import books from './data/books';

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
  const row = screen.getByText('Donella H. Meadows').closest('li');
  fireEvent.pointerEnter(row);
  expect(row).toHaveAttribute('data-active');
});

test('clicking a title turns the book to show its cover, and clicking again turns it back', () => {
  at('/bookshelf');
  const title = screen.getByRole('button', { name: 'Siddhartha' });
  expect(screen.queryByRole('img', { name: 'The cover of Siddhartha' })).toBeNull();
  fireEvent.click(title);
  expect(screen.getByRole('img', { name: 'The cover of Siddhartha' })).toBeInTheDocument();
  fireEvent.click(title);
  expect(screen.queryByRole('img', { name: 'The cover of Siddhartha' })).toBeNull();
});

test('every book has a cover to show', () => {
  books.forEach(({ cover }) => expect(require('fs').existsSync(`public/images/books/${cover}.jpg`)).toBe(true));
});
