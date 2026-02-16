import { Router } from 'express';
import {
  listEntries,
  getEntry,
  createEntry,
  updateEntry,
  deleteEntry,
  duplicateEntry,
  reorderEntries,
} from '../lib/entry-manager.js';

export default function entriesRouter(config) {
  const router = Router();

  // Reorder entries — must be before /:slug to avoid conflict
  router.put('/:type/reorder', (req, res) => {
    const { slugs } = req.body;
    if (!Array.isArray(slugs)) return res.status(400).json({ error: 'slugs array required' });
    reorderEntries(config, req.params.type, slugs);
    res.json({ success: true });
  });

  // List entries
  router.get('/:type', (req, res) => {
    const entries = listEntries(config, req.params.type);
    res.json(entries);
  });

  // Get single entry
  router.get('/:type/:slug', (req, res) => {
    const entry = getEntry(config, req.params.type, req.params.slug);
    if (!entry) return res.status(404).json({ error: 'Entry not found' });
    res.json(entry);
  });

  // Create entry
  router.post('/:type', (req, res) => {
    try {
      const result = createEntry(config, req.params.type, req.body.data || {});
      res.status(201).json(result);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // Update entry
  router.put('/:type/:slug', (req, res) => {
    const result = updateEntry(config, req.params.type, req.params.slug, req.body.data || {});
    if (!result) return res.status(404).json({ error: 'Entry not found' });
    res.json(result);
  });

  // Delete entry
  router.delete('/:type/:slug', (req, res) => {
    const success = deleteEntry(config, req.params.type, req.params.slug);
    if (!success) return res.status(404).json({ error: 'Entry not found' });
    res.json({ success: true });
  });

  // Duplicate entry
  router.post('/:type/:slug/duplicate', (req, res) => {
    const result = duplicateEntry(config, req.params.type, req.params.slug);
    if (!result) return res.status(404).json({ error: 'Entry not found' });
    res.status(201).json(result);
  });

  return router;
}
