"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getTokenTransferOutAmount = void 0;
const viem_1 = require("viem");
const getTokenTransferOutAmount = (options) => {
    const parsed = (0, viem_1.parseEventLogs)({
        abi: viem_1.erc20Abi,
        eventName: "Transfer",
        logs: options.logs,
        strict: false,
    });
    for (const ev of parsed) {
        if (ev.address?.toLowerCase() !== options.token.toLowerCase())
            continue;
        const { to, value } = ev.args;
        if (to.toLowerCase() === options.to.toLowerCase()) {
            return value;
        }
    }
    return 0n;
};
exports.getTokenTransferOutAmount = getTokenTransferOutAmount;
