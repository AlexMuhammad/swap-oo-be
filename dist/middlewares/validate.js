"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateBody = void 0;
const validateBody = (schema) => (req, _res, next) => {
    const parsed = schema.safeParse(req.body);
    if (!parsed.success)
        return next(new Error(parsed.error.issues.map(e => e.message).join('; ')));
    req.body = parsed.data;
    next();
};
exports.validateBody = validateBody;
