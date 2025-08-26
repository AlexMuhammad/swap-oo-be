"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.waitFinalized = void 0;
const client_js_1 = require("../libs/viem/client.js");
const env_ts_1 = require("../config/env.ts");
const waitFinalized = async (hash) => {
    const r = await client_js_1.publicClient.waitForTransactionReceipt({ hash, confirmations: env_ts_1.env.CONFIRMATIONS });
    if (r.status !== 'success')
        throw new Error('Transaction failed');
    return r;
};
exports.waitFinalized = waitFinalized;
