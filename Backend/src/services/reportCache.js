import IORedis from "ioredis";

let redisClient;

function getRedisClient() {
	if (!process.env.REDIS_URL) return null;
	if (!redisClient) {
		redisClient = new IORedis(process.env.REDIS_URL, {
			connectTimeout: 1000,
			maxRetriesPerRequest: 1,
			retryStrategy: (attempt) => (attempt > 2 ? null : attempt * 250),
		});
		redisClient.on("error", (error) => {
			console.warn("Report cache Redis error:", error.message);
		});
	}
	return redisClient;
}

function versionKey(userId) {
	return `sweety:reports:user:${userId}:version`;
}

function cacheKey(userId, version, type, date) {
	return `sweety:reports:user:${userId}:v${version}:${type}:${date}`;
}

export async function getCachedReport(userId, type, date) {
	const redis = getRedisClient();
	if (!redis) return { report: null, version: null };

	try {
		const version = (await redis.get(versionKey(userId))) || "0";
		const cached = await redis.get(cacheKey(userId, version, type, date));
		return { report: cached ? JSON.parse(cached) : null, version };
	} catch (error) {
		console.warn("Unable to read report cache:", error.message);
		return { report: null, version: null };
	}
}

export async function cacheReport(userId, type, date, report, version) {
	const redis = getRedisClient();
	if (!redis || version == null) return;

	try {
		const ttl = Math.max(1, Number(process.env.REPORT_CACHE_TTL_SECONDS) || 300);
		await redis.set(cacheKey(userId, version, type, date), JSON.stringify(report), "EX", ttl);
	} catch (error) {
		console.warn("Unable to write report cache:", error.message);
	}
}

export async function invalidateUserReportCache(userId) {
	const redis = getRedisClient();
	if (!redis) return;

	try {
		await redis.incr(versionKey(userId));
	} catch (error) {
		console.warn("Unable to invalidate report cache:", error.message);
	}
}