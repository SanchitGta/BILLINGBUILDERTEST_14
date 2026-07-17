import request from 'supertest';
import jwt from 'jsonwebtoken';
import { createApp } from '../app';

describe('GET /billing/placeholder', () => {
  const app = createApp();
  const secret = 'test-jwt-secret';

  beforeEach(() => {
    process.env.AUTH_JWT_SECRET = secret;
  });

  it('returns 401 when unauthenticated', async () => {
    const res = await request(app).get('/billing/placeholder');
    expect(res.status).toBe(401);
  });

  it('returns 401 for an invalid token', async () => {
    const res = await request(app)
      .get('/billing/placeholder')
      .set('Authorization', 'Bearer not-a-real-token');
    expect(res.status).toBe(401);
  });

  it('returns 200 when authenticated via bearer token', async () => {
    const token = jwt.sign({ orgId: 'org_1', userId: 'user_1' }, secret);
    const res = await request(app)
      .get('/billing/placeholder')
      .set('Authorization', `Bearer ${token}`);
    expect(res.status).toBe(200);
    expect(res.body.ok).toBe(true);
  });

  it('returns 200 when authenticated via authToken query param (iframe embed context)', async () => {
    const token = jwt.sign({ orgId: 'org_1', userId: 'user_1' }, secret);
    const res = await request(app).get('/billing/placeholder').query({ authToken: token });
    expect(res.status).toBe(200);
    expect(res.body.ok).toBe(true);
  });
});
