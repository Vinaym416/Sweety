import cors from "cors";
import express from "express";
import { pool } from "./config/database.js";
import authRoutes from "./routes/authRoutes.js";
import doctorRoutes from "./routes/doctorRoutes.js";
import reportRoutes from "./routes/reportRoutes.js";
import readingRoutes from "./routes/readingRoutes.js";

const app = express();
const allowedClientOrigins = new Set(
	(process.env.CLIENT_URL || "http://localhost:5173")
		.split(",")
		.map((origin) => origin.trim()),
);

app.use((req, res, next) => {
	const startedAt = Date.now();
	const path = req.path.replace(/\/\d+(?=\/|$)/g, "/:id");
	res.once("finish", () => {
		console.info("[http]", JSON.stringify({
			method: req.method,
			path,
			origin: req.get("origin") || null,
			status: res.statusCode,
			durationMs: Date.now() - startedAt,
		}));
	});
	res.once("close", () => {
		if (!res.writableFinished) {
			console.warn("[http] client disconnected", JSON.stringify({
				method: req.method,
				path,
				origin: req.get("origin") || null,
				durationMs: Date.now() - startedAt,
			}));
		}
	});
	next();
});

app.use(cors({
	origin: (origin, callback) => {
		const allowed = !origin || allowedClientOrigins.has(origin);
		if (!allowed) {
			console.warn("[cors] blocked origin", origin);
		}
		callback(null, allowed);
	},
}));
app.use(express.json());
app.use("/auth", authRoutes);
app.use("/doctor", doctorRoutes);
app.use("/readings", readingRoutes);
app.use("/reports", reportRoutes);

app.get("/health", async (_req, res) => {
	try {
		const { rows } = await pool.query("SELECT NOW() AS time");
		res.json({ status: "ok", database: "connected", time: rows[0].time });
	} catch {
		res.status(503).json({ status: "error", database: "disconnected" });
	}
});

app.use((error, _req, res, _next) => {
	console.error(error);
	const status = error.status || 500;
	res.status(status).json({
		message: status === 500 ? "Something went wrong. Please try again." : error.message,
		...(error.errors && { errors: error.errors }),
	});
});

export default app;
