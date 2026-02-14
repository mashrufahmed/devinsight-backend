import z from 'zod';
import { logger } from './logger';

const _config = z.object({
  NODE_ENV: z.enum(['development', 'production']).default('development'),
  JWT_SECRET: z.string(),
  PORT: z.coerce.number().default(3333),
  DATABASE_URL: z.string(),
  REDIS_URL: z.string(),
});

const _env = _config.safeParse(process.env);

if (_env.success === false) {
  logger.error(`
    Invalid environment variables:
    ${_env.error.message}`);
  process.exit(1);
}
export const isDev = _env.data.NODE_ENV === 'development';
export const env = _env.data;
