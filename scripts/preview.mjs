import { createServer } from 'node:http';
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { extname, join, resolve, sep } from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';

const mime = {
  '.avif': 'image/avif', '.css': 'text/css', '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon', '.js': 'text/javascript', '.json': 'application/json',
  '.mp4': 'video/mp4', '.webm': 'video/webm', '.png': 'image/png', '.svg': 'image/svg+xml', '.txt': 'text/plain; charset=utf-8',
  '.webp': 'image/webp', '.woff2': 'font/woff2', '.xml': 'application/xml',
};

async function isFile(path) {
  return (await stat(path).catch(() => null))?.isFile() === true;
}

export function createPreviewServer(output = resolve('out')) {
  return createServer(async (request, response) => {
    try {
      const url = new URL(request.url, 'http://localhost');
      const pathname = decodeURIComponent(url.pathname);
      let file = resolve(output, '.' + pathname);
      if (file !== output && !file.startsWith(output + sep)) {
        response.writeHead(400).end();
        return;
      }
      if (pathname.endsWith('/')) file = join(file, 'index.html');
      if (!(await isFile(file)) && await isFile(join(file, 'index.html'))) {
        response.writeHead(308, { location: url.pathname + '/' + url.search }).end();
        return;
      }
      const found = await isFile(file);
      if (!found) file = join(output, '404.html');
      if (!(await isFile(file))) {
        response.writeHead(404).end();
        return;
      }
      response.writeHead(found ? 200 : 404, { 'content-type': mime[extname(file)] ?? 'application/octet-stream' });
      if (request.method === 'HEAD') response.end();
      else createReadStream(file).pipe(response);
    } catch {
      response.writeHead(400).end();
    }
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { values } = parseArgs({
    options: { host: { type: 'string', default: '127.0.0.1' }, port: { type: 'string', default: '4321' } },
  });
  createPreviewServer().listen(Number(values.port), values.host);
}
