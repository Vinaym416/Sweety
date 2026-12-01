import { Router } from "express";
import authMiddleware, { requireRole } from "../middleware/authMiddleware.js";
import * as reportController from "../controllers/reportController.js";
import {
	reportDateValidators,
	validateReportRequest,
} from "../validators/reportValidators.js";

const router = Router();

router.use(authMiddleware, requireRole("patient"), reportDateValidators, validateReportRequest);
router.get("/daily", reportController.daily);
router.get("/month-to-date", reportController.monthToDate);
router.get("/previous-month", reportController.previousMonth);

export default router;