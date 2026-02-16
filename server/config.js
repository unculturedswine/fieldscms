import { readFileSync, existsSync } from 'fs';
import { resolve } from 'path';
import yaml from 'js-yaml';

const defaults = {
  content_dir: './content',
  media_dir: './public/media',
  media_public_path: '/media',
  port: 4444,
};

export function loadConfig(cwd = process.cwd()) {
  const configPath = resolve(cwd, 'fields.config.yaml');
  if (!existsSync(configPath)) {
    return { ...defaults, _cwd: cwd };
  }
  const raw = readFileSync(configPath, 'utf8');
  const parsed = yaml.load(raw) || {};
  return {
    ...defaults,
    ...parsed,
    _cwd: cwd,
  };
}

export function resolveFromCwd(config, relativePath) {
  return resolve(config._cwd, relativePath);
}
