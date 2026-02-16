# Fields CMS

A lightweight, local-first CMS for static site generators. Define content types with YAML schemas, edit through a generated UI, and output frontmatter `.md` files that Astro, Hugo, Eleventy, Next.js, and others read natively.

No database. No auth. No bloat.

## How It Works

1. Define content types via YAML schema files in your project
2. Run `npx fields dev`
3. Edit content through a clean, form-based UI at `http://localhost:4444`
4. Fields writes `.md` files with YAML frontmatter to your content directory
5. Your static site generator reads those files as it normally would

If you've used ACF (Advanced Custom Fields) in WordPress, this will feel familiar — same mental model, applied to the static site world.

## Quick Start

```bash
npx fields init
npx fields dev
```

Or clone the example project to see it in action:

```bash
git clone https://github.com/unculturedswine/fieldscms.git
cd fieldscms
npm install
npm run build:ui
cd example
node ../bin/fields.js dev
```

## Configuration

### fields.config.yaml

```yaml
content_dir: ./content
media_dir: ./public/media
media_public_path: /media
port: 4444
```

### Schema Example

Each content type gets a folder with a `schema.yaml`:

```yaml
name: Blog Post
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
```

## CLI Commands

```bash
fields dev              # Start the editor
fields init             # Initialize a new project
fields create <type>    # Scaffold a new content type
```

## Progress

### Done

- [x] Schema parser and config loader
- [x] Entry manager (read/write frontmatter `.md` files)
- [x] Express API (schemas, entries CRUD, media upload)
- [x] CLI (`dev`, `init`, `create`)
- [x] Editor UI with sidebar, entry list, and entry editor
- [x] Phase 1 field types — text, textarea, number, toggle, select, date, image, slug
- [x] Phase 2 field types — repeater, group, richtext, gallery, multiselect, url, email
- [x] Media upload and media library
- [x] Drag-and-drop entry reordering
- [x] Duplicate and delete entries
- [x] Toast notifications

### Up Next

- [ ] Auto-save with unsaved changes warning
- [ ] Keyboard shortcuts (save, navigation)
- [ ] Schema hot-reload on file change
- [ ] Content search and filtering
- [ ] Publish to npm (`npx fields dev`)
- [ ] Authentication and multi-user support
- [ ] Content versioning / revision history
- [ ] Webhooks and build triggers
- [ ] Internationalization / multi-language content

## Field Types

| Type | Description |
|------|-------------|
| `text` | Single-line text input |
| `textarea` | Multi-line text input with optional character limit |
| `number` | Numeric input with min/max/step |
| `toggle` | Boolean switch |
| `select` | Dropdown select |
| `multiselect` | Multi-option checkbox group |
| `date` | Date picker |
| `image` | Image upload with media library |
| `gallery` | Multi-image selector |
| `slug` | Auto-generated URL slug from another field |
| `richtext` | Basic WYSIWYG (bold, italic, links, lists) |
| `repeater` | Sortable list of nested field groups |
| `group` | Collapsible fieldset with nested fields |
| `url` | URL input with validation |
| `email` | Email input with validation |

## Design Principles

1. **Convention over configuration.** Sensible defaults for everything.
2. **Files are the source of truth.** No database, no lock-in. Stop using Fields and your content still works.
3. **Minimal dependencies.** If it can be built in 50 lines, build it.
4. **ACF mental model.** If you've used ACF, Fields should feel familiar.
5. **Framework agnostic.** Outputs standard frontmatter — works with any static site generator.

## License

MIT
