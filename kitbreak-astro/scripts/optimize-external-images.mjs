import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const OUT_DIR = 'public/images/optimized';

const jobs = [
  // Client logos
  { url: 'https://kitbreak.com/wp-content/uploads/2026/02/logo-michelin-cinza.jpg.webp', name: 'client-michelin.webp', resize: { height: 120 } },
  { url: 'https://kitbreak.com/wp-content/uploads/2026/02/logo-itau-cinza.jpg.webp', name: 'client-itau.webp', resize: { height: 120 } },
  { url: 'https://kitbreak.com/wp-content/uploads/2026/02/logo-petrobras-cinza.jpg.webp', name: 'client-petrobras.webp', resize: { height: 120 } },
  { url: 'https://kitbreak.com/wp-content/uploads/2026/02/logo-papelex-cinza.jpg.webp', name: 'client-papelex.webp', resize: { height: 120 } },
  { url: 'https://kitbreak.com/wp-content/uploads/2026/02/logo-red-bull-cinza.jpg.webp', name: 'client-redbull.webp', resize: { height: 120 } },
  { url: 'https://kitbreak.com/wp-content/uploads/2026/02/logo-profarma-cinza.jpg.webp', name: 'client-profarma.webp', resize: { height: 120 } },
  { url: 'https://kitbreak.com/wp-content/uploads/2026/02/Logo-samart-fit-cinza.jpg.webp', name: 'client-smartfit.webp', resize: { height: 120 } },
  { url: 'https://kitbreak.com/wp-content/uploads/2026/02/logo-body-tech-cinza.jpg.webp', name: 'client-bodytech.webp', resize: { height: 120 } },
  // Blog post featured images
  { url: 'https://kitbreak.com/wp-content/uploads/2026/02/pausa-lanche-evento-corporativo.jpg.webp', name: 'post-pausa-lanche-evento-corporativo.webp', resize: { width: 960 } },
  { url: 'https://kitbreak.com/wp-content/uploads/2026/06/Entrega-de-kit-lanche-para-excursao-escolar-RJ.jpg', name: 'post-entrega-kit-lanche-escolar.webp', resize: { width: 960 } },
  { url: 'https://kitbreak.com/wp-content/uploads/2026/06/Kit-lanche-para-viagem-de-onibus-RJ.jpg', name: 'post-kit-lanche-viagem-onibus.webp', resize: { width: 960 } },
  { url: 'https://kitbreak.com/wp-content/uploads/2026/02/kit-lanche-box-evento-corporativo.jpg.webp', name: 'post-kit-lanche-box-evento.webp', resize: { width: 960 } },
  { url: 'https://kitbreak.com/wp-content/uploads/2026/02/kit-lanche-evento-organizado.jpg.webp', name: 'post-kit-lanche-evento-organizado.webp', resize: { width: 960 } },
  // Site assets
  { url: 'https://kitbreak.com/wp-content/uploads/2026/05/kit-lanche-rj.jpg', name: 'og-image.webp', resize: { width: 1200, height: 630, fit: 'cover' } },
];

await fs.mkdir(OUT_DIR, { recursive: true });

for (const job of jobs) {
  try {
    const res = await fetch(job.url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const buffer = Buffer.from(await res.arrayBuffer());
    const outPath = path.join(OUT_DIR, job.name);

    let pipeline = sharp(buffer);
    const meta = await pipeline.metadata();

    const hasAlpha = meta.channels === 4 || job.url.endsWith('.png');

    if (job.resize) {
      pipeline = pipeline.resize({
        ...job.resize,
        withoutEnlargement: true,
        fit: job.resize.fit || 'inside',
      });
    }

    pipeline = pipeline.webp({
      quality: 82,
      effort: 6,
      lossless: false,
      alphaQuality: hasAlpha ? 90 : undefined,
    });

    await pipeline.toFile(outPath);
    const stat = await fs.stat(outPath);
    console.log(`✓ ${job.name} (${(stat.size / 1024).toFixed(1)} KB)`);
  } catch (err) {
    console.error(`✗ ${job.name}: ${err.message}`);
    process.exitCode = 1;
  }
}
