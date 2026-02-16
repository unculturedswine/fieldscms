import { Router } from 'express';
import { parseSchemas, getSchema } from '../lib/schema-parser.js';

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

  return router;
}
