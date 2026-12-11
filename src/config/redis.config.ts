import Redis from 'ioredis';
import dotenv from 'dotenv';

dotenv.config();

// Redis is optional and is initialized only when explicitly enabled.
export const isRedisEnabled = process.env.ENABLE_REDIS === 'true';

const redis = isRedisEnabled
    ? new Redis(process.env.REDIS_URL || 'redis://localhost:6379')
    : null;

if (redis) {
    redis.on('connect', () => {
        console.log('Redis connection successful');
    });

    redis.on('error', (err) => {
        console.error('Redis connection error:', err);
    });
}

export default redis;
