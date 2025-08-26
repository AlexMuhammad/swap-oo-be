import { config as dotenv } from 'dotenv';
import { z } from 'zod';
dotenv();

const schema = z.object({
  NODE_ENV: z.string().default('development'),
  PORT: z.coerce.number().default(4000),

  CHAIN_ID: z.coerce.number(),
  RPC_URL: z.string().url(),

  WALLET_PRIVATE_KEY: z.string().regex(/^0x[0-9a-fA-F]{64}$/),

  OPENOCEAN_BASE_URL: z.string().url(),
  OPENOCEAN_CHAIN: z.string(),    
  DEFAULT_SLIPPAGE_BPS: z.coerce.number().default(100),

  USDT_ADDRESS: z.string(),
  USDT_DECIMALS: z.coerce.number().default(6),

  IDRX_ADDRESS: z.string(),
  IDRX_DECIMALS: z.coerce.number().default(18),

  DEAD_ADDRESS: z.string().default('0x000000000000000000000000000000000000dEaD'),

  CONFIRMATIONS: z.coerce.number().default(2)
});

export const env = schema.parse(process.env);
