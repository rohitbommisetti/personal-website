// Serves build/ the way Vercel does (clean URLs, then the app shell), to check a production build
// locally: npm run build && npm run preview
const http = require('http');
const fs = require('fs');
const path = require('path');

const BUILD = path.join(__dirname, '..', 'build');
const PORT = process.env.PORT || 4173;
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain', '.md': 'text/markdown', '.pdf': 'application/pdf' };
const isFile = (file) => fs.existsSync(file) && fs.statSync(file).isFile();

http
  .createServer((req, res) => {
    const route = path.normalize(decodeURIComponent(new URL(req.url, 'http://localhost').pathname)).replace(/\/+$/, '');
    const candidates = [path.join(BUILD, route), path.join(BUILD, `${route || '/index'}.html`), path.join(BUILD, 'index.html')];
    const file = candidates.find((f) => f.startsWith(BUILD) && isFile(f));
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' });
    fs.createReadStream(file).pipe(res);
  })
  .listen(PORT, '127.0.0.1', () => console.log(`Serving build/ at http://localhost:${PORT}`));
