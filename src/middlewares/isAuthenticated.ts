import type { NextFunction, Request, Response } from 'express';
import createHttpError from 'http-errors';
import User from '../schemas/user.schema';
import { verifyToken } from '../utils/jwt-generate';

export const isAuthenticated = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) {
    next(createHttpError.Unauthorized('You are unauthenticated'));
    return;
  }
  const decodedUser = verifyToken(token);

  const user = await User.findById(decodedUser.id);

  if (!user) {
    next(createHttpError.Unauthorized('You are unauthenticated'));
    return;
  }

  req.user = user;
  next();
};
