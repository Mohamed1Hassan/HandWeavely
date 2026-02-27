import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';

/**
 * Production-grade rate limiter backed by Upstash Redis.
 * Works correctly across all serverless invocations (no in-memory state).
 *
 * Requires environment variables:
 *   UPSTASH_REDIS_REST_URL
 *   UPSTASH_REDIS_REST_TOKEN
 */

let redis: Redis | null = null;
const limiters = new Map<string, Ratelimit>();

function getRedis(): Redis | null {
    if (!process.env.UPSTASH_REDIS_REST_URL || !process.env.UPSTASH_REDIS_REST_TOKEN) {
        return null;
    }
    if (!redis) {
        redis = new Redis({
            url: process.env.UPSTASH_REDIS_REST_URL,
            token: process.env.UPSTASH_REDIS_REST_TOKEN,
        });
    }
    return redis;
}

function getLimiter(max: number, windowMs: number): Ratelimit | null {
    const r = getRedis();
    if (!r) return null;

    const key = `${max}:${windowMs}`;
    if (!limiters.has(key)) {
        limiters.set(
            key,
            new Ratelimit({
                redis: r,
                limiter: Ratelimit.slidingWindow(max, `${windowMs}ms`),
                analytics: false,
            })
        );
    }
    return limiters.get(key)!;
}

/**
 * Returns true if the request is allowed, false if rate-limited.
 * Falls back to ALLOW (true) if Redis is not configured — so the app
 * still works in local development without Upstash credentials.
 *
 * @param key      Unique identifier per client (e.g. userId or IP + route)
 * @param max      Max requests allowed within the time window
 * @param windowMs Time window in milliseconds
 */
export async function checkRateLimit(
    key: string,
    max = 5,
    windowMs = 60_000
): Promise<boolean> {
    const limiter = getLimiter(max, windowMs);

    // No Redis configured (local dev) → allow all requests
    if (!limiter) {
        console.warn('[rateLimit] Upstash Redis not configured — rate limiting disabled.');
        return true;
    }

    const { success } = await limiter.limit(key);
    return success;
}
