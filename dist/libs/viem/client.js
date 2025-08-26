"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.targetChain = exports.walletAccount = exports.walletClient = exports.publicClient = void 0;
const chains_1 = require("viem/chains");
const env_ts_1 = require("../../config/env.ts");
const viem_1 = require("viem");
const accounts_1 = require("viem/accounts");
const chain = (() => {
    if (env_ts_1.env.CHAIN_ID === chains_1.arbitrum.id)
        return chains_1.arbitrum;
    return { ...chains_1.arbitrum, id: env_ts_1.env.CHAIN_ID };
})();
exports.publicClient = (0, viem_1.createPublicClient)({
    chain,
    transport: (0, viem_1.http)(env_ts_1.env.RPC_URL),
});
const account = (0, accounts_1.privateKeyToAccount)(env_ts_1.env.WALLET_PRIVATE_KEY);
exports.walletClient = (0, viem_1.createWalletClient)({
    account,
    chain,
    transport: (0, viem_1.http)(env_ts_1.env.RPC_URL),
});
exports.walletAccount = account;
exports.targetChain = chain;
