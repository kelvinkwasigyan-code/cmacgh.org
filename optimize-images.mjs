import sharp from 'sharp';
import { statSync, existsSync } from 'fs';
import { resolve } from 'path';

const PUBLIC = resolve('public');

function mb(bytes) { return (bytes / 1024 / 1024).toFixed(2) + ' MB'; }
function sz(f) { try { return statSync(f).size; } catch { return 0; } }

const tasks = [
  { i: PUBLIC+'/hero-tech.jpg',     o: PUBLIC+'/hero-tech.webp',     w: 1920, q: 82 },
  { i: PUBLIC+'/hero-agro.jpg',     o: PUBLIC+'/hero-agro.webp',     w: 1920, q: 82 },
  { i: PUBLIC+'/hero-science.jpg',  o: PUBLIC+'/hero-science.webp',  w: 1920, q: 82 },
  { i: PUBLIC+'/hero-image2.jpg',   o: PUBLIC+'/hero-image2.webp',   w: 1920, q: 80 },
  { i: PUBLIC+'/Client-Fieldwork.png', o: PUBLIC+'/fieldwork-poster.jpg',  w: 1280, q: 72, fmt: 'jpeg' },
  { i: PUBLIC+'/Client-Fieldwork.png', o: PUBLIC+'/fieldwork-poster.webp', w: 1280, q: 72 },
  { i: PUBLIC+'/greenhouse.png',    o: PUBLIC+'/greenhouse.webp',    w: 1200, q: 82 },
  { i: PUBLIC+'/real-agricultural-impact.png',   o: PUBLIC+'/real-agricultural-impact.webp',   w: 800, q: 80 },
  { i: PUBLIC+'/real-ai-research-lab.png',       o: PUBLIC+'/real-ai-research-lab.webp',       w: 800, q: 80 },
  { i: PUBLIC+'/real-capacity-building.png',     o: PUBLIC+'/real-capacity-building.webp',     w: 800, q: 80 },
  { i: PUBLIC+'/real-crop-disease.png',          o: PUBLIC+'/real-crop-disease.webp',          w: 800, q: 80 },
  { i: PUBLIC+'/real-data-science-center.png',   o: PUBLIC+'/real-data-science-center.webp',   w: 800, q: 80 },
  { i: PUBLIC+'/real-precision-agriculture.png', o: PUBLIC+'/real-precision-agriculture.webp', w: 800, q: 80 },
  { i: PUBLIC+'/real-healthcare-impact.png',     o: PUBLIC+'/real-healthcare-impact.webp',     w: 800, q: 80 },
  { i: PUBLIC+'/real-yield-prediction.png',      o: PUBLIC+'/real-yield-prediction.webp',      w: 800, q: 80 },
  { i: PUBLIC+'/medical-computin(2).jpeg', o: PUBLIC+'/medical-computing-1.webp', w: 800, q: 82 },
  { i: PUBLIC+'/medical-computing.jpeg',   o: PUBLIC+'/medical-computing-2.webp', w: 800, q: 82 },
];

async function run() {
  console.log('\n  C-MAC Ghana - Image Optimization\n');
  for (const t of tasks) {
    if (!existsSync(t.i)) { console.warn('  SKIP:', t.i); continue; }
    const orig = sz(t.i);
    let p = sharp(t.i).resize({ width: t.w, withoutEnlargement: true });
    p = t.fmt === 'jpeg' ? p.jpeg({ quality: t.q, mozjpeg: true }) : p.webp({ quality: t.q });
    await p.toFile(t.o);
    const now = sz(t.o);
    const pct = ((1 - now / orig) * 100).toFixed(1);
    const name = t.i.split('/').pop().split('\\').pop();
    console.log('  ' + (now < orig ? 'OK  ' : 'WARN') + ' ' + name.padEnd(42) + mb(orig).padStart(8) + ' -> ' + mb(now).padStart(8) + '  ' + pct + '% saved');
  }
  console.log('\n  Done.\n');
}

run().catch(e => { console.error(e); process.exit(1); });
