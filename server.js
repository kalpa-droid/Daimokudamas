import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

const PRIVATE_FILES = new Set([
  '/server.js',
  '/package.json',
  '/package-lock.json',
  '/metadata.json',
  '/vercel.json',
  '/README.md',
  '/build.mjs',
]);

app.use((req, res, next) => {
  if (PRIVATE_FILES.has(req.path)) {
    return res.status(404).send('Not found');
  }
  return next();
});

app.use(express.static(path.join(__dirname, 'public'), { dotfiles: 'ignore' }));
app.use(express.static(__dirname, { dotfiles: 'ignore' }));

app.use((req, res, next) => {
  if (req.method === 'GET' && !req.path.includes('.')) {
    return res.sendFile(path.join(__dirname, 'index.html'));
  }
  return next();
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Daimokudamas server running on http://0.0.0.0:${PORT}`);
});
