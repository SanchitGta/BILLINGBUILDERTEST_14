import request from 'supertest';
import { createApp } from '../app';

describe('GET /admin/placeholder', () => {
  const app = createApp();

  beforeEach(() => {
    process.env.ADMIN_AUTH_TOKEN = 'test-admin-token';
  });

  it('returns 401 when unauthenticated', async () => {
    const res = await request(app).get('/admin/placeholder');
    expect(res.status).toBe(401);
  });

  it('returns 401 for an incorrect token', async () => {
    const res = await request(app)
      .get('/admin/placeholder')
      .set('Authorization', 'Bearer wrong-token');
    expect(res.status).toBe(401);
  });

  it('returns 200 when authenticated', async () => {
    const res = await request(app)
      .get('/admin/placeholder')
      .set('Authorization', 'Bearer test-admin-token');
    expect(res.status).toBe(200);
    expect(res.body.ok).toBe(true);
  });
});
