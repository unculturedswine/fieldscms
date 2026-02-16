import { readdirSync, readFileSync, writeFileSync, unlinkSync, existsSync, statSync } from 'fs';
import { resolve, join } from 'path';
import matter from 'gray-matter';
import yaml from 'js-yaml';
import { resolveFromCwd } from '../config.js';
import { generateSlug } from './slug-generator.js';

function getTypeDir(config, typeSlug) {
  return resolve(resolveFromCwd(config, config.content_dir), typeSlug);
}

export function listEntries(config, typeSlug) {
  const dir = getTypeDir(config, typeSlug);
  if (!existsSync(dir)) return [];

  const files = readdirSync(dir).filter(f => f.endsWith('.md'));
  return files.map(filename => {
    const filePath = join(dir, filename);
    const raw = readFileSync(filePath, 'utf8');
    const { data } = matter(raw);
    const stat = statSync(filePath);
    return {
      slug: filename.replace(/\.md$/, ''),
      filename,
      data,
      modified: stat.mtime.toISOString(),
    };
  }).sort((a, b) => {
    if (a.data.order !== undefined && b.data.order !== undefined) {
      return a.data.order - b.data.order;
    }
    return new Date(b.modified) - new Date(a.modified);
  });
}

export function getEntry(config, typeSlug, slug) {
  const filePath = join(getTypeDir(config, typeSlug), `${slug}.md`);
  if (!existsSync(filePath)) return null;

  const raw = readFileSync(filePath, 'utf8');
  const { data, content } = matter(raw);
  const stat = statSync(filePath);
  return {
    slug,
    filename: `${slug}.md`,
    data,
    content: content.trim(),
    modified: stat.mtime.toISOString(),
  };
}

export function createEntry(config, typeSlug, data) {
  const dir = getTypeDir(config, typeSlug);
  let slug = data.slug || generateSlug(data.title || 'untitled');

  // Ensure unique slug
  let counter = 0;
  let finalSlug = slug;
  while (existsSync(join(dir, `${finalSlug}.md`))) {
    counter++;
    finalSlug = `${slug}-${counter}`;
  }

  data.slug = finalSlug;
  const filePath = join(dir, `${finalSlug}.md`);
  const content = matter.stringify('', data);
  writeFileSync(filePath, content);

  return { slug: finalSlug, data };
}

export function updateEntry(config, typeSlug, slug, data) {
  const filePath = join(getTypeDir(config, typeSlug), `${slug}.md`);
  if (!existsSync(filePath)) return null;

  // If slug changed, rename file
  const newSlug = data.slug || slug;
  const newPath = join(getTypeDir(config, typeSlug), `${newSlug}.md`);

  const content = matter.stringify('', data);
  if (slug !== newSlug && existsSync(filePath)) {
    unlinkSync(filePath);
  }
  writeFileSync(newPath, content);

  return { slug: newSlug, data };
}

export function deleteEntry(config, typeSlug, slug) {
  const filePath = join(getTypeDir(config, typeSlug), `${slug}.md`);
  if (!existsSync(filePath)) return false;
  unlinkSync(filePath);
  return true;
}

export function duplicateEntry(config, typeSlug, slug) {
  const entry = getEntry(config, typeSlug, slug);
  if (!entry) return null;

  const dir = getTypeDir(config, typeSlug);
  let copySlug = `${slug}-copy`;
  let counter = 1;
  while (existsSync(join(dir, `${copySlug}.md`))) {
    counter++;
    copySlug = `${slug}-copy-${counter}`;
  }

  const newData = { ...entry.data, slug: copySlug };
  if (newData.title) {
    newData.title = `${newData.title} (Copy)`;
  }

  const filePath = join(dir, `${copySlug}.md`);
  const content = matter.stringify('', newData);
  writeFileSync(filePath, content);

  return { slug: copySlug, data: newData };
}

export function reorderEntries(config, typeSlug, slugs) {
  const dir = getTypeDir(config, typeSlug);
  for (let i = 0; i < slugs.length; i++) {
    const filePath = join(dir, `${slugs[i]}.md`);
    if (!existsSync(filePath)) continue;

    const raw = readFileSync(filePath, 'utf8');
    const { data } = matter(raw);
    data.order = i + 1;
    const content = matter.stringify('', data);
    writeFileSync(filePath, content);
  }
  return true;
}
