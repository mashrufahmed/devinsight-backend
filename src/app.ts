import cors from 'cors';
import express from 'express';
import morgan from 'morgan';
import { globalError } from './middlewares';
import authRouter from './routers/auth.route';

const app = express();

app.use(
  cors({
    origin: '*',
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  }),
);
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MAIN ROUTES
// auth
app.use('/api/auth', authRouter);

// 404 Not Found
app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    message: 'Not Found',
    timestamp: new Date().toISOString(),
  });
});

// Global error handler
app.use(globalError);

export default app;
