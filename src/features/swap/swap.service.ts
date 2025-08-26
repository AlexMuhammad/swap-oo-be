import { Address, erc20Abi, getAddress, maxUint256 } from "viem";
import {
  publicClient,
  walletAccount,
  walletClient,
} from "../../libs/viem/client.ts";
import { env } from "../../config/env.ts";
import { waitFinalized } from "../../utils/receipts.ts";
import { fetchSwapQuote } from "./openocean.client.ts";
import { getTokenTransferOutAmount } from "./decoders/erc20Transfer.decoder.ts";
import { AppError, mapViemError } from "../../utils/appError.ts";
import { toUnits } from "../../utils/amount.ts";
import { burnIdrx } from "../burn/burn.service.ts";

export async function ensureAllowance(
  token: Address,
  spender: Address,
  needed: bigint
) {
  const owner = walletAccount.address;

  try {
    const allowance = (await publicClient.readContract({
      address: token,
      abi: erc20Abi,
      functionName: "allowance",
      args: [owner, spender],
    })) as bigint;

    if (allowance >= needed) return { updated: false as const };

    if (allowance > 0n) {
      const hash0 = await walletClient.writeContract({
        address: token,
        abi: erc20Abi,
        functionName: "approve",
        args: [spender, 0n],
      });
      await waitFinalized(hash0);
    }

    const hash = await walletClient.writeContract({
      address: token,
      abi: erc20Abi,
      functionName: "approve",
      args: [spender, maxUint256],
    });
    await waitFinalized(hash);

    return { updated: true as const };
  } catch (e: any) {
    throw mapViemError(e, "APPROVE_FAILED");
  }
}

export async function swapThenBurn(options: {
  amountInHuman: string;
  slippageBps?: number;
  recipient?: Address;
  inToken?: Address;
  outToken?: Address;
}) {
  try {
    const inToken = getAddress(options.inToken ?? env.USDT_ADDRESS) as Address;
    const outToken = getAddress(
      options.outToken ?? env.IDRX_ADDRESS
    ) as Address;
    const slippagePct = (
      (options.slippageBps ?? env.DEFAULT_SLIPPAGE_BPS) / 100
    ).toString();
    const recipient = getAddress(
      options.recipient ?? walletAccount.address
    ) as Address;

    const { quote } = await fetchSwapQuote({
      inTokenAddress: inToken,
      outTokenAddress: outToken,
      amountHuman: options.amountInHuman,
      slippagePct,
      account: recipient,
    });

    if (!quote.to || !quote.data) {
      throw new AppError("QUOTE_EMPTY", "OpenOcean: router calldata empty.");
    }

    const router = getAddress(quote.to) as Address;

    const inDecimals = Number(env.USDT_DECIMALS);
    const amountInRaw = toUnits(options.amountInHuman, inDecimals);

    await ensureAllowance(inToken, router, amountInRaw);

    const valueWei = quote.value ? BigInt(quote.value) : 0n;
    const gasEst = await publicClient.estimateGas({
      account: walletAccount,
      to: router,
      data: quote.data,
      value: valueWei,
    });

    const txSwap = await walletClient.sendTransaction({
      account: walletAccount,
      to: router,
      data: quote.data,
      value: valueWei,
      gas: (gasEst * 125n) / 100n,
    });
    const receiptSwap = await waitFinalized(txSwap);

    const amountOutReal = getTokenTransferOutAmount({
      logs: receiptSwap.logs,
      token: outToken,
      to: recipient,
    });

    if (quote.minOutAmount && amountOutReal < BigInt(quote.minOutAmount)) {
      throw new AppError(
        "SLIPPAGE_EXCEEDED",
        "Output < minOut (slippage excedded).",
        400,
        {
          got: amountOutReal.toString(),
          minOut: quote.minOutAmount,
        }
      );
    }

    const burn = await burnIdrx(amountOutReal);
    const burnReceipt = await waitFinalized(burn.txHash);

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
  } catch (e: any) {
    throw mapViemError(e, "SWAP_BURN_FAILED");
  }
}
