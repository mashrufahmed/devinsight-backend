import app from './app';
import { client, connectDB, env, logger } from './configs';

const startServer = async () => {
  await connectDB();
  client.ping();
  app.listen(env.PORT, () => {
    logger.info(`Server is running on http://localhost:${env.PORT}`);
  });
};

startServer();
