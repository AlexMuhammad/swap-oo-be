"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.burnIdrx = burnIdrx;
const env_ts_1 = require("../../config/env.ts");
const client_ts_1 = require("../../libs/viem/client.ts");
const erc20_abi_ts_1 = require("../../libs/viem/abis/erc20.abi.ts");
async function burnIdrx(amount) {
    const token = env_ts_1.env.IDRX_ADDRESS;
    const gas = await client_ts_1.publicClient.estimateContractGas({
        account: client_ts_1.walletAccount,
        address: token,
        abi: erc20_abi_ts_1.ERC20ABI,
        functionName: "burn",
        args: [amount],
    });
    const hash = await client_ts_1.walletClient.writeContract({
        account: client_ts_1.walletAccount,
        address: token,
        abi: erc20_abi_ts_1.ERC20ABI,
        functionName: "burn",
        args: [amount],
        gas,
    });
    return { txHash: hash };
}
