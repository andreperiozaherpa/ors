import React, { createContext, useState, useEffect } from 'react';
import { authService } from '../services/authService';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Read existing session from localStorage on application mount
  useEffect(() => {
    const initSession = () => {
      const activeUser = authService.getStoredSession();
      if (activeUser) {
        setUser(activeUser);
      }
      setIsLoading(false);
    };

    initSession();
  }, []);

  const login = async (email, password) => {
    try {
      const activeUser = await authService.login(email, password);
      setUser(activeUser);
      return activeUser;
    } catch (err) {
      throw err;
    }
  };

  const register = async (merchantData) => {
    try {
      const newMerchant = await authService.register(merchantData);
      return newMerchant;
    } catch (err) {
      throw err;
    }
  };

  const logout = async () => {
    try {
      await authService.logout();
      setUser(null);
    } catch (err) {
      console.error('Logout error:', err);
      // Fallback: forcefully clear state
      setUser(null);
    }
  };

  const value = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    register,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
