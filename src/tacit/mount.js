// Entry point for bommisetti.org/tacit, loaded on demand by src/index.js.
import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './tacit.css';
import TacitApp from './TacitApp';
import { startTheme } from './lib/theme';

const container = document.getElementById('root');
const root = document.documentElement;
const path = window.location.pathname.replace(/\/+$/, '') || '/';

root.dataset.site = 'tacit';
startTheme();

if (container.dataset.tacit === path) {
  hydrateRoot(container, <TacitApp initialPath={path} />);
} else {
  // Development, or a path that wasn't prerendered.
  document.querySelectorAll('link[rel="icon"]').forEach((link) => link.remove());
  const icon = document.createElement('link');
  Object.assign(icon, { rel: 'icon', type: 'image/svg+xml', href: '/tacit/icon.svg?v=3' });
  document.head.append(icon);
  createRoot(container).render(<TacitApp initialPath={path} />);
}
