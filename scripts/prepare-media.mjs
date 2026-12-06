import { mkdir } from 'node:fs/promises';
import sharp from 'sharp';

const sizes = {
  'garage-front': [360, 480, 540, 768, 1080, 1440, 1800],
  'garage-exterior': [360, 540, 768, 1080],
  'upper-deck': [360, 540, 768, 1080],
  'parking-level': [360, 540, 768, 1080],
};

await mkdir('public/media', { recursive: true });

for (const [name, widths] of Object.entries(sizes)) {
  const source = sharp(`src/assets/media/${name}.webp`);
  const { width: sourceWidth } = await source.metadata();
  const candidates = new Set(widths.map((width) => Math.min(width, sourceWidth)));
  for (const width of candidates) {
    const resized = source.clone().resize({ width, withoutEnlargement: true });
    await Promise.all([
      resized.clone().avif({ quality: 52, effort: 2 }).toFile(`public/media/${name}-${width}.avif`),
      resized.clone().webp({ quality: 80 }).toFile(`public/media/${name}-${width}.webp`),
    ]);
  }
}
