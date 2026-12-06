import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { readdir, readFile, stat } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { inlineHashes } from './finalize-output.mjs';

const sourceOnly = process.argv.includes('--source-only');
const roots = sourceOnly ? ['src/assets/media', 'public'] : ['src/assets/media', 'public', 'out'];
const forbiddenPath = /(?:^|\/)(?:brand-kit|media-inbox|(?:\.env|\.dev\.vars)[^/]*|qa-artifacts|github-info\.md)(?:\/|$)/i;
const forbiddenContent = /-----BEGIN (?:[A-Z ]+ )?PRIVATE KEY-----|(?:ghp|gho|github_pat)_[A-Za-z0-9_]{22,}|(?:AKIA|ASIA)[A-Z0-9]{16}|WhatsApp (?:Image|Video)|media-inbox|brand-kit/;
const textExtensions = new Set(['.html', '.js', '.css', '.svg', '.json', '.xml', '.txt']);
let checked = 0;

for (const root of roots) {
  for (const entry of await readdir(root, { recursive: true, withFileTypes: true })) {
    if (entry.isDirectory()) continue;
    const file = join(entry.parentPath, entry.name);
    assert(entry.isFile(), `Unexpected asset type: ${file}`);
    assert(!forbiddenPath.test(file), `Private path in assets: ${file}`);
    assert((await stat(file)).size <= 25 * 1024 * 1024, `Pages asset size exceeded: ${file}`);
    const ext = extname(file);
    if (textExtensions.has(ext)) {
      const contents = await readFile(file, 'utf8');
      if (!file.endsWith('/OFL-Lato.txt')) assert(!forbiddenContent.test(contents), `Possible private content: ${file}`);
      if (ext === '.svg') {
        assert(!/<script\b|<foreignObject\b|\bon\w+\s*=|\b(?:href|src)=["']https?:/i.test(contents), `Unsafe SVG: ${file}`);
      }
    }
    if (file.startsWith('src/assets/')) {
      assert.equal(ext, '.webp', `Unexpected original media: ${file}`);
      const data = await readFile(file);
      assert(!data.includes(Buffer.from('EXIF')) && !data.includes(Buffer.from('XMP ')), `Metadata in ${file}`);
    }
    checked++;
  }
}

if (!sourceOnly) {
  const headers = await readFile('out/_headers', 'utf8');
  assert(!/unsafe-inline|unsafe-eval|__STATIC_CSP__/.test(headers));
  assert(headers.includes("frame-ancestors 'none'"));
  for (const file of ['index.html', 'parking-rates/index.html', 'monthly-parking/index.html', 'location/index.html', 'contact/index.html', 'privacy/index.html', '404.html']) {
    const html = await readFile(join('out', file), 'utf8');
    const policy = html.match(/<meta http-equiv="Content-Security-Policy" content="([^"]+)">/)?.[1];
    assert(policy && !/unsafe-inline|unsafe-eval/.test(policy), `Missing or invalid CSP in ${file}`);
    for (const hash of [...inlineHashes(html, 'script'), ...inlineHashes(html, 'style')]) {
      assert(policy.includes(hash), `Missing CSP hash for ${file}`);
    }
    for (const [, asset] of html.matchAll(/(?:src|href|poster)="(\/(?:_next|brand|fonts|media|walkthrough)\/[^"]+)"/g)) {
      assert(existsSync(join('out', asset)), `Missing asset ${asset} referenced by ${file}`);
    }
    for (const [, entries] of html.matchAll(/\bsrcset="([^"]+)"/gi)) {
      for (const entry of entries.split(',')) {
        const asset = entry.trim().split(/\s+/)[0];
        assert(asset.startsWith('/media/') && existsSync(join('out', asset)), `Missing responsive image ${asset} in ${file}`);
      }
    }
  }
  assert(await readFile('out/sitemap.xml', 'utf8'));
}
console.log(`Checked ${checked} ${sourceOnly ? 'source and public' : 'source, public and built'} assets.`);
