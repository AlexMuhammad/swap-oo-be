import { z } from 'zod';

export const swapBurnBody = z.object({
  amountIn: z.string().min(1),
  slippageBps: z.number().int().positive().max(5000).optional(),
  recipient: z.string().regex(/^0x[a-fA-F0-9]{40}$/).optional(),
  inToken: z.string().regex(/^0x[a-fA-F0-9]{40}$/).optional(),
  outToken: z.string().regex(/^0x[a-fA-F0-9]{40}$/).optional(),
});