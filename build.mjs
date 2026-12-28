import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.join(__dirname, 'dist');

const STATIC_FILES = [
  'index.html',
  'manifest.json',
  'sw.js',
  'icon.png',
  'icon-192.png',
  'icon-512.png',
];

const PUBLIC_FILES = [
  path.join('assets', 'aistudio', 'Daimoku_d48db643.mp3'),
];

fs.rmSync(distDir, { recursive: true, force: true });
fs.mkdirSync(distDir, { recursive: true });

for (const file of STATIC_FILES) {
  const src = path.join(__dirname, file);
  const dest = path.join(distDir, file);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(src, dest);
}

for (const relPath of PUBLIC_FILES) {
  const src = path.join(__dirname, 'public', relPath);
  const dest = path.join(distDir, relPath);
  if (fs.existsSync(src)) {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(src, dest);
  }
}

console.log('Static dist/ build completed.');
