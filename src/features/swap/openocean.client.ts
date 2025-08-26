import { httpOpenOcean } from '../../libs/http.ts';
import { env } from '../../config/env.ts';
import { Address } from 'viem';

export interface OpenOceanQuoteTx {
  to: Address;
  data: Address;
  value?: string; 
  minOutAmount?: string;
}

async function fetchOpenOceanGasPrice() {
  const { data } = await httpOpenOcean.get(`/${env.OPENOCEAN_CHAIN}/gasPrice`);
  if (data?.code !== 200) throw new Error(`Open ocean gasPrice error: ${JSON.stringify(data)}`);
  return String(data?.without_decimals?.standard ?? data?.data?.standard / 1e9);
}

export async function fetchSwapQuote(params: {
  inTokenAddress: Address;
  outTokenAddress: Address;
  amountHuman: string; 
  slippagePct: string; 
  account: Address;
}) {
  const gasPrice = await fetchOpenOceanGasPrice(); 
  const url = `/${env.OPENOCEAN_CHAIN}/swap_quote`;
  const { data } = await httpOpenOcean.get(url, {
    params: {
      inTokenAddress: params.inTokenAddress,
      outTokenAddress: params.outTokenAddress,
      amount: params.amountHuman,
      slippage: params.slippagePct,
      account: params.account,
      gasPrice
    }
  });

  if (data?.code !== 200) {
    throw new Error(`OpenOcean swap_quote error: ${data?.msg || 'unknown'}`);
  }

  const result = data.data || {};
  const quote: OpenOceanQuoteTx = {
    to: result.to,
    data: result.data,
    value: result.value,
    minOutAmount: result.minOutAmount
  };

  return { quote, raw: result };
}
