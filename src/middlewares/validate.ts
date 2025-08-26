import type { RequestHandler } from 'express';
import type { ZodSchema } from 'zod';

export const validateBody = (schema: ZodSchema): RequestHandler => (req, _res, next) => {
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) return next(new Error(parsed.error.issues.map(e => e.message).join('; ')));
  req.body = parsed.data;
  next();
};
