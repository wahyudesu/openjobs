import Redis from "ioredis";
import { env } from "@/lib/env";

export interface RedisClientLike {
	get(key: string): Promise<string | null>;
	set(
		key: string,
		value: string,
		mode: "EX",
		ttlSeconds: number,
	): Promise<unknown>;
	incr(key: string): Promise<number>;
	expire(key: string, seconds: number): Promise<number>;
	ttl(key: string): Promise<number>;
	on(event: string, listener: (error: unknown) => void): unknown;
}

let redisClient: RedisClientLike | null | undefined;

export async function getRedis(): Promise<RedisClientLike | null> {
	if (redisClient !== undefined) return redisClient;
	const url = env.REDIS_URL;
	if (!url) {
		redisClient = null;
		return null;
	}
	try {
		const client = new Redis(url, {
			lazyConnect: false,
			maxRetriesPerRequest: 1,
			enableOfflineQueue: false,
		}) as unknown as RedisClientLike;
		client.on("error", (error) => {
			console.warn("Redis error:", String(error));
		});
		redisClient = client;
	} catch (error) {
		console.warn("Redis init gagal:", String(error));
		redisClient = null;
	}
	return redisClient;
}
