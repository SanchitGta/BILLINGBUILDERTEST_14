import { Router } from 'express';
import { requireAuthJwt } from '../middleware/requireAuthJwt';

export const placeholderRouter = Router();

placeholderRouter.get('/billing/placeholder', requireAuthJwt, (_req, res) => {
  res.status(200).json({ ok: true, message: 'billing page placeholder route' });
});
