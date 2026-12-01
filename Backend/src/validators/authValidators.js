import { body, validationResult } from "express-validator";

const emailValidator = () =>
	body("email")
		.isString().withMessage("Enter a valid email address.")
		.bail()
		.trim()
		.isEmail().withMessage("Enter a valid email address.")
		.bail()
		.isLength({ max: 255 }).withMessage("Email must be 255 characters or fewer.")
		.normalizeEmail();

const passwordValidator = () =>
	body("password")
		.isString().withMessage("Password is required.")
		.bail()
		.isLength({ min: 6, max: 72 }).withMessage("Password must be between 6 and 72 characters.")
		.bail()
		.custom((value) => Buffer.byteLength(value, "utf8") <= 72)
		.withMessage("Password must be 72 bytes or fewer.");

export const registerValidators = [
	body("fullName")
		.isString().withMessage("Full name is required.")
		.bail()
		.trim()
		.isLength({ min: 2, max: 100 })
		.withMessage("Full name must be between 2 and 100 characters."),
	emailValidator(),
	passwordValidator(),
];

export const loginValidators = [
	emailValidator(),
	passwordValidator(),
	body("role").optional().isIn(["patient", "doctor"]).withMessage("Select a valid account type."),
];

export function validateRequest(req, res, next) {
	const result = validationResult(req);
	if (result.isEmpty()) return next();

	const errors = {};
	for (const error of result.array()) errors[error.path] ??= error.msg;
	return res.status(400).json({ message: "Please check your information.", errors });
}