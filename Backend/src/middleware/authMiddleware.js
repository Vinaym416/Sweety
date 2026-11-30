import jwt from "jsonwebtoken";

export default function authMiddleware(req, res, next) {
	const authorization = req.get("authorization") ?? "";
	const token = authorization.match(/^Bearer\s+(.+)$/i)?.[1];
	if (!token) {
		return res.status(401).json({ message: "Authentication required." });
	}
	if (!process.env.JWT_SECRET) {
		return res.status(500).json({ message: "JWT authentication is not configured." });
	}

	try {
		const payload = jwt.verify(token, process.env.JWT_SECRET);
		req.userId = payload.sub;
		next();
	} catch {
		return res.status(401).json({ message: "Your session is invalid or expired. Please log in again." });
	}
}
