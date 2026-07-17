import { readdirSync } from 'fs';
import path from 'path';
import { Pool } from 'pg';
import { runMigrations, closePool } from './migrate';

describe('migrations directory', () => {
  it('includes the initial migration for features, tiers, subscriptions, and usage_events', () => {
    const dir = path.join(__dirname, '..', 'migrations');
    const files = readdirSync(dir).filter((file) => file.endsWith('.sql'));
    expect(files).toContain('001_init.sql');
  });
});

// Runs only when a real database is available. Set TEST_DATABASE_URL to enable it in CI.
const describeIfDb = process.env.TEST_DATABASE_URL ? describe : describe.skip;

describeIfDb('runMigrations (integration)', () => {
  afterAll(async () => {
    await closePool();
  });

  it('creates the features, tiers, subscriptions, and usage_events tables', async () => {
    process.env.DATABASE_URL = process.env.TEST_DATABASE_URL;
    await runMigrations();

    const pool = new Pool({ connectionString: process.env.TEST_DATABASE_URL });
    try {
      const { rows } = await pool.query(
        `SELECT table_name FROM information_schema.tables WHERE table_schema = 'public'`
      );
      const tableNames = rows.map((row: { table_name: string }) => row.table_name);
      expect(tableNames).toEqual(
        expect.arrayContaining(['features', 'tiers', 'subscriptions', 'usage_events'])
      );
    } finally {
      await pool.end();
    }
  });
});
