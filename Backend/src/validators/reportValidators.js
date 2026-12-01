import { query, validationResult } from "express-validator";

export const reportDateValidators = [
	query("date")
		.isISO8601({ strict: true, strictSeparator: true })
		.withMessage("Enter a valid date.")
		.bail()
		.custom((value) => value <= new Date().toISOString().slice(0, 10))
		.withMessage("Future dates are not allowed."),
];

export function validateReportRequest(req, res, next) {
	const result = validationResult(req);
	if (result.isEmpty()) return next();

	const errors = {};
	for (const error of result.array()) errors[error.path] ??= error.msg;
	return res.status(400).json({ message: "Please check the report date.", errors });
}