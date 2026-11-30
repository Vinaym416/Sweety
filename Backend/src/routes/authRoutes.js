import { Router } from "express";
import * as authController from "../controllers/authController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import {
	loginValidators,
	registerValidators,
	validateRequest,
} from "../validators/authValidators.js";

const router = Router();

router.post("/register", ...registerValidators, validateRequest, authController.register);
router.post("/login", ...loginValidators, validateRequest, authController.login);
router.get("/me", authMiddleware, authController.profile);

export default router;
