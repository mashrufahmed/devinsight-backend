import jwt, { type JwtPayload } from 'jsonwebtoken';
import { env } from '../configs/env';

interface jwtPayload extends JwtPayload {
  user: {
    id: string;
    email: string;
  };
}

export const generateToken = ({ id, email }: { id: string; email: string }) => {
  return jwt.sign({ id, email }, env.JWT_SECRET, {
    expiresIn: '3d',
  });
};

export const verifyToken = (token: string) => {
  return jwt.verify(token, env.JWT_SECRET) as jwtPayload;
};
