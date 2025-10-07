import { Redis } from '@upstash/redis';

/**
 * Upstash Redis client singleton
 */
let redis: Redis | null = null;

export function getRedis(): Redis {
  if (!redis) {
    const url = process.env.UPSTASH_REDIS_REST_URL;
    const token = process.env.UPSTASH_REDIS_REST_TOKEN;

    if (!url || !token) {
      throw new Error('Redis credentials not configured. Set UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN');
    }

    redis = new Redis({
      url,
      token,
    });
  }

  return redis;
}

/**
 * Cache utilities
 */
export const cache = {
  /**
   * Get cached value
   */
  async get<T>(key: string): Promise<T | null> {
    try {
      const redis = getRedis();
      const data = await redis.get(key);
      return data as T | null;
    } catch (error) {
      console.error('Redis get error:', error);
      return null;
    }
  },

  /**
   * Set cached value with optional expiration
   */
  async set(key: string, value: any, expirationSeconds?: number): Promise<void> {
    try {
      const redis = getRedis();
      const serialized = JSON.stringify(value);

      if (expirationSeconds) {
        await redis.setex(key, expirationSeconds, serialized);
      } else {
        await redis.set(key, serialized);
      }
    } catch (error) {
      console.error('Redis set error:', error);
    }
  },

  /**
   * Delete cached value
   */
  async delete(key: string): Promise<void> {
    try {
      const redis = getRedis();
      await redis.del(key);
    } catch (error) {
      console.error('Redis delete error:', error);
    }
  },

  /**
   * Delete multiple keys matching pattern
   */
  async invalidatePattern(pattern: string): Promise<void> {
    try {
      const redis = getRedis();
      const keys = await redis.keys(pattern);
      if (keys.length > 0) {
        await redis.del(...keys);
      }
    } catch (error) {
      console.error('Redis invalidate pattern error:', error);
    }
  },

  /**
   * Check if key exists
   */
  async exists(key: string): Promise<boolean> {
    try {
      const redis = getRedis();
      const result = await redis.exists(key);
      return result === 1;
    } catch (error) {
      console.error('Redis exists error:', error);
      return false;
    }
  },

  /**
   * Increment counter
   */
  async increment(key: string, by: number = 1): Promise<number> {
    try {
      const redis = getRedis();
      return await redis.incrby(key, by);
    } catch (error) {
      console.error('Redis increment error:', error);
      return 0;
    }
  },

  /**
   * Get TTL (time to live) for key
   */
  async ttl(key: string): Promise<number> {
    try {
      const redis = getRedis();
      return await redis.ttl(key);
    } catch (error) {
      console.error('Redis TTL error:', error);
      return -1;
    }
  },
};

/**
 * Cache key builders
 */
export const cacheKeys = {
  user: (userId: string) => `user:${userId}`,
  site: (siteId: string) => `site:${siteId}`,
  product: (productId: string) => `product:${productId}`,
  faq: (productId: string) => `faq:${productId}`,
  llmsFile: (siteId: string, version: number) => `llms:${siteId}:${version}`,
  subscription: (userId: string) => `subscription:${userId}`,
  rateLimit: (identifier: string, window: string) => `ratelimit:${identifier}:${window}`,
};
