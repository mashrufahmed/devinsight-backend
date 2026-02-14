import { Router } from 'express';
import {
  login,
  loginWithOauth,
  register,
} from '../controllers/auth.controller';

const authRouter = Router();

authRouter.post('/register', register);
authRouter.post('/login', login);
authRouter.post('/login-with-oauth', loginWithOauth);

export default authRouter;
