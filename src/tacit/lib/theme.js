// Light or dark. Follows the reader's device until they choose, then remembers the choice.
import { useSyncExternalStore } from 'react';
import { read, write } from './memory';

const PAPER = { light: '#fcfcfa', dark: '#14161b' };
const listeners = new Set();
const device = () => window.matchMedia('(prefers-color-scheme: dark)');
const current = () => document.documentElement.dataset.theme || 'light';

const show = (theme) => {
  document.documentElement.dataset.theme = theme;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = PAPER[theme];
  listeners.forEach((notify) => notify());
};

export const startTheme = () => {
  show(read('theme', null) || (device().matches ? 'dark' : 'light'));
  const query = device();
  if (query.addEventListener) query.addEventListener('change', (e) => !read('theme', null) && show(e.matches ? 'dark' : 'light'));
};
export const chooseTheme = (theme) => {
  const root = document.documentElement;
  write('theme', theme);
  root.classList.add('is-switching'); // every colour at once, not each at its own pace
  show(theme);
  window.getComputedStyle(root).color; // eslint-disable-line no-unused-expressions
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('is-switching')));
};
export const useTheme = () =>
  useSyncExternalStore(
    (notify) => {
      listeners.add(notify);
      return () => listeners.delete(notify);
    },
    current,
    () => 'light'
  );
