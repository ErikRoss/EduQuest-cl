import React, { createContext, useContext, useState, useCallback } from 'react';
import { mockGoogleLogin, mockLogout, getPersistedUser } from '../services/authService';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [authUser, setAuthUser] = useState(() => getPersistedUser());
    const [isAuthenticated, setIsAuthenticated] = useState(() => !!getPersistedUser());
    const [loading, setLoading] = useState(false);

    const login = useCallback(async () => {
        setLoading(true);
        try {
            const result = await mockGoogleLogin();
            setAuthUser(result.user);
            setIsAuthenticated(true);
        } finally {
            setLoading(false);
        }
    }, []);

    const logout = useCallback(async () => {
        await mockLogout();
        setAuthUser(null);
        setIsAuthenticated(false);
    }, []);

    return (
        <AuthContext.Provider value={{ authUser, isAuthenticated, loading, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};
