"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fetchSwapQuote = fetchSwapQuote;
const http_ts_1 = require("../../libs/http.ts");
const env_ts_1 = require("../../config/env.ts");
async function fetchOpenOceanGasPrice() {
    const { data } = await http_ts_1.httpOpenOcean.get(`/${env_ts_1.env.OPENOCEAN_CHAIN}/gasPrice`);
    if (data?.code !== 200)
        throw new Error(`Open ocean gasPrice error: ${JSON.stringify(data)}`);
    return String(data?.without_decimals?.standard ?? data?.data?.standard / 1e9);
}
async function fetchSwapQuote(params) {
    const gasPrice = await fetchOpenOceanGasPrice();
    const url = `/${env_ts_1.env.OPENOCEAN_CHAIN}/swap_quote`;
    const { data } = await http_ts_1.httpOpenOcean.get(url, {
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
    const quote = {
        to: result.to,
        data: result.data,
        value: result.value,
        minOutAmount: result.minOutAmount
    };
    return { quote, raw: result };
}
