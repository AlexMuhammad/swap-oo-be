import { Router } from "express";
import { postSwapBurn } from "./swap.controller.ts";
import { validateBody } from "../../middlewares/validate.ts";
import { swapBurnBody } from "./swap.validator.ts";

export const router = Router();

router.post("/swap-burn", validateBody(swapBurnBody), postSwapBurn);
