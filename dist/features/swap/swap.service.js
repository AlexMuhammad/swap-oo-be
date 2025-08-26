"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ensureAllowance = ensureAllowance;
exports.swapThenBurn = swapThenBurn;
const viem_1 = require("viem");
const client_js_1 = require("../../libs/viem/client.js");
const env_js_1 = require("../../config/env.js");
const receipts_js_1 = require("../../utils/receipts.js");
const openocean_client_js_1 = require("./openocean.client.js");
const erc20Transfer_decoder_js_1 = require("./decoders/erc20Transfer.decoder.js");
const appError_js_1 = require("../../utils/appError.js");
const amount_js_1 = require("../../utils/amount.js");
const burn_service_js_1 = require("../burn/burn.service.js");
async function ensureAllowance(token, spender, needed) {
    const owner = client_js_1.walletAccount.address;
    try {
        const allowance = (await client_js_1.publicClient.readContract({
            address: token,
            abi: viem_1.erc20Abi,
            functionName: "allowance",
            args: [owner, spender],
        }));
        if (allowance >= needed)
            return { updated: false };
        if (allowance > 0n) {
            const hash0 = await client_js_1.walletClient.writeContract({
                address: token,
                abi: viem_1.erc20Abi,
                functionName: "approve",
                args: [spender, 0n],
            });
            await (0, receipts_js_1.waitFinalized)(hash0);
        }
        const hash = await client_js_1.walletClient.writeContract({
            address: token,
            abi: viem_1.erc20Abi,
            functionName: "approve",
            args: [spender, viem_1.maxUint256],
        });
        await (0, receipts_js_1.waitFinalized)(hash);
        return { updated: true };
    }
    catch (e) {
        throw (0, appError_js_1.mapViemError)(e, "APPROVE_FAILED");
    }
}
async function swapThenBurn(options) {
    try {
        const inToken = (0, viem_1.getAddress)(options.inToken ?? env_js_1.env.USDT_ADDRESS);
        const outToken = (0, viem_1.getAddress)(options.outToken ?? env_js_1.env.IDRX_ADDRESS);
        const slippagePct = ((options.slippageBps ?? env_js_1.env.DEFAULT_SLIPPAGE_BPS) / 100).toString();
        const recipient = (0, viem_1.getAddress)(options.recipient ?? client_js_1.walletAccount.address);
        const { quote } = await (0, openocean_client_js_1.fetchSwapQuote)({
            inTokenAddress: inToken,
            outTokenAddress: outToken,
            amountHuman: options.amountInHuman,
            slippagePct,
            account: recipient,
        });
        if (!quote.to || !quote.data)
            throw new appError_js_1.AppError("QUOTE_EMPTY", "OpenOcean: router calldata empty.");
        const router = (0, viem_1.getAddress)(quote.to);
        const inDecimals = Number(env_js_1.env.USDT_DECIMALS);
        const amountInRaw = (0, amount_js_1.toUnits)(options.amountInHuman, inDecimals);
        await ensureAllowance(inToken, router, amountInRaw);
        const valueWei = quote.value ? BigInt(quote.value) : 0n;
        const gasEst = await client_js_1.publicClient.estimateGas({
            account: client_js_1.walletAccount,
            to: router,
            data: quote.data,
            value: valueWei,
        });
        const txSwap = await client_js_1.walletClient.sendTransaction({
            account: client_js_1.walletAccount,
            to: router,
            data: quote.data,
            value: valueWei,
            gas: (gasEst * 125n) / 100n,
        });
        const receiptSwap = await (0, receipts_js_1.waitFinalized)(txSwap);
        const amountOutReal = (0, erc20Transfer_decoder_js_1.getTokenTransferOutAmount)({
            logs: receiptSwap.logs,
            token: outToken,
            to: recipient,
        });
        if (quote.minOutAmount && amountOutReal < BigInt(quote.minOutAmount)) {
            throw new appError_js_1.AppError("SLIPPAGE_EXCEEDED", "Output < minOut (slippage excedded).", 400, {
                got: amountOutReal.toString(),
                minOut: quote.minOutAmount,
            });
        }
        const burn = await (0, burn_service_js_1.burnIdrx)(amountOutReal);
        const burnReceipt = await (0, receipts_js_1.waitFinalized)(burn.txHash);
        return {
            txHashSwap: txSwap,
            txHashBurn: burn.txHash,
            amountOutReal: amountOutReal.toString(),
            router,
            minOutAmount: quote.minOutAmount ?? null,
            openOceanRaw: { to: quote.to, hasData: !!quote.data },
            receipts: {
                swap: {
                    blockNumber: receiptSwap.blockNumber.toString(),
                    status: receiptSwap.status,
                },
                burn: {
                    blockNumber: burnReceipt.blockNumber.toString(),
                    status: burnReceipt.status,
                },
            },
        };
    }
    catch (e) {
        throw (0, appError_js_1.mapViemError)(e, "SWAP_BURN_FAILED");
    }
}
