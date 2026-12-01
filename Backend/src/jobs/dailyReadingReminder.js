import { Queue, Worker } from "bullmq";
import IORedis from "ioredis";
import { findUsersWithFewerThanFourReadings } from "../models/reading.js";

const queueName = "daily-reading-reminders";
const schedulerId = "daily-reading-reminder-log";

export async function startDailyReadingReminder() {
	const redisUrl = process.env.REDIS_URL;
	if (!redisUrl) throw new Error("REDIS_URL is required to start the reading reminder worker.");

	const queueConnection = new IORedis(redisUrl, { maxRetriesPerRequest: null });
	const workerConnection = new IORedis(redisUrl, { maxRetriesPerRequest: null });
	queueConnection.on("error", (error) => console.error("Reminder queue Redis error:", error.message));
	workerConnection.on("error", (error) => console.error("Reminder worker Redis error:", error.message));

	const queue = new Queue(queueName, { connection: queueConnection });
	const worker = new Worker(
		queueName,
		async () => {
			const date = new Date().toISOString().slice(0, 10);
			const users = await findUsersWithFewerThanFourReadings(date);
			console.info(`[reading-reminder] date=${date} usersNeedingReminder=${users.length}`);
			for (const user of users) {
				console.info(JSON.stringify({
					event: "reading_reminder_eligible",
					date,
					userId: user.userId,
					readingCount: user.readingCount,
				}));
			}
			return { date, usersNeedingReminder: users.length };
		},
		{ connection: workerConnection },
	);

	worker.on("failed", (job, error) => {
		console.error(`[reading-reminder] job=${job?.id ?? "unknown"} failed:`, error.message);
	});
	worker.on("error", (error) => console.error("Reminder worker error:", error.message));

	await queue.upsertJobScheduler(
		schedulerId,
		{ pattern: "0 9 * * *", tz: "UTC" },
		{ name: "log-users-with-incomplete-readings", data: {} },
	);
	console.info("Daily reading reminder log scheduled for 09:00 UTC.");

	return async function closeDailyReadingReminder() {
		await Promise.all([worker.close(), queue.close()]);
		await Promise.all([workerConnection.quit(), queueConnection.quit()]);
	};
}