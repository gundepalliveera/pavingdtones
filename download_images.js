import fs from 'fs';
import path from 'path';
import https from 'https';

const categories = {
  hero: { count: 3, seed: 'driveway', width: 1600, height: 1200, dir: 'public/images/hero' },
  interlocking: { count: 12, seed: 'pavers', width: 800, height: 600, dir: 'public/images/products/interlocking' },
  cobblestone: { count: 12, seed: 'cobblestone', width: 800, height: 600, dir: 'public/images/products/cobblestone' },
  limestone: { count: 12, seed: 'limestone', width: 800, height: 600, dir: 'public/images/products/limestone' },
  wall_cladding: { count: 12, seed: 'stone_wall', width: 800, height: 600, dir: 'public/images/products/wall_cladding' },
  detail: { count: 4, seed: 'stone_texture', width: 800, height: 600, dir: 'public/images/product_detail' },
  projects: { count: 6, seed: 'landscape', width: 800, height: 600, dir: 'public/images/projects' },
  gallery: { count: 8, seed: 'patio', width: 800, height: 600, dir: 'public/images/gallery' }
};

async function downloadImage(url, dest) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      if (res.statusCode === 302 || res.statusCode === 301) {
        downloadImage(res.headers.location, dest).then(resolve).catch(reject);
        return;
      }
      if (res.statusCode !== 200) {
        reject(new Error(`Failed to download ${url}: ${res.statusCode}`));
        return;
      }
      const file = fs.createWriteStream(dest);
      res.pipe(file);
      file.on('finish', () => {
        file.close(resolve);
      });
    }).on('error', (err) => {
      fs.unlink(dest, () => reject(err));
    });
  });
}

async function run() {
  for (const [cat, info] of Object.entries(categories)) {
    fs.mkdirSync(info.dir, { recursive: true });
    console.log(`Downloading ${cat}...`);
    
    // Download just 1 image per category to save time
    const url = `https://picsum.photos/seed/${info.seed}1/${info.width}/${info.height}`;
    const baseDest = path.join(info.dir, `1.jpg`);
    await downloadImage(url, baseDest);
    
    // Copy to the rest
    for (let i = 2; i <= info.count; i++) {
      fs.copyFileSync(baseDest, path.join(info.dir, `${i}.jpg`));
    }
    console.log(`Finished ${cat}`);
  }
}

run().catch(console.error);
