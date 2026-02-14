import { Router } from 'express';
import { login, loginWithOauth, register } from '../controllers';

export const authRouter = Router();

authRouter.post('/register', register);
authRouter.post('/login', login);
authRouter.post('/login-with-oauth', loginWithOauth);
