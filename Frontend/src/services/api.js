// Shared HTTP client for the Node.js + Express REST API.
// Set VITE_USE_MOCK=false and VITE_API_BASE_URL in .env to use the real backend.
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';
export const USE_MOCK = import.meta.env.VITE_USE_MOCK !== 'false';
const TOKEN_KEY = 'sweety_token';
let redirectingAfterUnauthorized = false;
export const tokenStorage = {
    get: () => (typeof window === 'undefined' ? null : window.localStorage.getItem(TOKEN_KEY)),
    set: (token) => window.localStorage.setItem(TOKEN_KEY, token),
    clear: () => window.localStorage.removeItem(TOKEN_KEY),
};
function handleUnauthorized() {
    if (typeof window === 'undefined' || redirectingAfterUnauthorized) return;
    redirectingAfterUnauthorized = true;
    tokenStorage.clear();
    window.localStorage.removeItem('sweety_user');
    if (window.location.pathname !== '/login' || window.location.search !== '?session=expired') {
        window.location.replace('/login?session=expired');
    }
}
export class ApiError extends Error {
    constructor(message, status = 0, fieldErrors = null) {
        super(message);
        this.name = 'ApiError';
        this.status = status;
        this.fieldErrors = fieldErrors; // e.g. { slot: '...', value: '...' }
    }
}
export async function request(path, { method = 'GET', body, auth = true, params } = {}) {
    const baseUrl = API_BASE_URL.replace(/\/+$/, '');
    const endpoint = path.replace(/^\/+/, '');
    const url = new URL(`${baseUrl}/${endpoint}`);
    if (params)
        Object.entries(params).forEach(([k, v]) => v != null && url.searchParams.set(k, v));
    const headers = { 'Content-Type': 'application/json' };
    const token = tokenStorage.get();
    if (auth && token)
        headers.Authorization = `Bearer ${token}`;
    let res;
    try {
        res = await fetch(url, { method, headers, body: body ? JSON.stringify(body) : undefined });
    }
    catch {
        throw new ApiError('Cannot reach the server. Check your connection and try again.');
    }
    const data = res.status === 204 ? null : await res.json().catch(() => null);
    if (!res.ok) {
        if (res.status === 401 && auth)
            handleUnauthorized();
        throw new ApiError(data?.message || 'Something went wrong. Please try again.', res.status, data?.errors || null);
    }
    return data;
}
// Simulated network latency for the mock data layer.
export function mockDelay(ms = 350) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}
