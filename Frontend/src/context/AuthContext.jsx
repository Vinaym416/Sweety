import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import * as authService from '@/services/authService';
const AuthContext = createContext(null);
export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [ready, setReady] = useState(false);
    useEffect(() => {
        setUser(authService.getCurrentUser());
        setReady(true);
    }, []);
    const login = useCallback(async (credentials) => {
        const u = await authService.login(credentials);
        setUser(u);
        return u;
    }, []);
    const register = useCallback(async (details) => {
        const u = await authService.register(details);
        setUser(u);
        return u;
    }, []);
    const logout = useCallback(async () => {
        await authService.logout();
        setUser(null);
    }, []);
    const value = useMemo(() => ({ user, ready, login, register, logout }), [user, ready, login, register, logout]);
    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx)
        throw new Error('useAuth must be used inside AuthProvider');
    return ctx;
}
