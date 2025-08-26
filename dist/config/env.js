"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.env = void 0;
const dotenv_1 = require("dotenv");
const zod_1 = require("zod");
(0, dotenv_1.config)();
const schema = zod_1.z.object({
    NODE_ENV: zod_1.z.string().default('development'),
    PORT: zod_1.z.coerce.number().default(4000),
    CHAIN_ID: zod_1.z.coerce.number(),
    RPC_URL: zod_1.z.string().url(),
    WALLET_PRIVATE_KEY: zod_1.z.string().regex(/^0x[0-9a-fA-F]{64}$/),
    OPENOCEAN_BASE_URL: zod_1.z.string().url(),
    OPENOCEAN_CHAIN: zod_1.z.string(),
    DEFAULT_SLIPPAGE_BPS: zod_1.z.coerce.number().default(100),
    USDT_ADDRESS: zod_1.z.string(),
    USDT_DECIMALS: zod_1.z.coerce.number().default(6),
    IDRX_ADDRESS: zod_1.z.string(),
    IDRX_DECIMALS: zod_1.z.coerce.number().default(18),
    DEAD_ADDRESS: zod_1.z.string().default('0x000000000000000000000000000000000000dEaD'),
    CONFIRMATIONS: zod_1.z.coerce.number().default(2)
});
exports.env = schema.parse(process.env);
