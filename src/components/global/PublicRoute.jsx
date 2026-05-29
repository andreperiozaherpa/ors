import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import LoadingSpinner from './LoadingSpinner';

/**
 * Route guard component for public-only pages (e.g. login, register).
 * Redirects logged-in merchants directly to their active admin dashboard.
 */
export default function PublicRoute() {
  const { isAuthenticated, isLoading } = useAuth();

  // Show spinner during initial state validation
  if (isLoading) {
    return <LoadingSpinner />;
  }

  // Redirect to dashboard if session is already active
  if (isAuthenticated) {
    return <Navigate to="/service/dashboard" replace />;
  }

  // Allow guest navigation
  return <Outlet />;
}
