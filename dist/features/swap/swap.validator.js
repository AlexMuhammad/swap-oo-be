"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.swapBurnBody = void 0;
const zod_1 = require("zod");
exports.swapBurnBody = zod_1.z.object({
    amountIn: zod_1.z.string().min(1),
    slippageBps: zod_1.z.number().int().positive().max(5000).optional(),
    recipient: zod_1.z.string().regex(/^0x[a-fA-F0-9]{40}$/).optional(),
    inToken: zod_1.z.string().regex(/^0x[a-fA-F0-9]{40}$/).optional(),
    outToken: zod_1.z.string().regex(/^0x[a-fA-F0-9]{40}$/).optional(),
});
