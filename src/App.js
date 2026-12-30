import React, { useCallback, useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Writing from './pages/Writing';
import Post from './pages/Post';
import Bookshelf from './pages/Bookshelf';
import { NavigateContext } from './components/Link';
import { fetchPost } from './lib/posts';

const routes = {
  '/': { page: Home, title: 'Rohit Bommisetti', at: 0 },
  '/writing': { page: Writing, title: 'Writing — Rohit Bommisetti', at: 1 },
  '/bookshelf': { page: Bookshelf, title: 'Bookshelf — Rohit Bommisetti', at: 2 },
};

const normalize = (path) => path.replace(/\/+$/, '') || '/';

const resolve = (path) => {
  if (routes[path]) return { ...routes[path], props: {} };
  const post = /^\/writing\/([a-z0-9-]+)$/.exec(path);
  if (post) return { page: Post, title: 'Writing — Rohit Bommisetti', at: 1, props: { slug: post[1] } };
  return { ...routes['/'], props: {} };
};

const calm = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function App() {
  const [path, setPath] = useState(normalize(window.location.pathname));

  useEffect(() => {
    const onPop = () => setPath(normalize(window.location.pathname));
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const route = resolve(path);

  useEffect(() => {
    document.title = route.title;
  }, [route.title, path]);

  const navigate = useCallback(async (to) => {
    const next = normalize(to);
    if (next === normalize(window.location.pathname)) {
      window.scrollTo({ top: 0, behavior: calm() ? 'auto' : 'smooth' });
      return;
    }
    // Have the post in hand before turning the page, so the new one arrives whole.
    const { slug } = resolve(next).props;
    if (slug) await fetchPost(slug).catch(() => null);
    // Keep ?drafts while browsing so draft previews survive navigation.
    const keep = new URLSearchParams(window.location.search).has('drafts') && !to.includes('?') ? '?drafts' : '';
    const turn = () => {
      window.history.pushState({}, '', to + keep);
      flushSync(() => setPath(next));
      window.scrollTo(0, 0);
    };
    if (document.startViewTransition && !calm()) document.startViewTransition(turn);
    else turn();
  }, []);

  const Page = route.page;
  return (
    <NavigateContext.Provider value={navigate}>
      <Layout at={route.at} home={route.page === Home}>
        <Page key={path} {...route.props} />
      </Layout>
    </NavigateContext.Provider>
  );
}

export default App;
