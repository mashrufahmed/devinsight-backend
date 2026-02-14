import mongoose from 'mongoose';
import { env } from '../configs/env';
import { logger } from './logger';

export const connectDB = async () => {
  try {
    const connection = await mongoose.connect(env.DATABASE_URL, {
      dbName: 'devinsight-db',
    });
    logger.info(`MongoDB connected: ${connection.connection.name}`);
  } catch (error) {
    logger.error(error);
    process.exit(1);
  }
};
