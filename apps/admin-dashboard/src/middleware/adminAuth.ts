import { NextFunction, Request, Response } from 'express';

/**
 * Placeholder admin auth middleware: compares a bearer token against ADMIN_AUTH_TOKEN.
 * This is a stub for the Admin Config Dashboard's internal auth (PRD 10.1) — replace with
 * the real internal auth/SSO integration in a later story.
 */
export function adminAuth(req: Request, res: Response, next: NextFunction): void {
  const expectedToken = process.env.ADMIN_AUTH_TOKEN;
  const header = req.header('authorization');
  const token = header?.startsWith('Bearer ') ? header.slice('Bearer '.length) : undefined;

  if (!expectedToken || !token || token !== expectedToken) {
    res.status(401).json({ error: 'unauthorized' });
    return;
  }

  next();
}
