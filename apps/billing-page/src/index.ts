import { createApp } from './app';

const port = Number(process.env.BILLING_PAGE_PORT ?? 4002);

if (require.main === module) {
  const app = createApp();
  app.listen(port, () => {
    console.log(`billing-page listening on port ${port}`);
  });
}
