import jwt from 'jsonwebtoken';
import { verifyAuthJwt, AuthJwtError } from './verifyAuthJwt';

describe('verifyAuthJwt', () => {
  const secret = 'unit-test-secret';

  it('returns the decoded payload for a valid token', () => {
    const token = jwt.sign({ orgId: 'org_1', userId: 'user_1' }, secret);
    const payload = verifyAuthJwt(token, secret);
    expect(payload.orgId).toBe('org_1');
    expect(payload.userId).toBe('user_1');
  });

  it('throws AuthJwtError for an expired token', () => {
    const token = jwt.sign({ orgId: 'org_1', userId: 'user_1' }, secret, { expiresIn: -10 });
    expect(() => verifyAuthJwt(token, secret)).toThrow(AuthJwtError);
  });

  it('throws AuthJwtError for a token signed with the wrong secret', () => {
    const token = jwt.sign({ orgId: 'org_1', userId: 'user_1' }, 'wrong-secret');
    expect(() => verifyAuthJwt(token, secret)).toThrow(AuthJwtError);
  });

  it('throws AuthJwtError when no secret is configured', () => {
    const token = jwt.sign({ orgId: 'org_1', userId: 'user_1' }, secret);
    expect(() => verifyAuthJwt(token, undefined)).toThrow(AuthJwtError);
  });
});
