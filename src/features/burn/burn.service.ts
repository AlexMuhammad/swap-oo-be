import { Address } from "viem";
import { env } from "../../config/env.ts";
import {
  publicClient,
  walletAccount,
  walletClient,
} from "../../libs/viem/client.ts";
import { ERC20ABI } from "../../libs/viem/abis/erc20.abi.ts";

export async function burnIdrx(amount: bigint) {
  const token = env.IDRX_ADDRESS as Address;
  const gas = await publicClient.estimateContractGas({
    account: walletAccount,
    address: token,
    abi: ERC20ABI,
    functionName: "burn",
    args: [amount],
  });
  const hash = await walletClient.writeContract({
    account: walletAccount,
    address: token,
    abi: ERC20ABI,
    functionName: "burn",
    args: [amount],
    gas,
  });
  return { txHash: hash };
}
