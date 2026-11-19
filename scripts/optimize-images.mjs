import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
// Keep originals intact. Widths allow roughly 2x resolution at the largest
// card breakpoint; backgrounds retain their original resolution.
const groups = [
  { width: null, quality: 88, files: ['background/home.png', 'background/personal2.png', 'hojin-top-image.png', 'img-kojin/hero-family.png', 'img-connect/connect-hero.png', 'img-care-manager/hero-consultation.png', 'img-hojin-detail/hero-consultation.png', 'img-kojin/service-care.png'] },
  { width: 800, quality: 86, files: ['sp_kojin2.png', 'sp_hojin.png', 'sp_connect.png', 'img-kojin/service-declutter.png', 'img-kojin/service-moving.png', 'img-kojin/service-safety.png', 'img-kojin/service-cleaning.png', 'img-kojin/service-vacant-house.png'] },
  { width: 1200, quality: 86, files: ['img-care-manager/daily-support.png', 'img-care-manager/home-organizing.png', 'img-care-manager/facility-moving.png', 'img-care-manager/community-partnership.png', 'img-connect/connect-team.png', 'img-hojin-detail/cta-worker.png', 'sisetu-tyo.png', 'care-manager.png', 'minsei-iin.png'] },
  { width: 640, quality: 86, files: ['img-hojin-detail/declutter-before.png', 'img-hojin-detail/declutter-working.png', 'img-hojin-detail/declutter-after.png', 'img-hojin-detail/restore-before.png', 'img-hojin-detail/restore-working.png', 'img-hojin-detail/restore-after.png'] },
  { width: 360, quality: 86, files: ['hikkoshi.png', 'haikan.png', 'kusakari.png', 'img-hojin/truck_1.jpg', 'img-hojin/truck_2.jpg', 'img-hojin/truck_3.jpg'] },
  { width: 800, quality: 86, suffix: '-card', files: ['img-kojin/service-care.png'] },
];

const report = [];
for (const group of groups) {
  for (const file of group.files) {
    const source = path.join(root, 'public', file);
    const output = file.replace(/\.(png|jpe?g)$/, `${group.suffix ?? ''}.webp`);
    let pipeline = sharp(source);
    if (group.width) pipeline = pipeline.resize({ width: group.width, withoutEnlargement: true });
    const info = await pipeline.webp({ quality: group.quality, effort: 6 }).toFile(path.join(root, 'public', output));
    report.push({ source: file, output, width: info.width, height: info.height, originalBytes: (await fs.stat(source)).size, bytes: info.size });
  }
}

if (process.argv.includes('--update-references')) {
  const entries = await fs.readdir(path.join(root, 'src'), { recursive: true });
  for (const entry of entries.filter(file => /\.(tsx?|css)$/.test(file))) {
    const file = path.join(root, 'src', entry);
    const original = await fs.readFile(file, 'utf8');
    let updated = original;
    for (const item of report.filter(item => !item.output.endsWith('-card.webp'))) {
      updated = updated.replaceAll(`/${item.source}`, `/${item.output}`);
    }
    // The CTA background needs full resolution; card uses have their own file.
    if (/\.(tsx?|jsx?)$/.test(entry)) {
      updated = updated.replaceAll('/img-kojin/service-care.webp', '/img-kojin/service-care-card.webp');
    }
    if (updated !== original) await fs.writeFile(file, updated);
  }
}

await fs.writeFile(path.join(root, 'scripts/image-optimization-report.json'), JSON.stringify(report, null, 2) + '\n');
const uniqueOriginals = new Map(report.map(item => [item.source, item.originalBytes]));
const before = [...uniqueOriginals.values()].reduce((a, b) => a + b, 0);
const after = report.reduce((sum, item) => sum + item.bytes, 0);
console.log(JSON.stringify({ originals: uniqueOriginals.size, variants: report.length, before, after, reduction: `${((1 - after / before) * 100).toFixed(1)}%` }, null, 2));
