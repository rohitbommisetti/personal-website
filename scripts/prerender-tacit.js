// Runs after scripts/prerender.js. Renders every page of Rohit at Tacit (src/tacit) to HTML, using
// the same React components the browser hydrates, so pages are readable before any JavaScript runs.
const fs = require('fs');
const path = require('path');
const Module = require('module');
const babel = require('@babel/core');

process.env.NODE_ENV = 'production';
const ROOT = path.join(__dirname, '..');
const SRC = path.join(ROOT, 'src');
const BUILD = path.join(ROOT, 'build');
const SITE = 'https://bommisetti.org';

// The page says plainly that its author would like to work somewhere new, so by default it is
// for people who are given the link: not indexed, and not in the sitemap. vercel.json says the same of everything under /tacit,
// images included. To be found by search engines, set this to true and remove those headers.
const LISTED = false;

// Let Node read the site's source: ES modules and JSX, compiled with the app's own Babel preset.
const loadPlain = Module._extensions['.js'];
Module._extensions['.js'] = (module, filename) => {
  if (!filename.startsWith(SRC)) return loadPlain(module, filename);
  const { code } = babel.transformFileSync(filename, {
    babelrc: false,
    configFile: false,
    presets: [require.resolve('babel-preset-react-app')],
    plugins: [require.resolve('@babel/plugin-transform-modules-commonjs')],
  });
  return module._compile(code, filename);
};

const React = require('react');
const { renderToString } = require('react-dom/server');
const { default: TacitApp, titleFor } = require('../src/tacit/TacitApp');
const { essays, HOME, EXPLORE } = require('../src/tacit/lib/library');
const { site } = require('../src/tacit/content/site');

const shell = path.join(BUILD, '200.html');
if (!fs.existsSync(shell)) throw new Error('build/200.html is missing; run npm run build.');
const { files } = JSON.parse(fs.readFileSync(path.join(BUILD, 'asset-manifest.json'), 'utf8'));
if (!files['tacit.css'] || !files['tacit.js']) throw new Error('The tacit chunk is missing from the build.');
const font = (name) => Object.entries(files).find(([key]) => key.startsWith(`static/media/${name}.`) && key.endsWith('.woff2'))[1];

const esc = (value) => String(value).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

const pages = [
  { route: HOME, description: site.description },
  { route: EXPLORE, description: 'The same document as a map: experiences, interests and ideas, and how each led to the next.' },
  ...essays.map((essay) => ({ route: essay.path, description: essay.description, type: 'article' })),
];

const head = ({ route, description, type = 'website' }) => {
  const title = titleFor(route);
  const image = `${SITE}/tacit/card.png?v=2`;
  return [
    '<meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width, initial-scale=1">',
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}">`,
    `<meta name="author" content="${esc(site.author)}">`,
    `<meta name="robots" content="${LISTED ? 'index,follow' : 'noindex,nofollow,noarchive,nosnippet,noimageindex'}">`,
    ...(LISTED ? [`<link rel="canonical" href="${SITE}${route}">`] : []),
    '<meta name="theme-color" content="#fcfcfa">',
    // Before anything is drawn, so a dark page never flashes white. The same rule as lib/theme.js.
    `<script>try{var t=JSON.parse(localStorage.getItem('tacit:theme'))}catch(e){}if((t||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'))==='dark'){document.documentElement.dataset.theme='dark';document.querySelector('meta[name="theme-color"]').content='#14161b'}</script>`,
    '<link rel="icon" type="image/svg+xml" href="/tacit/icon.svg?v=4">',
    `<link rel="preload" href="${font('eb-garamond')}" as="font" type="font/woff2" crossorigin>`,
    `<link rel="preload" href="${font('schibsted-grotesk')}" as="font" type="font/woff2" crossorigin>`,
    `<link rel="stylesheet" href="${files['tacit.css']}">`,
    `<script defer src="${files['main.js']}"></script>`,
    `<link rel="preload" href="${files['tacit.js']}" as="script">`,
    `<meta property="og:type" content="${type}">`,
    `<meta property="og:title" content="${esc(title)}">`,
    `<meta property="og:description" content="${esc(description)}">`,
    `<meta property="og:url" content="${SITE}${route}">`,
    `<meta property="og:image" content="${image}">`,
    '<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">',
    `<meta property="og:image:alt" content="${esc(site.title)}. ${esc(site.subtitle)}">`,
    '<meta name="twitter:card" content="summary_large_image">',
  ].join('\n');
};

pages.forEach((page) => {
  const app = renderToString(React.createElement(TacitApp, { initialPath: page.route }));
  const html = `<!DOCTYPE html>
<html lang="en" data-site="tacit" data-theme="light">
<head>
${head(page)}
</head>
<body>
<div id="root" data-tacit="${page.route}">${app}</div>
</body>
</html>
`;
  const file = path.join(BUILD, `${page.route.slice(1)}.html`);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
});

if (LISTED) {
  const file = path.join(BUILD, 'sitemap.xml');
  const entries = pages.map(({ route }) => `  <url>\n    <loc>${SITE}${route}</loc>\n  </url>`).join('\n');
  fs.writeFileSync(file, fs.readFileSync(file, 'utf8').replace('</urlset>', `${entries}\n</urlset>`));
}

console.log(`Prerendered ${pages.length} pages of Rohit at Tacit${LISTED ? '' : ' (unlisted)'}.`);
