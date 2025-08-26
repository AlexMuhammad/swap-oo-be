import type { ErrorRequestHandler } from 'express';
import { AppError } from '../utils/appError.ts';

export const errorHandler: ErrorRequestHandler = (err: any, _req, res, _next) => {
  if (err instanceof AppError) {
    return res.status(err.status).json({
      error: err.code,
      message: err.message,
      meta: err.meta
    });
  }
  console.error('[error]', err);
  return res.status(400).json({ error: 'UNKNOWN', message: err?.message ?? 'Bad Request' });
};
