import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { createUser, findUserByEmail, findUserById } from "../models/user.js";

function httpError(status, message, errors) {
	return Object.assign(new Error(message), { status, errors });
}

function createToken(user) {
	if (!process.env.JWT_SECRET) {
		throw new Error("JWT_SECRET is not configured.");
	}
	return jwt.sign({ sub: String(user.id) }, process.env.JWT_SECRET, { expiresIn: "24h" });
}

function createSession(user) {
	return {
		token: createToken(user),
		user: { id: user.id, fullName: user.fullName, email: user.email, role: user.role },
	};
}

export async function register({ fullName, email, password }) {
	const normalizedEmail = email.trim().toLowerCase();
	if (await findUserByEmail(normalizedEmail)) {
		throw httpError(409, "An account with this email already exists.", {
			email: "This email is already registered. Try logging in.",
		});
	}

	const passwordHash = await bcrypt.hash(password, 12);
	try {
		return createSession(
			await createUser({ fullName: fullName.trim(), email: normalizedEmail, passwordHash }),
		);
	} catch (error) {
		if (error.code === "23505") {
			throw httpError(409, "An account with this email already exists.", {
				email: "This email is already registered. Try logging in.",
			});
		}
		throw error;
	}
}

export async function login({ email, password, role }) {
	const user = await findUserByEmail(email.trim().toLowerCase());
	if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
		throw httpError(401, "Incorrect email or password.");
	}
	if (role && user.role !== role) {
		throw httpError(403, `This account is not registered for ${role} sign-in.`);
	}
	return createSession(user);
}

export async function getProfile(id) {
	const user = await findUserById(id);
	if (!user) throw httpError(401, "Your account is no longer available.");
	return user;
}
