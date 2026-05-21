import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const inputDir = path.resolve(__dirname, '../../');
const outputDir = path.resolve(__dirname, '../public/images');

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

const files = [
  { file: 'logo.jpeg', name: 'logo.webp' },
  { file: 'product 1.jpeg', name: 'continuous-band-sealer.webp' },
  { file: 'product 2.jpeg', name: 'vacuum-packaging-machine.webp' },
  { file: 'product 3.jpeg', name: 'pedal-sealing-machine.webp' },
  { file: 'product 4.jpeg', name: 'automatic-pouch-sealer.webp' }
];

async function processImages() {
  for (const { file, name } of files) {
    const inputPath = path.join(inputDir, file);
    const outputPath = path.join(outputDir, name);

    if (fs.existsSync(inputPath)) {
      try {
        await sharp(inputPath)
          .webp({ quality: 80 })
          .toFile(outputPath);
        console.log(`Optimized ${file} to ${name}`);
      } catch (err) {
        console.error(`Error processing ${file}:`, err);
      }
    } else {
      console.warn(`File not found: ${inputPath}`);
    }
  }
}

processImages();
