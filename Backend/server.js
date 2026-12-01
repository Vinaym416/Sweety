import "dotenv/config";
import app from "./src/app.js";
import { initializeReadingsTable } from "./src/models/reading.js";
import { initializeUsersTable } from "./src/models/user.js";

const port = process.env.PORT || 5000;

try {
	await initializeUsersTable();
	await initializeReadingsTable();
	if (process.env.REDIS_URL) {
		const { startDailyReadingReminder } = await import("./src/jobs/dailyReadingReminder.js");
		await startDailyReadingReminder();
	} else {
		console.info("Daily reading reminder worker disabled; REDIS_URL is not configured.");
	}
	app.listen(port, () => console.info(`Backend listening on http://localhost:${port}`));
} catch (error) {
	console.error("Database startup failed:", error.message);
	process.exit(1);
}
