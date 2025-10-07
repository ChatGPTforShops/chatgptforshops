import { getRedis } from './client';

export interface RateLimitConfig {
  requestsPerMinute?: number;
  requestsPerHour?: number;
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  resetAt: Date;
  limit: number;
}

/**
 * Check rate limit for identifier (user ID, IP, etc.)
 */
export async function checkRateLimit(
  identifier: string,
  config: RateLimitConfig = {
    requestsPerMinute: 100,
    requestsPerHour: 1000,
  }
): Promise<RateLimitResult> {
  const redis = getRedis();
  const now = Date.now();

  // Check minute limit
  if (config.requestsPerMinute) {
    const minuteKey = `ratelimit:${identifier}:minute:${Math.floor(now / 60000)}`;
    const minuteCount = await redis.incr(minuteKey);

    if (minuteCount === 1) {
      await redis.expire(minuteKey, 60);
    }

    if (minuteCount > config.requestsPerMinute) {
      return {
        allowed: false,
        remaining: 0,
        resetAt: new Date(Math.ceil(now / 60000) * 60000),
        limit: config.requestsPerMinute,
      };
    }
  }

  // Check hour limit
  if (config.requestsPerHour) {
    const hourKey = `ratelimit:${identifier}:hour:${Math.floor(now / 3600000)}`;
    const hourCount = await redis.incr(hourKey);

    if (hourCount === 1) {
      await redis.expire(hourKey, 3600);
    }

    if (hourCount > config.requestsPerHour) {
      return {
        allowed: false,
        remaining: 0,
        resetAt: new Date(Math.ceil(now / 3600000) * 3600000),
        limit: config.requestsPerHour,
      };
    }

    return {
      allowed: true,
      remaining: config.requestsPerHour - hourCount,
      resetAt: new Date(Math.ceil(now / 3600000) * 3600000),
      limit: config.requestsPerHour,
    };
  }

  // If only minute limit is set
  const minuteKey = `ratelimit:${identifier}:minute:${Math.floor(now / 60000)}`;
  const minuteCount = await redis.get(minuteKey);
  const remaining = config.requestsPerMinute! - (Number(minuteCount) || 0);

  return {
    allowed: true,
    remaining: Math.max(0, remaining),
    resetAt: new Date(Math.ceil(now / 60000) * 60000),
    limit: config.requestsPerMinute!,
  };
}

/**
 * Rate limit middleware for API routes
 */
export async function rateLimitMiddleware(
  identifier: string,
  config?: RateLimitConfig
): Promise<RateLimitResult> {
  return checkRateLimit(identifier, config);
}
