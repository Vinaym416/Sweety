import cors from "cors";
import express from "express";
import { pool } from "./config/database.js";

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json());

app.get("/api/health", async (_req, res) => {
	try {
		const { rows } = await pool.query("SELECT NOW() AS time");
		res.json({ status: "ok", database: "connected", time: rows[0].time });
	} catch {
		res.status(503).json({ status: "error", database: "disconnected" });
	}
});

export default app;
