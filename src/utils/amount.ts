import { parseUnits, formatUnits } from 'viem';

export const toUnits = (human: string, decimals: number) =>
  parseUnits(human as `${number}`, decimals);

export const fromUnits = (raw: bigint, decimals: number) =>
  formatUnits(raw, decimals);
