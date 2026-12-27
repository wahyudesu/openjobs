import { getRedis } from "@/lib/redis";

const RATE_KEY_PREFIX = "openjobs:ratelimit:";
const WINDOW_SECONDS = 60;

export function parseLimit(
	value: string | undefined,
	fallback: number,
): number {
	const parsed = Number(value);
	return Number.isFinite(parsed) && parsed > 0 ? Math.floor(parsed) : fallback;
}

export function getClientIp(request: Request): string {
	const forwarded = request.headers.get("x-forwarded-for");
	if (forwarded) {
		return forwarded.split(",")[0]?.trim() || "unknown";
	}
	return (
		request.headers.get("cf-connecting-ip") ||
		request.headers.get("x-real-ip") ||
		"unknown"
	);
}

export async function enforceRateLimit(
	request: Request,
	scope: string,
	limit: number,
): Promise<Response | null> {
	const redis = await getRedis();
	// Tanpa Redis (mis. local) rate limit belum aktif — di prod pakai Redis.
	if (!redis) return null;

	const ip = getClientIp(request);
	const key = `${RATE_KEY_PREFIX}${scope}:${ip}`;

	try {
		const count = await redis.incr(key);
		if (count === 1) {
			await redis.expire(key, WINDOW_SECONDS);
		}
		if (count <= limit) return null;

		let ttl = await redis.ttl(key).catch(() => WINDOW_SECONDS);
		if (!Number.isFinite(ttl) || ttl < 1) ttl = WINDOW_SECONDS;

		return Response.json(
			{ error: "Terlalu banyak request, coba lagi nanti" },
			{ status: 429, headers: { "Retry-After": String(ttl) } },
		);
	} catch {
		// Fail-open kalau Redis bermasalah supaya layanan tetap jalan.
		return null;
	}
}
