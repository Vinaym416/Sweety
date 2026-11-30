import "dotenv/config";
import app from "./src/app.js";
import { initializeUsersTable } from "./src/models/user.js";

const port = process.env.PORT || 5000;

try {
	await initializeUsersTable();
	app.listen(port, () => console.info(`Backend listening on http://localhost:${port}`));
} catch (error) {
	console.error("Database startup failed:", error.message);
	process.exit(1);
}
