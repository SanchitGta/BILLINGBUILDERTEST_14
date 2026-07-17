import jwt from 'jsonwebtoken';

export interface AuthJwtPayload {
  orgId: string;
  userId: string;
  [key: string]: unknown;
}

export class AuthJwtError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'AuthJwtError';
  }
}

/**
 * Validates the end-user auth JWT passed by the host app to the embeddable billing page
 * (see PRD 4.1: "JWT validated server-side on load"). Defaults to AUTH_JWT_SECRET so callers
 * don't need to thread the secret through every call site.
 */
export function verifyAuthJwt(token: string, secret: string | undefined = process.env.AUTH_JWT_SECRET): AuthJwtPayload {
  if (!secret) {
    throw new AuthJwtError('AUTH_JWT_SECRET is not configured');
  }

  let decoded: string | jwt.JwtPayload;
  try {
    decoded = jwt.verify(token, secret);
  } catch (err) {
    throw new AuthJwtError('Invalid or expired auth token');
  }

  if (typeof decoded === 'string') {
    throw new AuthJwtError('Invalid auth token payload');
  }

  return decoded as AuthJwtPayload;
}
