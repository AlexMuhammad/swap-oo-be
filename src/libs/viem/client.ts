import { arbitrum } from "viem/chains"
import { env } from "../../config/env.ts"
import { Address, createPublicClient, createWalletClient, http } from "viem";
import { privateKeyToAccount } from "viem/accounts";

const chain = (() => {
    if(env.CHAIN_ID === arbitrum.id) return arbitrum;
    return {...arbitrum, id: env.CHAIN_ID}
})();

export const publicClient = createPublicClient({
    chain,
    transport: http(env.RPC_URL),
});

const account = privateKeyToAccount(env.WALLET_PRIVATE_KEY as Address);

export const walletClient = createWalletClient({
    account,
    chain,
    transport: http(env.RPC_URL),
});

export const walletAccount = account;
export const targetChain = chain;
