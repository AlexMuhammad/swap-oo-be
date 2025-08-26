"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.httpOpenOcean = void 0;
const axios_1 = __importDefault(require("axios"));
const env_ts_1 = require("../config/env.ts");
exports.httpOpenOcean = axios_1.default.create({
    baseURL: env_ts_1.env.OPENOCEAN_BASE_URL,
    timeout: 20000
});
