import { createApp } from './app';

const port = Number(process.env.ADMIN_DASHBOARD_PORT ?? 4001);

if (require.main === module) {
  const app = createApp();
  app.listen(port, () => {
    console.log(`admin-dashboard listening on port ${port}`);
  });
}
