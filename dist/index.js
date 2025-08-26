"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_1 = require("http");
const env_ts_1 = require("./config/env.ts");
const app_ts_1 = __importDefault(require("./app.ts"));
const server = (0, http_1.createServer)(app_ts_1.default);
server.listen(env_ts_1.env.PORT, () => {
    console.log(`[server] listening on: ${env_ts_1.env.PORT}`);
});
