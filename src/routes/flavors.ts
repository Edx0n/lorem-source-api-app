import { Router } from 'express';
import * as service from '../services/lorem.service.js';
import { CreateFlavorSchema } from '../schemas/index.js';

const router = Router();

router.get('/', (req, res) => res.json(service.getAll()));
router.get('/:id', (req, res) => {
  const item = service.getById(req.params.id);
  item ? res.json(item) : res.status(404).json({ error: 'Not Found' });
});
router.post('/', (req, res) => {
  const parsed = CreateFlavorSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json(parsed.error);
  res.status(201).json(service.create(parsed.data));
});
router.patch('/:id', (req, res) => {
  const updated = service.update(req.params.id, req.body);
  updated ? res.json(updated) : res.status(404).json({ error: 'Not Found' });
});
router.delete('/:id', (req, res) => {
  service.remove(req.params.id) ? res.status(204).send() : res.status(404).send();
});

export default router;