// A few lines of history handling, in the spirit of the main site's App.js. It adds hashes, query
// strings and per-entry scroll positions, which the Read / Explore switch depends on.
import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';

export const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

const RouterContext = createContext(null);
export const useRouter = () => useContext(RouterContext);
export { RouterContext };

export const isInternal = (href) => /^\/tacit(\/|\?|#|$)/.test(href);
const clean = (path) => path.replace(/\/+$/, '') || '/';
const current = () => ({ path: clean(window.location.pathname), search: window.location.search, hash: window.location.hash });

const HEADER = 96;

const scrollToAnchor = (id) => {
  const target = document.getElementById(id);
  if (!target) return false;
  window.scrollTo(0, Math.max(0, target.getBoundingClientRect().top + window.scrollY - HEADER));
  return true;
};

export const useHistoryRouter = (initialPath) => {
  // The first render must match the prerendered HTML, which knows the path but not the query.
  const [location, setLocation] = useState({ path: initialPath, search: '', hash: '' });
  const pending = useRef(null); // what to do with the scroll position once the new page exists

  useIsomorphicLayoutEffect(() => {
    window.history.scrollRestoration = 'manual';
    const restored = window.history.state && window.history.state.y;
    pending.current = restored != null ? { y: restored } : window.location.hash ? { anchor: window.location.hash.slice(1) } : null;
    setLocation(current());

    const onPop = (e) => {
      pending.current = { y: (e.state && e.state.y) || 0, anchor: e.state ? null : window.location.hash.slice(1) };
      setLocation(current());
    };
    // Remember where each history entry was scrolled to.
    let timer;
    const onScroll = () => {
      clearTimeout(timer);
      timer = setTimeout(() => window.history.replaceState({ ...window.history.state, y: window.scrollY }, ''), 150);
    };
    window.addEventListener('popstate', onPop);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener('popstate', onPop);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useIsomorphicLayoutEffect(() => {
    const action = pending.current;
    pending.current = null;
    if (!action) return;
    if (action.anchor && scrollToAnchor(action.anchor)) return;
    window.scrollTo(0, action.y || 0);
  }, [location]);

  const navigate = useCallback((to, { replace = false, y, keepScroll = false } = {}) => {
    const url = new URL(to, window.location.origin);
    if (!replace) window.history.replaceState({ ...window.history.state, y: window.scrollY }, '');
    const state = { y: y != null ? y : keepScroll ? window.scrollY : null };
    window.history[replace ? 'replaceState' : 'pushState'](state, '', url.pathname + url.search + url.hash);
    if (!keepScroll) pending.current = y != null ? { y } : { anchor: url.hash.slice(1), y: 0 };
    setLocation(current());
  }, []);

  return useMemo(() => ({ location, navigate }), [location, navigate]);
};
