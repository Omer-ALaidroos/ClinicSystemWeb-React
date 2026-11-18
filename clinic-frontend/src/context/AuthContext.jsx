/**
 * AuthContext — Provides auth state across the app.
 * Wraps token/role/user state with React Context.
 */

import { createContext, useContext, useState, useCallback, useMemo } from 'react';
import {
  getToken,
  getUserRole,
  getUser,
  setToken as saveToken,
  setUserRole as saveUserRole,
  setUser as saveUser,
  clearAuth as clearStorage,
  isAuthenticated as checkAuth,
} from '../utils/storage';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => getToken());
  const [role, setRole] = useState(() => getUserRole());
  const [user, setUser] = useState(() => getUser());

  const login = useCallback((tokenValue, roleValue, userValue) => {
    saveToken(tokenValue);
    if (roleValue) saveUserRole(roleValue);
    if (userValue) saveUser(userValue);
    setToken(tokenValue);
    setRole(roleValue);
    setUser(userValue);
  }, []);

  const logout = useCallback(() => {
    clearStorage();
    setToken(null);
    setRole(null);
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      token,
      role,
      user,
      isAuthenticated: checkAuth(),
      login,
      logout,
    }),
    [token, role, user, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuthContext() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuthContext must be used within an AuthProvider');
  }
  return context;
}

export default AuthContext;
