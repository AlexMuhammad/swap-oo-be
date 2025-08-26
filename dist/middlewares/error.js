"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = void 0;
const appError_js_1 = require("../utils/appError.js");
const errorHandler = (err, _req, res, _next) => {
    if (err instanceof appError_js_1.AppError) {
        return res.status(err.status).json({
            error: err.code,
            message: err.message,
            meta: err.meta
        });
    }
    console.error('[error]', err);
    return res.status(400).json({ error: 'UNKNOWN', message: err?.message ?? 'Bad Request' });
};
exports.errorHandler = errorHandler;
