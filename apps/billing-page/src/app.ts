import express, { Express } from 'express';
import { placeholderRouter } from './routes/placeholder';

export function createApp(): Express {
  const app = express();
  app.use(express.json());
  app.use(placeholderRouter);
  return app;
}
