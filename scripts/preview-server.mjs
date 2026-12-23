import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const host = '127.0.0.1';
const port = Number(process.env.PORT ?? 4174);

const routes = {
  '/': { file: path.join(rootDir, 'demo/index.html'), type: 'text/html; charset=utf-8' },
  '/index.html': { file: path.join(rootDir, 'demo/index.html'), type: 'text/html; charset=utf-8' },
  '/dist/another-power-flow-card-ha.js': {
    file: path.join(rootDir, 'dist/another-power-flow-card-ha.js'),
    type: 'application/javascript; charset=utf-8',
  },
};

const server = http.createServer((req, res) => {
  const reqPath = (req.url ?? '/').split('?')[0];
  const entry = routes[reqPath];
  if (!entry) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not found');
    return;
  }
  fs.readFile(entry.file, (err, data) => {
    if (err) {
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end(err.message);
      return;
    }
    res.writeHead(200, {
      'Content-Type': entry.type,
      'Cache-Control': 'no-store',
    });
    res.end(data);
  });
});

server.listen(port, host, () => {
  console.log(`Preview server running at http://${host}:${port}/`);
});
