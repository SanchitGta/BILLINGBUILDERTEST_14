import { Router } from 'express';
import { adminAuth } from '../middleware/adminAuth';

export const placeholderRouter = Router();

placeholderRouter.get('/admin/placeholder', adminAuth, (_req, res) => {
  res.status(200).json({ ok: true, message: 'admin dashboard placeholder route' });
});
