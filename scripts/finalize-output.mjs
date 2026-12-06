import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

export function inlineHashes(html, tag) {
  const elements = html.matchAll(new RegExp(`<${tag}\\b([^>]*)>([\\s\\S]*?)</${tag}>`, 'gi'));
  return [...new Set([...elements]
    .filter(([, attrs, content]) => content && !(tag === 'script' && /(?:^|\s)src\s*=/i.test(attrs)))
    .map(([, , content]) => `'sha256-${createHash('sha256').update(content.replace(/\r\n?/g, '\n')).digest('base64')}'`))].sort();
}

export async function finalizeOutput(root = 'out') {
  for (const file of await readdir(root, { recursive: true })) {
    if (!file.endsWith('.html')) continue;
    const path = join(root, file);
    const html = await readFile(path, 'utf8');
    if (!/<head(?:\s[^>]*)?>/i.test(html)) throw new Error(`Missing document head in ${file}`);
    if (/http-equiv="Content-Security-Policy"/i.test(html)) continue;
    const csp = [
      "default-src 'none'",
      "base-uri 'none'",
      "form-action 'none'",
      "img-src 'self'",
      "media-src 'self'",
      "font-src 'self'",
      "connect-src 'self'",
      `script-src 'self' ${inlineHashes(html, 'script').join(' ')}`.trim(),
      `style-src 'self' ${inlineHashes(html, 'style').join(' ')}`.trim(),
    ].join('; ');
    const meta = `<meta http-equiv="Content-Security-Policy" content="${csp}">`;
    const withPolicy = html.replace(/(<head(?:\s[^>]*)?>(?:<meta charset="[^"]+"\s*\/?>)?)/i, `$1${meta}`);
    await writeFile(path, withPolicy);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await finalizeOutput();
}
