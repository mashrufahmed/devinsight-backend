import Redis from 'ioredis';
import { env } from './env';
import { logger } from './logger';

export const client = new Redis(env.REDIS_URL, {
  lazyConnect: true,
});

client.on('connect', () => {
  logger.info('Redis client connected');
});

client.on('error', (err) => {
  logger.error(`Redis client error: ${err}`);
});

export const setData = async (key: string, value: string, ttl: number) => {
  return await client.set(key, value, 'EX', ttl);
};

export const getData = async (key: string) => {
  return await client.get(key);
};

export const deleteData = async (key: string) => {
  return await client.del(key);
};
