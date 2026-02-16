#!/usr/bin/env node

import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';
import { existsSync } from 'fs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const command = process.argv[2];

if (command === 'dev') {
  const configPath = resolve(process.cwd(), 'fields.config.yaml');
  if (!existsSync(configPath)) {
    console.error('Error: fields.config.yaml not found in current directory.');
    console.error('Run "fields init" to create one, or cd into your project directory.');
    process.exit(1);
  }
  const { startServer } = await import('../server/index.js');
  startServer();
} else if (command === 'init') {
  const { writeFileSync, mkdirSync } = await import('fs');

  if (!existsSync('fields.config.yaml')) {
    writeFileSync('fields.config.yaml', `content_dir: ./content
media_dir: ./public/media
media_public_path: /media
port: 4444
`);
    console.log('Created fields.config.yaml');
  }

  mkdirSync('content/blog', { recursive: true });
  mkdirSync('public/media', { recursive: true });

  if (!existsSync('content/blog/schema.yaml')) {
    writeFileSync('content/blog/schema.yaml', `name: Blog Post
slug: blog
icon: pencil
sortable: true
fields:
  - name: title
    type: text
    label: Post Title
    required: true

  - name: slug
    type: slug
    from: title

  - name: publish_date
    type: date
    label: Publish Date
    default: today

  - name: featured_image
    type: image
    label: Featured Image

  - name: excerpt
    type: textarea
    label: Excerpt
    max: 200

  - name: featured
    type: toggle
    label: Featured Post
    default: false
`);
    console.log('Created content/blog/schema.yaml');
  }

  console.log('Fields project initialized! Run "fields dev" to start editing.');
} else if (command === 'create') {
  const typeName = process.argv[3];
  if (!typeName) {
    console.error('Usage: fields create <type-name>');
    process.exit(1);
  }
  const { writeFileSync, mkdirSync } = await import('fs');
  const dir = `content/${typeName}`;
  mkdirSync(dir, { recursive: true });
  if (!existsSync(`${dir}/schema.yaml`)) {
    const label = typeName.charAt(0).toUpperCase() + typeName.slice(1);
    writeFileSync(`${dir}/schema.yaml`, `name: ${label}
slug: ${typeName}
fields:
  - name: title
    type: text
    label: Title
    required: true

  - name: slug
    type: slug
    from: title
`);
    console.log(`Created ${dir}/schema.yaml`);
  }
} else {
  console.log(`Fields CMS v0.1.0

Usage:
  fields dev      Start the editor
  fields init     Initialize a new project
  fields create   Create a new content type
`);
}
