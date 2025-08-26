import type { RequestHandler } from "express";
import { swapThenBurn } from "./swap.service.ts";

export const postSwapBurn: RequestHandler = async (req, res, next) => {
  try {
    const { amountIn, slippageBps, recipient, inToken, outToken } =
      req.body as any;
    const result = await swapThenBurn({
      amountInHuman: amountIn,
      slippageBps,
      recipient,
      inToken,
      outToken,
    });
    res.json(result);
  } catch (err) {
    next(err);
  }
};
