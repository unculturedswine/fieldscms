import { Router } from 'express';
import { mkdirSync, writeFileSync } from 'fs';
import { join } from 'path';
import yaml from 'js-yaml';
import { parseSchemas, getSchema } from '../lib/schema-parser.js';
import { resolveFromCwd } from '../config.js';
import { presets, getCustomSchema } from '../lib/schema-presets.js';

export default function schemasRouter(config) {
  const router = Router();

  router.get('/', (req, res) => {
    const schemas = parseSchemas(config);
    res.json(schemas);
  });

  router.get('/:type', (req, res) => {
    const schema = getSchema(config, req.params.type);
    if (!schema) return res.status(404).json({ error: 'Content type not found' });
    res.json(schema);
  });

  router.post('/setup', (req, res) => {
    const { types } = req.body;
    if (!Array.isArray(types) || types.length === 0) {
      return res.status(400).json({ error: 'types must be a non-empty array' });
    }

    const contentDir = resolveFromCwd(config, config.content_dir);
    const created = [];

    for (const type of types) {
      const isCustomObj = typeof type === 'object' && type.name;
      const schema = isCustomObj
        ? getCustomSchema(type.name, type.icon)
        : presets[type] || getCustomSchema(type);
      const slug = schema.slug;
      const dir = join(contentDir, slug);

      mkdirSync(dir, { recursive: true });
      writeFileSync(join(dir, 'schema.yaml'), yaml.dump(schema, { lineWidth: -1 }));
      created.push(slug);
    }

    res.json({ created });
  });

  return router;
}
