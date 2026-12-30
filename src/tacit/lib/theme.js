// Light or dark. Follows the reader's device until they choose, then remembers the choice.
import { useSyncExternalStore } from 'react';
import { read, write } from './memory';

const PAPER = { light: '#f8f5ec', dark: '#171b27' };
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
  write('theme', theme);
  show(theme);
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
