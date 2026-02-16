import express from 'express';
import cors from 'cors';
import { dirname, resolve } from 'path';
import { fileURLToPath } from 'url';
import { existsSync } from 'fs';
import { loadConfig, resolveFromCwd } from './config.js';
import { parseSchemas } from './lib/schema-parser.js';
import schemasRouter from './routes/schemas.js';
import entriesRouter from './routes/entries.js';
import mediaRouter from './routes/media.js';

const __dirname = dirname(fileURLToPath(import.meta.url));

export function startServer(cwd) {
  const config = loadConfig(cwd);
  const app = express();

  app.use(cors());
  app.use(express.json({ limit: '10mb' }));

  // API routes
  app.use('/api/schemas', schemasRouter(config));
  app.use('/api/entries', entriesRouter(config));
  app.use('/api/media', mediaRouter(config));

  // Serve uploaded media files
  const mediaDir = resolveFromCwd(config, config.media_dir);
  if (existsSync(mediaDir)) {
    app.use(config.media_public_path, express.static(mediaDir));
  }

  // Serve the built UI
  const distDir = resolve(__dirname, '..', 'dist');
  if (existsSync(distDir)) {
    app.use(express.static(distDir));
    app.get('*', (req, res) => {
      res.sendFile(resolve(distDir, 'index.html'));
    });
  } else {
    app.get('/', (req, res) => {
      res.send('Fields CMS — UI not built yet. Run "npm run build:ui" in the fields package.');
    });
  }

  const port = config.port || 4444;
  const schemas = parseSchemas(config);

  app.listen(port, () => {
    console.log(`\nFields is running at http://localhost:${port} — ${schemas.length} content type${schemas.length !== 1 ? 's' : ''} loaded\n`);
    schemas.forEach(s => console.log(`  • ${s.name} (${s.slug})`));
    console.log('');
  });
}
