"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.router = void 0;
const express_1 = require("express");
const swap_controller_js_1 = require("./swap.controller.js");
const validate_js_1 = require("../../middlewares/validate.js");
const swap_validator_js_1 = require("./swap.validator.js");
exports.router = (0, express_1.Router)();
exports.router.post("/swap-burn", (0, validate_js_1.validateBody)(swap_validator_js_1.swapBurnBody), swap_controller_js_1.postSwapBurn);
