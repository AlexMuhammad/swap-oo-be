import { Address, erc20Abi, parseEventLogs } from "viem";

export const getTokenTransferOutAmount = (options: {
  logs: any[];
  token: Address;
  to: Address;
}) => {
  const parsed = parseEventLogs({
    abi: erc20Abi,
    eventName: "Transfer",
    logs: options.logs,
    strict: false,
  });

  for (const ev of parsed) {
    if (ev.address?.toLowerCase() !== options.token.toLowerCase()) continue;
    const { to, value } = ev.args as {
      from: string;
      to: string;
      value: bigint;
    };
    if (to.toLowerCase() === options.to.toLowerCase()) {
      return value;
    }
  }
  return 0n;
};
