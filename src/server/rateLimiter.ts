import type { NextFunction, Request, Response } from 'express';

export interface RateLimitDecision {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

export interface RateLimitStore {
  readonly mode: 'memory' | 'redis_rest';
  increment(key: string, maxRequests: number, windowMs: number): Promise<RateLimitDecision>;
}

/**
 * Bounded in-memory store for single-instance development or initial pilot.
 * Resets on process restart; use RedisRestRateLimitStore for multi-instance production.
 */
export class MemoryRateLimitStore implements RateLimitStore {
  public readonly mode = 'memory' as const;
  private readonly buckets = new Map<string, { count: number; resetAt: number }>();

  async increment(
    key: string,
    maxRequests: number,
    windowMs: number
  ): Promise<RateLimitDecision> {
    const now = Date.now();
    if (this.buckets.size > 4000) {
      for (const [k, v] of this.buckets.entries()) {
        if (v.resetAt <= now) this.buckets.delete(k);
      }
    }

    const existing = this.buckets.get(key);
    if (!existing || existing.resetAt <= now) {
      this.buckets.set(key, { count: 1, resetAt: now + windowMs });
      return {
        allowed: true,
        remaining: Math.max(0, maxRequests - 1),
        retryAfterSeconds: Math.ceil(windowMs / 1000),
      };
    }

    if (existing.count >= maxRequests) {
      return {
        allowed: false,
        remaining: 0,
        retryAfterSeconds: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
      };
    }

    existing.count += 1;
    return {
      allowed: true,
      remaining: Math.max(0, maxRequests - existing.count),
      retryAfterSeconds: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
    };
  }
}

/**
 * Shared Redis REST store (compatible with Upstash Redis / Render Key Value REST gateways)
 * so limits persist across deploys, cold starts, and horizontally scaled instances.
 * Falls back safely to in-memory store if the external Redis endpoint is unreachable.
 */
export class RedisRestRateLimitStore implements RateLimitStore {
  public readonly mode = 'redis_rest' as const;
  private readonly baseUrl: string;
  private readonly token: string;
  private readonly fallback = new MemoryRateLimitStore();

  constructor(baseUrl: string, token: string) {
    this.baseUrl = baseUrl.replace(/\/+$/, '');
    this.token = token;
  }

  async increment(
    key: string,
    maxRequests: number,
    windowMs: number
  ): Promise<RateLimitDecision> {
    const windowSec = Math.max(1, Math.ceil(windowMs / 1000));
    const windowBucket = Math.floor(Date.now() / windowMs);
    const redisKey = `nexus:rl:${key}:${windowBucket}`;

    try {
      const res = await fetch(`${this.baseUrl}/pipeline`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${this.token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify([
          ['INCR', redisKey],
          ['EXPIRE', redisKey, String(windowSec + 5)],
        ]),
      });

      if (!res.ok) {
        return this.fallback.increment(key, maxRequests, windowMs);
      }

      const data = (await res.json()) as Array<{ result?: number }>;
      const count = Number(data?.[0]?.result ?? 1);
      const allowed = count <= maxRequests;
      return {
        allowed,
        remaining: Math.max(0, maxRequests - count),
        retryAfterSeconds: windowSec,
      };
    } catch {
      return this.fallback.increment(key, maxRequests, windowMs);
    }
  }
}

export function createDefaultRateLimitStore(): RateLimitStore {
  const redisUrl = process.env.RATE_LIMIT_REDIS_REST_URL?.trim();
  const redisToken = process.env.RATE_LIMIT_REDIS_REST_TOKEN?.trim();
  if (redisUrl && redisToken && /^https:\/\//i.test(redisUrl)) {
    return new RedisRestRateLimitStore(redisUrl, redisToken);
  }
  return new MemoryRateLimitStore();
}

export function createRateLimitMiddleware(options: {
  store: RateLimitStore;
  bucket: string;
  maxRequests: number;
  windowMs: number;
  methods?: string[];
  keyPrefix?: (req: Request) => string;
}) {
  const allowedMethods = options.methods
    ? new Set(options.methods.map((m) => m.toUpperCase()))
    : null;

  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    if (allowedMethods && !allowedMethods.has(req.method.toUpperCase())) {
      next();
      return;
    }

    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    const customPrefix = options.keyPrefix ? options.keyPrefix(req) : clientIp;
    const key = `${options.bucket}:${customPrefix}`;

    const decision = await options.store.increment(
      key,
      options.maxRequests,
      options.windowMs
    );

    res.setHeader('X-RateLimit-Limit', String(options.maxRequests));
    res.setHeader('X-RateLimit-Remaining', String(decision.remaining));

    if (!decision.allowed) {
      res.setHeader('Retry-After', String(decision.retryAfterSeconds));
      res.status(429).json({
        error: 'Demasiadas solicitudes en poco tiempo. Espera un momento e intenta de nuevo.',
        code: 'RATE_LIMITED',
      });
      return;
    }

    next();
  };
}
