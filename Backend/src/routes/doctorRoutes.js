import { Router } from "express";
import { param } from "express-validator";
import authMiddleware, { requireRole } from "../middleware/authMiddleware.js";
import * as doctorController from "../controllers/doctorController.js";
import {
	reportDateValidators,
	validateReportRequest,
} from "../validators/reportValidators.js";

const router = Router();

router.use(authMiddleware, requireRole("doctor"));
router.get("/patients", doctorController.patients);
router.get(
	"/patients/:patientId/reports/:type",
	[
		param("patientId").isInt({ min: 1 }).withMessage("Patient ID must be a positive integer."),
		param("type").isIn(["daily", "month-to-date", "previous-month"]).withMessage("Select a valid report type."),
		...reportDateValidators,
	],
	validateReportRequest,
	doctorController.patientReport,
);

export default router;