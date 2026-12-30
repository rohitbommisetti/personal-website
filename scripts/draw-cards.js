// Draws the pictures that links show when they're shared: public/card.png for the main site and
// public/tacit/card.png for /tacit. Run `node scripts/draw-cards.js` after changing the bookshelf
// or either title, then raise the ?v= number where each card is used, or old previews will stick.
// Needs Google Chrome.
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');
const { pathToFileURL } = require('url');

const ROOT = path.resolve(__dirname, '..');
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const file = (name) => pathToFileURL(path.join(ROOT, name)).href;
const titles = [...fs.readFileSync(path.join(ROOT, 'src/data/books.js'), 'utf8').matchAll(/title: '([^']+)'/g)].map((m) => m[1]);

// The same cloth as src/components/Shelf.js.
const CLOTH = [['#26334d', '#e9e2cf'], ['#e6dfce', '#2b2a27'], ['#8c3b2b', '#f4e6d3'], ['#3f5140', '#ece6d0'], ['#6d7a85', '#ffffff'], ['#c99a3f', '#2a2113'], ['#23242a', '#dcdad2']];
const ORDER = [0, 1, 2, 3, 1, 4, 5, 6, 1, 0, 2, 1, 3, 5, 6, 1, 4, 2];
const spine = (title, i) => {
  const [cloth, foil] = CLOTH[ORDER[i % ORDER.length]];
  const height = Math.max(168 + ((i * 37) % 5) * 11, Math.round(title.length * 7.1) + 34) * 1.2;
  return `<i style="flex:${26 + ((i * 7) % 4) * 3} 1 0;height:${height}px;background:${cloth};color:${foil}"><b class="${i % 3 === 1 ? 'sans' : ''}">${title}</b></i>`;
};

const page = (body) => `<!DOCTYPE html><meta charset="utf-8"><style>
@font-face{font-family:Garamond;src:url(${file('src/tacit/fonts/eb-garamond.woff2')});font-weight:400 500}
@font-face{font-family:Grotesk;src:url(${file('src/tacit/fonts/schibsted-grotesk.woff2')});font-weight:400 900}
*{margin:0;box-sizing:border-box}
body{position:relative;width:1200px;height:630px;overflow:hidden;background:#fcfcfa;color:#17181c;-webkit-font-smoothing:antialiased}
h1{position:absolute;left:76px;font:400 132px/1 Garamond;letter-spacing:-.025em;white-space:nowrap}
p{position:absolute;left:82px;font:400 34px/1.42 Grotesk;color:#62646b}
.fern{position:absolute;right:-150px;top:28px;width:920px;height:644px;background:#17181c;-webkit-mask:url(${file('src/tacit/images/fern.png')}) 0 0/100% auto no-repeat}
.shelf{position:absolute;left:80px;right:80px;bottom:58px;display:flex;align-items:flex-end;gap:3px;border-bottom:8px solid #cfcfca}
i{display:flex;align-items:center;justify-content:center;min-width:0;border-radius:3px 3px 0 0;box-shadow:inset 0 0 0 1px rgb(0 0 0/.1),inset 7px 0 9px -7px rgb(255 255 255/.28),inset -9px 0 11px -7px rgb(0 0 0/.28)}
b{writing-mode:vertical-rl;text-orientation:sideways;white-space:nowrap;font:500 20px/1 Garamond}
.sans{font:500 17px/1 Grotesk}
</style>${body}`;

const cards = {
  'public/card.png': page(`<h1 style="top:58px">Rohit Bommisetti</h1><div class="shelf">${titles.map(spine).join('')}</div>`),
  'public/tacit/card.png': page('<div class="fern"></div><h1 style="top:196px">Rohit at Tacit</h1><p style="top:356px">On intelligence, organizations, and<br>finding my way back to building things.</p>'),
};

const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'cards-'));
Object.entries(cards).forEach(([out, html], i) => {
  const source = path.join(temp, `${i}.html`);
  fs.writeFileSync(source, html);
  execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files', `--user-data-dir=${temp}/profile`, '--window-size=1200,630', '--virtual-time-budget=3000', `--screenshot=${path.join(ROOT, out)}`, pathToFileURL(source).href], { stdio: 'ignore', timeout: 40000 });
  console.log(`Drew ${out}`);
});
fs.rmSync(temp, { recursive: true, force: true });
