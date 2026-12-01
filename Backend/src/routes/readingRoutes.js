import { Router } from "express";
import authMiddleware, { requireRole } from "../middleware/authMiddleware.js";
import * as readingController from "../controllers/readingController.js";
import {
	idValidator,
	paginationValidators,
	rangeValidators,
	readingValidators,
	validateReadingRequest,
} from "../validators/readingValidators.js";

const router = Router();

router.use(authMiddleware, requireRole("patient"));
router.get("/", [...rangeValidators, ...paginationValidators], validateReadingRequest, readingController.list);
router.post("/", readingValidators, validateReadingRequest, readingController.create);
router.put("/:id", [...idValidator, ...readingValidators], validateReadingRequest, readingController.update);
router.delete("/:id", idValidator, validateReadingRequest, readingController.remove);

export default router;