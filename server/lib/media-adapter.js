import { readdirSync, statSync, unlinkSync, existsSync, mkdirSync } from 'fs';
import { join, extname } from 'path';
import { resolveFromCwd } from '../config.js';

const MIME_TYPES = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.pdf': 'application/pdf',
};

export function listMedia(config) {
  const mediaDir = resolveFromCwd(config, config.media_dir);
  if (!existsSync(mediaDir)) return [];

  const files = readdirSync(mediaDir).filter(f => !f.startsWith('.'));
  return files.map(filename => {
    const filePath = join(mediaDir, filename);
    const stat = statSync(filePath);
    if (!stat.isFile()) return null;
    const ext = extname(filename).toLowerCase();
    return {
      filename,
      path: filePath,
      publicUrl: `${config.media_public_path}/${filename}`,
      size: stat.size,
      mimetype: MIME_TYPES[ext] || 'application/octet-stream',
      modified: stat.mtime.toISOString(),
    };
  }).filter(Boolean);
}

export function ensureMediaDir(config) {
  const mediaDir = resolveFromCwd(config, config.media_dir);
  mkdirSync(mediaDir, { recursive: true });
  return mediaDir;
}

export function deleteMedia(config, filename) {
  const mediaDir = resolveFromCwd(config, config.media_dir);
  const filePath = join(mediaDir, filename);
  if (!existsSync(filePath)) return false;
  unlinkSync(filePath);
  return true;
}
