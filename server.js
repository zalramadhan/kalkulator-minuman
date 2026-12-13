import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const indexPath = path.join(__dirname, 'index.html');

app.get('/', (_req, res) => {
  res.sendFile(indexPath);
});

app.get('/favicon.svg', (_req, res) => {
  res.type('image/svg+xml');
  res.sendFile(path.join(__dirname, 'favicon.svg'));
});

app.get('/vendor/jspdf.umd.min.js', (_req, res) => {
  res.type('application/javascript');
  res.sendFile(path.join(__dirname, 'node_modules', 'jspdf', 'dist', 'jspdf.umd.min.js'));
});

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use((_req, res) => {
  res.sendFile(indexPath);
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server listening on http://0.0.0.0:${PORT}`);
});
