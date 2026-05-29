import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import LoadingSpinner from './LoadingSpinner';

/**
 * Route guard component that restricts access to authenticated users.
 * Redirects unauthenticated requests to the login portal.
 */
export default function ProtectedRoute() {
  const { isAuthenticated, isLoading } = useAuth();

  // Keep loading spinner active during localStorage read/session validation
  if (isLoading) {
    return <LoadingSpinner />;
  }

  // If merchant is not authenticated, gracefully redirect to login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // If authorized, render the active route component
  return <Outlet />;
}
