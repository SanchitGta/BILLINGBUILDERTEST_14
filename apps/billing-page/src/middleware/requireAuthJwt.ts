import { NextFunction, Request, Response } from 'express';
import { verifyAuthJwt, AuthJwtError, AuthJwtPayload } from '@billingbuilder/auth';

export interface AuthenticatedRequest extends Request {
  authJwt?: AuthJwtPayload;
}

/**
 * Gates the embeddable billing page's API routes on the end-user auth JWT the host app
 * passes in (PRD 4.1: "JWT validated server-side on load"). Accepts the token as a bearer
 * header or an `authToken` query param, matching the iframe embed's query-param context
 * passing (PRD 8.2).
 */
export function requireAuthJwt(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
  const header = req.header('authorization');
  const bearerToken = header?.startsWith('Bearer ') ? header.slice('Bearer '.length) : undefined;
  const queryToken = typeof req.query.authToken === 'string' ? req.query.authToken : undefined;
  const token = bearerToken ?? queryToken;

  if (!token) {
    res.status(401).json({ error: 'unauthorized' });
    return;
  }

  try {
    req.authJwt = verifyAuthJwt(token);
    next();
  } catch (err) {
    if (err instanceof AuthJwtError) {
      res.status(401).json({ error: 'unauthorized' });
      return;
    }
    throw err;
  }
}
