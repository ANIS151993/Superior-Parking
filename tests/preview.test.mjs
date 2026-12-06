import assert from 'node:assert/strict';
import { once } from 'node:events';
import { mkdtemp, mkdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { PassThrough } from 'node:stream';
import { test } from 'node:test';
import { createPreviewServer } from '../scripts/preview.mjs';

test('the static preview serves routes, redirects and 404s without a listening socket', async (context) => {
  const directory = await mkdtemp(join(tmpdir(), 'superior-parking-preview-'));
  context.after(() => rm(directory, { recursive: true, force: true }));
  await mkdir(join(directory, 'parking-rates'));
  await Promise.all([
    writeFile(join(directory, 'parking-rates/index.html'), '<h1>Parking rates</h1>'),
    writeFile(join(directory, '404.html'), '<h1>Page not found</h1>'),
    writeFile(join(directory, 'sitemap.xml'), '<urlset />'),
  ]);

  const server = createPreviewServer(directory);

  async function request(url, method = 'GET') {
    const response = new PassThrough();
    let result;
    let body = '';
    response.setEncoding('utf8');
    response.on('data', (chunk) => { body += chunk; });
    response.writeHead = (status, headers = {}) => {
      result = { status, headers };
      return response;
    };
    const done = once(response, 'end');
    server.emit('request', { url, method }, response);
    await done;
    return { ...result, body };
  }

  assert.deepEqual(await request('/parking-rates/'), {
    status: 200, headers: { 'content-type': 'text/html; charset=utf-8' }, body: '<h1>Parking rates</h1>',
  });
  assert.deepEqual(await request('/parking-rates?ref=home'), {
    status: 308, headers: { location: '/parking-rates/?ref=home' }, body: '',
  });
  assert.deepEqual(await request('/sitemap.xml', 'HEAD'), {
    status: 200, headers: { 'content-type': 'application/xml' }, body: '',
  });
  assert.deepEqual(await request('/missing/'), {
    status: 404, headers: { 'content-type': 'text/html; charset=utf-8' }, body: '<h1>Page not found</h1>',
  });
  assert.equal((await request('/..%2fsecret')).status, 400);
  assert.equal((await request('/%zz')).status, 400);
});
