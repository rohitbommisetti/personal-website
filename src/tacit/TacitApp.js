import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { conceptById, essays, EXPLORE, HOME, resolvePassage } from './lib/library';
import { useHistoryRouter } from './lib/router';
import { carryConcepts } from './lib/transition';
import { pullWord } from './lib/pull';
import { site } from './content/site';
import { AppContext } from './components/context';
import Header, { SectionLinks } from './components/Header';
import Home from './components/Home';
import Essay from './components/Essay';
import Miniature from './components/Miniature';
import Highlighter from './components/Highlighter';
import Link from './components/Link';
import Explore from './explore/Explore';

const readExploreState = (search) => {
  const params = new URLSearchParams(search);
  const known = (key) => (conceptById[params.get(key)] ? params.get(key) : null);
  return { concept: known('concept'), from: known('with'), view: params.get('view') || 'connections' };
};

const exploreHref = ({ concept, from, view }) => {
  const params = new URLSearchParams();
  if (concept) params.set('concept', concept);
  if (concept && from && from !== concept) params.set('with', from);
  if (view && view !== 'connections') params.set('view', view);
  const query = params.toString();
  return query ? `${EXPLORE}?${query}` : EXPLORE;
};

const isTyping = (el) => el && (el.isContentEditable || /^(TEXTAREA|SELECT)$/.test(el.tagName) || (el.tagName === 'INPUT' && !/^(radio|checkbox|button)$/.test(el.type)));

export const titleFor = (path) => {
  const essay = essays.find((e) => e.path === path);
  if (essay) return `${essay.title} — ${site.title}`;
  return path === EXPLORE ? `Explore — ${site.title}` : site.title;
};

const NotFound = () => (
  <main id="content" className="page">
    <div className="prose">
      <h1>This page was never written down.</h1>
      <p><Link href={HOME}>Back to the beginning</Link></p>
    </div>
  </main>
);

const TacitApp = ({ initialPath }) => {
  const { location, navigate } = useHistoryRouter(initialPath);
  const { path, search } = location;
  const mode = path === EXPLORE ? 'explore' : 'read';
  const state = useMemo(() => readExploreState(search), [search]);

  const [here, setHere] = useState(null); // the concept beside the reader's eye, in Read mode
  const [cover, setCover] = useState(true); // whether the homepage's title page is behind the header
  const [pulled, setPulled] = useState(null); // the word being pulled off the page, if one is
  const origin = useRef(null); // where in Read mode the reader left from
  const latest = useRef({});
  latest.current = { mode, path, state, here };

  useEffect(() => {
    document.title = titleFor(path);
  }, [path]);

  // Follow the reader down the page.
  useEffect(() => {
    if (mode !== 'read') return undefined;
    let frame = 0;
    const update = () => {
      frame = 0;
      const room = document.documentElement.scrollHeight - window.innerHeight;
      document.documentElement.style.setProperty('--progress', room > 0 ? Math.min(1, window.scrollY / room).toFixed(4) : 0);
      let found = null;
      if (window.scrollY > 60) {
        document.querySelectorAll('[data-at]').forEach((el) => {
          if (el.getBoundingClientRect().top < window.innerHeight * 0.45) found = el.dataset.at;
        });
      }
      setHere(found);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [mode, path]);

  // Any link. Crossing between modes carries the words across.
  const go = useCallback(
    (href, options, after) => {
      const crossing = (new URL(href, window.location.origin).pathname === EXPLORE) !== (latest.current.mode === 'explore');
      if (crossing) carryConcepts(() => navigate(href, options), after);
      else navigate(href, options);
    },
    [navigate]
  );

  const enterExplore = useCallback(
    (concept) => {
      origin.current = { path: latest.current.path, y: window.scrollY, concept };
      go(exploreHref({ concept }));
    },
    [go]
  );

  // A word pulled far enough arrives by hand, so there is nothing left to animate.
  const pull = useCallback(
    (e, id) =>
      pullWord(e, id, {
        lift: setPulled,
        drop: () => setPulled(null),
        land: (concept) => {
          origin.current = { path: latest.current.path, y: window.scrollY, concept };
          setPulled(null);
          navigate(exploreHref({ concept }));
        },
      }),
    [navigate]
  );

  const switchTo = useCallback(
    (target) => {
      const now = latest.current;
      if (target === now.mode) return;
      if (target === 'explore') {
        enterExplore(now.here);
        return;
      }
      const from = origin.current;
      const { concept } = now.state;
      // Nothing new was picked: return to the very line. Otherwise, to the passage last read.
      if (from && (!concept || concept === from.concept)) {
        go(from.path, { y: from.y });
        return;
      }
      if (!concept) {
        go(HOME);
        return;
      }
      const { href } = resolvePassage(conceptById[concept].passages[0]);
      go(href, undefined, () => {
        const passage = document.getElementById(href.split('#')[1]);
        if (!passage) return;
        passage.classList.add('is-arrival');
        setTimeout(() => passage.classList.remove('is-arrival'), 2600);
      });
    },
    [enterExplore, go]
  );

  const setExplore = useCallback((next, options) => navigate(exploreHref({ ...latest.current.state, ...next }), { keepScroll: true, ...options }), [navigate]);

  const pick = useCallback(
    (id) => {
      const now = latest.current;
      if (now.mode === 'read') enterExplore(id);
      else if (id === now.state.concept) setExplore({ concept: null, from: null });
      else setExplore({ concept: id, from: now.state.concept });
    },
    [enterExplore, setExplore]
  );

  const closePanel = useCallback(() => {
    if (latest.current.state.concept) setExplore({ concept: null, from: null });
  }, [setExplore]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || isTyping(e.target)) return;
      const key = e.key.toLowerCase();
      if (key === 'escape' && latest.current.mode === 'explore') closePanel();
      else if (e.repeat || e.shiftKey) return;
      else if (key === 'e' && latest.current.mode === 'read') switchTo('explore');
      else if (key === 'r' && latest.current.mode === 'explore') switchTo('read');
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [closePanel, switchTo]);

  const app = useMemo(
    () => ({
      go,
      switchTo,
      pick,
      pull: mode === 'read' ? pull : undefined,
      closePanel,
      pair: (from, concept) => setExplore({ concept, from }),
      setView: (view) => setExplore({ view }, { replace: true }),
      selected: mode === 'explore' ? state.concept : null,
    }),
    [go, switchTo, pick, pull, closePanel, setExplore, mode, state.concept]
  );

  const essay = essays.find((e) => e.path === path);
  let page = <NotFound />;
  if (path === HOME) page = <Home onCover={setCover} />;
  else if (mode === 'explore') page = <Explore state={state} />;
  else if (essay) page = <Essay key={essay.slug} essay={essay} />;

  return (
    <AppContext.Provider value={app}>
      <a className="skip" href="#content">Skip to content</a>
      <Header mode={mode} onCover={path === HOME && cover} />
      {mode === 'read' && path !== HOME && <SectionLinks className="page-nav" />}
      {page}
      {mode === 'read' && !(path === HOME && cover) && <Miniature here={here} />}
      <Highlighter place={path + search} mode={mode} />
      {pulled && (
        <AppContext.Provider value={{ ...app, pull: undefined, selected: pulled }}>
          <div className="underlay night" aria-hidden="true">
            <Header mode="explore" />
            <Explore state={{ concept: pulled, from: null, view: 'connections' }} preview />
          </div>
        </AppContext.Provider>
      )}
    </AppContext.Provider>
  );
};

export default TacitApp;
