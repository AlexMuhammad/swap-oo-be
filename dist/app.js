"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const swap_route_ts_1 = require("./features/swap/swap.route.ts");
const error_ts_1 = require("./middlewares/error.ts");
const app = (0, express_1.default)();
app.use(express_1.default.json());
app.use('/api', swap_route_ts_1.router);
app.get('/health', (_req, res) => res.json({ ok: true }));
app.use(error_ts_1.errorHandler);
exports.default = app;
