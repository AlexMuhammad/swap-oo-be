import { publicClient } from '../libs/viem/client.ts';
import { env } from '../config/env.ts';
import { Address } from 'viem';

export const waitFinalized = async (hash: Address) => {
  const r = await publicClient.waitForTransactionReceipt({ hash, confirmations: env.CONFIRMATIONS });
  if (r.status !== 'success') throw new Error('Transaction failed');
  return r;
};