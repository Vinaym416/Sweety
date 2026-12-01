import { body, param, query, validationResult } from "express-validator";

const dateValidator = (field) =>
	field
		.isISO8601({ strict: true, strictSeparator: true })
		.withMessage("Enter a valid date.")
		.bail()
		.custom((value) => value <= new Date().toISOString().slice(0, 10))
		.withMessage("Future dates are not allowed.");

export const rangeValidators = [
	dateValidator(query("from")),
	dateValidator(query("to")),
	query("to").custom((to, { req }) => to >= req.query.from).withMessage("End date must be on or after start date."),
];

export const readingValidators = [
	dateValidator(body("date")),
	body("slot")
		.isIn(["morning_fasting", "after_breakfast", "after_lunch", "after_dinner"])
		.withMessage("Select a valid time slot."),
	body("value")
		.isInt({ min: 40, max: 600 })
		.withMessage("Value must be a whole number between 40 and 600 mg/dl.")
		.toInt(),
];

export const idValidator = [
	param("id").isInt({ min: 1 }).withMessage("Reading ID must be a positive integer."),
];

export function validateReadingRequest(req, res, next) {
	const result = validationResult(req);
	if (result.isEmpty()) return next();

	const errors = {};
	for (const error of result.array()) errors[error.path] ??= error.msg;
	return res.status(400).json({ message: "Please check the reading information.", errors });
}