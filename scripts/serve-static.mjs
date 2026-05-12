import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize, resolve } from 'node:path';

const root = resolve('build');
const port = Number(process.argv[2] ?? 5310);

const types = new Map([
  ['.html', 'text/html; charset=utf-8'],
  ['.js', 'text/javascript; charset=utf-8'],
  ['.css', 'text/css; charset=utf-8'],
  ['.json', 'application/json; charset=utf-8'],
  ['.svg', 'image/svg+xml'],
  ['.png', 'image/png'],
  ['.jpg', 'image/jpeg'],
  ['.jpeg', 'image/jpeg'],
  ['.webp', 'image/webp'],
  ['.pdf', 'application/pdf']
]);

function resolveFile(urlPath) {
  const cleanPath = decodeURIComponent(urlPath.split('?')[0] ?? '/');
  const normalized = normalize(cleanPath).replace(/^(\.\.[/\\])+/, '');
  const candidate = join(root, normalized);

  if (!candidate.startsWith(root)) {
    return join(root, '404.html');
  }

  if (existsSync(candidate) && statSync(candidate).isFile()) {
    return candidate;
  }

  const indexCandidate = join(candidate, 'index.html');
  if (existsSync(indexCandidate)) {
    return indexCandidate;
  }

  const htmlCandidate = `${candidate}.html`;
  if (existsSync(htmlCandidate)) {
    return htmlCandidate;
  }

  return join(root, '404.html');
}

createServer((request, response) => {
  const file = resolveFile(request.url ?? '/');
  const type = types.get(extname(file)) ?? 'application/octet-stream';

  response.writeHead(existsSync(file) ? 200 : 404, {
    'content-type': type,
    'cache-control': 'no-store'
  });

  createReadStream(file).pipe(response);
}).listen(port, '127.0.0.1', () => {
  process.stdout.write(`Static preview ready at http://127.0.0.1:${port}\n`);
});
