// The site's only persistence: reading positions, visited concepts, highlights and light or dark, in this browser.
import { useSyncExternalStore } from 'react';

export const read = (key, fallback) => {
  try {
    const value = window.localStorage.getItem(`tacit:${key}`);
    return value ? JSON.parse(value) : fallback;
  } catch (e) {
    return fallback;
  }
};
export const write = (key, value) => {
  try {
    window.localStorage.setItem(`tacit:${key}`, JSON.stringify(value));
  } catch (e) {
    // Private browsing or a full disk. The site works without it.
  }
};

export const readPosition = (slug) => read(`position:${slug}`, null);
export const savePosition = (slug, value) => write(`position:${slug}`, value);

// A remembered list that components can follow.
const NONE = [];
const remembered = (key) => {
  let list;
  const listeners = new Set();
  const get = () => {
    if (!list) list = read(key, NONE);
    return list;
  };
  const set = (next) => {
    list = next;
    write(key, next);
    listeners.forEach((notify) => notify());
  };
  const subscribe = (notify) => {
    listeners.add(notify);
    return () => listeners.delete(notify);
  };
  const useList = () => useSyncExternalStore(subscribe, get, () => NONE);
  return { get, set, useList };
};

const visited = remembered('visited');
export const useVisited = visited.useList;
export const markVisited = (id) => {
  if (!visited.get().includes(id)) visited.set([...visited.get(), id]);
};

const marks = remembered('marks');
export const useMarks = marks.useList;
export const changeMarks = (change) => marks.set(change(marks.get()));
