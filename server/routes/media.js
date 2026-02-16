import { Router } from 'express';
import multer from 'multer';
import { listMedia, ensureMediaDir, deleteMedia } from '../lib/media-adapter.js';

export default function mediaRouter(config) {
  const router = Router();

  const storage = multer.diskStorage({
    destination: (req, file, cb) => {
      const dir = ensureMediaDir(config);
      cb(null, dir);
    },
    filename: (req, file, cb) => {
      // Keep original name but make it safe
      const safe = file.originalname
        .replace(/[^a-zA-Z0-9._-]/g, '-')
        .replace(/-+/g, '-');
      cb(null, safe);
    },
  });
  const upload = multer({ storage });

  router.get('/', (req, res) => {
    const files = listMedia(config);
    res.json(files);
  });

  router.post('/upload', upload.single('file'), (req, res) => {
    if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
    res.json({
      filename: req.file.filename,
      publicUrl: `${config.media_public_path}/${req.file.filename}`,
    });
  });

  router.delete('/:filename', (req, res) => {
    const success = deleteMedia(config, req.params.filename);
    if (!success) return res.status(404).json({ error: 'File not found' });
    res.json({ success: true });
  });

  return router;
}
