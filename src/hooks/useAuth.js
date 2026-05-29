import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

/**
 * Custom hook to safely consume the AuthContext state and methods.
 * @returns {Object} Context values (user, isAuthenticated, isLoading, login, register, logout)
 */
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider. Make sure <AuthProvider> wraps your application root.');
  }
  return context;
}
export default useAuth;
