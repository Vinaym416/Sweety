import { ApiError, USE_MOCK, mockDelay, request, tokenStorage } from './api';
import { loadDb, newId, saveDb } from './mock/mockDb';
const USER_KEY = 'sweety_user';
const toPublicUser = (u) => ({ id: u.id, fullName: u.fullName, email: u.email, role: u.role || 'patient' });
function saveSession(token, user) {
    tokenStorage.set(token);
    window.localStorage.setItem(USER_KEY, JSON.stringify(user));
}
export function getCurrentUser() {
    if (typeof window === 'undefined' || !tokenStorage.get())
        return null;
    try {
        return JSON.parse(window.localStorage.getItem(USER_KEY));
    }
    catch {
        return null;
    }
}
export function getCurrentUserId() {
    const user = getCurrentUser();
    if (!user)
        throw new ApiError('Your session has expired. Please log in again.', 401);
    return user.id;
}
// POST /auth/login -> { token, user }
export async function login({ email, password, role = 'patient' }) {
    if (!USE_MOCK) {
        const data = await request('/auth/login', { method: 'POST', body: { email, password, role }, auth: false });
        saveSession(data.token, data.user);
        return data.user;
    }
    await mockDelay();
    const db = loadDb();
    const user = db.users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase());
    if (!user || user.password !== password)
        throw new ApiError('Incorrect email or password.', 401);
    if ((user.role || 'patient') !== role)
        throw new ApiError(`This account is not registered for ${role} sign-in.`, 403);
    const publicUser = toPublicUser(user);
    saveSession(`mock-token-${user.id}`, publicUser);
    return publicUser;
}
// POST /auth/register -> { token, user }
export async function register({ fullName, email, password }) {
    if (!USE_MOCK) {
        const data = await request('/auth/register', {
            method: 'POST',
            body: { fullName, email, password },
            auth: false,
        });
        saveSession(data.token, data.user);
        return data.user;
    }
    await mockDelay();
    const db = loadDb();
    const normalized = email.trim().toLowerCase();
    if (db.users.some((u) => u.email.toLowerCase() === normalized)) {
        throw new ApiError('An account with this email already exists.', 409, {
            email: 'This email is already registered. Try logging in.',
        });
    }
    const user = { id: newId('u'), fullName: fullName.trim(), email: normalized, password, role: 'patient' };
    db.users.push(user);
    saveDb(db);
    const publicUser = toPublicUser(user);
    saveSession(`mock-token-${user.id}`, publicUser);
    return publicUser;
}
export async function logout() {
    tokenStorage.clear();
    window.localStorage.removeItem(USER_KEY);
}
