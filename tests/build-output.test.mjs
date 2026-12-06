import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { finalizeOutput, inlineHashes } from '../scripts/finalize-output.mjs';

test('hashes inline content as parsed by the browser', () => {
  const text = 'console.log("local")\n';
  const hash = createHash('sha256').update(text).digest('base64');
  const html = '<script data-src="/metadata">console.log("local")\r\n</script>'
    + '<script src="/module.js"></script>';

  assert.deepEqual(inlineHashes(html, 'script'), [`'sha256-${hash}'`]);
});

test('writes per-page CSP while retaining Pages frame protection', async (context) => {
  const directory = await mkdtemp(join(tmpdir(), 'superior-parking-output-'));
  context.after(() => rm(directory, { recursive: true, force: true }));
  const html = '<html><head><meta charset="utf-8"><script>console.log("local")</script><style>body{color:navy}</style></head><body></body></html>';
  const other = '<html><head><script>console.log("other")</script></head><body></body></html>';
  await Promise.all([
    writeFile(join(directory, 'index.html'), html),
    writeFile(join(directory, 'other.html'), other),
    writeFile(join(directory, '_headers'), await readFile(new URL('../public/_headers', import.meta.url))),
  ]);

  await finalizeOutput(directory);
  const headers = await readFile(join(directory, '_headers'), 'utf8');

  assert.match(headers, /Content-Security-Policy: frame-ancestors 'none'/);
  const page = await readFile(join(directory, 'index.html'), 'utf8');
  const otherPage = await readFile(join(directory, 'other.html'), 'utf8');
  assert.match(page, /<head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'/);
  assert.doesNotMatch(page, /unsafe-inline|unsafe-eval/);
  assert.doesNotMatch(headers, /__STATIC_CSP__|unsafe-inline|unsafe-eval/);
  for (const hash of [...inlineHashes(html, 'script'), ...inlineHashes(html, 'style')]) {
    assert.ok(page.includes(hash), `Missing CSP hash ${hash}`);
    assert.ok(!otherPage.includes(hash), `Unexpected cross-page CSP hash ${hash}`);
  }
});
