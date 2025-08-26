"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fromUnits = exports.toUnits = void 0;
const viem_1 = require("viem");
const toUnits = (human, decimals) => (0, viem_1.parseUnits)(human, decimals);
exports.toUnits = toUnits;
const fromUnits = (raw, decimals) => (0, viem_1.formatUnits)(raw, decimals);
exports.fromUnits = fromUnits;
