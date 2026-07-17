// Loaded via require() rather than an ES import so the wrapper doesn't depend on the
// razorpay package shipping its own type declarations.
const RazorpaySDK = require('razorpay');

export interface RazorpayConfig {
  keyId: string;
  keySecret: string;
}

export type RazorpayClient = InstanceType<typeof RazorpaySDK>;

export function loadRazorpayConfigFromEnv(): RazorpayConfig {
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;

  if (!keyId || !keySecret) {
    throw new Error('RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET must be set');
  }

  return { keyId, keySecret };
}

/**
 * Constructs a Razorpay SDK client from the given (or environment-sourced) credentials.
 * This only wires up the client — no Razorpay API calls are made here.
 */
export function createRazorpayClient(config: RazorpayConfig = loadRazorpayConfigFromEnv()): RazorpayClient {
  return new RazorpaySDK({ key_id: config.keyId, key_secret: config.keySecret });
}
