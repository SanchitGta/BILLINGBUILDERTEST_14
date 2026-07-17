import { loadRazorpayConfigFromEnv, createRazorpayClient } from './client';

describe('razorpay client config', () => {
  const ORIGINAL_ENV = process.env;

  beforeEach(() => {
    process.env = { ...ORIGINAL_ENV };
  });

  afterAll(() => {
    process.env = ORIGINAL_ENV;
  });

  it('throws when credentials are missing', () => {
    delete process.env.RAZORPAY_KEY_ID;
    delete process.env.RAZORPAY_KEY_SECRET;
    expect(() => loadRazorpayConfigFromEnv()).toThrow();
  });

  it('loads credentials from the environment', () => {
    process.env.RAZORPAY_KEY_ID = 'rzp_test_id';
    process.env.RAZORPAY_KEY_SECRET = 'rzp_test_secret';
    expect(loadRazorpayConfigFromEnv()).toEqual({ keyId: 'rzp_test_id', keySecret: 'rzp_test_secret' });
  });

  it('constructs a client from explicit config without making any API calls', () => {
    const client = createRazorpayClient({ keyId: 'rzp_test_id', keySecret: 'rzp_test_secret' });
    expect(client).toBeDefined();
  });
});
