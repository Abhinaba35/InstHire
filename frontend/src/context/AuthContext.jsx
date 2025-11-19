import { createContext, useContext, useMemo, useState } from 'react';
import { loginUser, registerUser, registerWorker } from '../services/api.js';
import { persistToken, clearAuthHeader } from '../lib/http.js';

const AuthContext = createContext();

const STORAGE_KEY = 'jobsupi_user';

const readStoredUser = () => {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (error) {
    return null;
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => readStoredUser());
  const [authLoading, setAuthLoading] = useState(false);

  const saveUser = (incomingUser, token) => {
    setUser(incomingUser);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(incomingUser));
    if (token) persistToken(token);
  };

  const handleLogin = async (credentials) => {
    setAuthLoading(true);
    try {
      const response = await loginUser(credentials);
      saveUser(response.user, response.token);
      return response.user;
    } finally {
      setAuthLoading(false);
    }
  };

  const handleRegister = async (payload) => {
    setAuthLoading(true);
    try {
      const response = await registerUser(payload);
      saveUser(response.user, response.token);
      return response.user;
    } finally {
      setAuthLoading(false);
    }
  };

  const handleWorkerRegister = async (payload) => {
    setAuthLoading(true);
    try {
      const response = await registerWorker(payload);
      saveUser(response.user, response.token);
      return response.user;
    } finally {
      setAuthLoading(false);
    }
  };

  const logout = () => {
    clearAuthHeader();
    if (typeof window !== 'undefined') {
      localStorage.removeItem(STORAGE_KEY);
    }
    setUser(null);
  };

  const value = useMemo(
    () => ({
      user,
      authLoading,
      login: handleLogin,
      register: handleRegister,
      registerWorker: handleWorkerRegister,
      logout,
    }),
    [user, authLoading],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

