import type { NextFunction, Request, Response } from 'express';
import type { HttpError } from 'http-errors';
import { env } from '../configs/env';

export const globalError = (
  err: HttpError,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const message = err.message || 'Something went wrong';
  const statusCode = err.status || 500;

  res.status(statusCode).json({
    success: false,
    message: message,
    stack: env.NODE_ENV === 'development' ? err.stack : undefined,
    timestamp: new Date().toISOString(),
  });
};
