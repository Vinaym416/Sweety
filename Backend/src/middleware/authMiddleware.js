import jwt from "jsonwebtoken";
import { findUserById } from "../models/user.js";

export default async function authMiddleware(req, res, next) {
	const authorization = req.get("authorization") ?? "";
	const token = authorization.match(/^Bearer\s+(.+)$/i)?.[1];
	if (!token) {
		return res.status(401).json({ message: "Authentication required." });
	}
	if (!process.env.JWT_SECRET) {
		return res.status(500).json({ message: "JWT authentication is not configured." });
	}

	let payload;
	try {
		payload = jwt.verify(token, process.env.JWT_SECRET);
	} catch {
		return res.status(401).json({ message: "Your session is invalid or expired. Please log in again." });
	}

	const user = await findUserById(payload.sub);
	if (!user) {
		return res.status(401).json({ message: "Your account is no longer available." });
	}
	req.userId = String(user.id);
	req.userRole = user.role;
	return next();
}

export function requireRole(role) {
	return (req, res, next) => {
		if (req.userRole !== role) {
			return res.status(403).json({ message: "You are not authorized to access this resource." });
		}
		next();
	};
}
