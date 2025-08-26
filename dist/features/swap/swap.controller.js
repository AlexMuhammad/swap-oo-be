"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postSwapBurn = void 0;
const swap_service_js_1 = require("./swap.service.js");
const postSwapBurn = async (req, res, next) => {
    try {
        const { amountIn, slippageBps, recipient, inToken, outToken } = req.body;
        const result = await (0, swap_service_js_1.swapThenBurn)({
            amountInHuman: amountIn,
            slippageBps,
            recipient,
            inToken,
            outToken,
        });
        res.json(result);
    }
    catch (err) {
        next(err);
    }
};
exports.postSwapBurn = postSwapBurn;
