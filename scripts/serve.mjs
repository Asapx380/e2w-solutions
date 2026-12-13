import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { resolve, extname, sep, relative } from 'node:path';
const root = resolve(import.meta.dirname, '..');
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ttf': 'font/ttf',
  '.woff2': 'font/woff2',
  '.webp': 'image/webp',
  '.xml': 'application/xml',
  '.txt': 'text/plain; charset=utf-8',
};
http
  .createServer(async (req, res) => {
    try {
      const url = new URL(req.url, 'http://localhost');
      const file = resolve(
        root,
        '.' + decodeURIComponent(url.pathname) + (url.pathname.endsWith('/') ? 'index.html' : ''),
      );
      if (
        !file.startsWith(root + sep) ||
        relative(root, file)
          .split(sep)
          .some((part) => part.startsWith('.')) ||
        !Object.keys(types).includes(extname(file))
      ) {
        res.writeHead(403).end();
        return;
      }
      res.setHeader('Content-Type', types[extname(file)] || 'application/octet-stream');
      res.end(await readFile(file));
    } catch {
      res
        .writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' })
        .end(await readFile(resolve(root, '404.html')));
    }
  })
  .listen(8772, '127.0.0.1', () => console.log('E2W: http://127.0.0.1:8772'));
