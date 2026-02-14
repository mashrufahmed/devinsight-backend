import app from './app';
import { connectDB, env, logger } from './configs';

const startServer = async () => {
  await connectDB();
  app.listen(env.PORT, () => {
    logger.info(`Server is running on http://localhost:${env.PORT}`);
  });
};

startServer();
