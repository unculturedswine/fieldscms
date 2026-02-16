import { readdirSync, readFileSync, existsSync } from 'fs';
import { resolve, join } from 'path';
import yaml from 'js-yaml';
import { resolveFromCwd } from '../config.js';

export function parseSchemas(config) {
  const contentDir = resolveFromCwd(config, config.content_dir);
  if (!existsSync(contentDir)) return [];

  const entries = readdirSync(contentDir, { withFileTypes: true });
  const schemas = [];

  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const schemaPath = join(contentDir, entry.name, 'schema.yaml');
    if (!existsSync(schemaPath)) continue;

    const raw = readFileSync(schemaPath, 'utf8');
    const schema = yaml.load(raw);
    if (!schema || !schema.name) continue;

    // Default slug to folder name if not specified
    if (!schema.slug) schema.slug = entry.name;

    schemas.push(schema);
  }

  return schemas.sort((a, b) => a.name.localeCompare(b.name));
}

export function getSchema(config, typeSlug) {
  const schemas = parseSchemas(config);
  return schemas.find(s => s.slug === typeSlug) || null;
}
