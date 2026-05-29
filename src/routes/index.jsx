import React from 'react';
import { createBrowserRouter } from 'react-router-dom';

// Pages
import LandingPage from '../pages/landing-page/LandingPage';
import LoginPage from '../pages/auth-page/LoginPage';
import RegisterPage from '../pages/auth-page/RegisterPage';
import DashboardPage from '../pages/admin-dashboard/DashboardPage';
import KasirPage from '../pages/admin-kasir/KasirPage';
import NotFoundPage from '../pages/NotFoundPage';

// Guards
import ProtectedRoute from '../components/global/ProtectedRoute';
import PublicRoute from '../components/global/PublicRoute';

/**
 * Global Router Configuration.
 * Separates public catalog views, guest-only forms, protected merchant areas, and error pages.
 */
export const router = createBrowserRouter([
  // 1. Root Landing Page
  {
    path: '/',
    element: <LandingPage />,
  },
  
  // 2. Guest-Only Routes (Login / Register)
  {
    element: <PublicRoute />,
    children: [
      {
        path: 'login',
        element: <LoginPage />,
      },
      {
        path: 'register',
        element: <RegisterPage />,
      },
    ],
  },
  
  // 3. Protected Merchant Routes (Dashboard / Point of Sale Kasir)
  {
    path: 'service',
    element: <ProtectedRoute />,
    children: [
      {
        path: 'dashboard',
        element: <DashboardPage />,
      },
      {
        path: 'kasir',
        element: <KasirPage />,
      },
    ],
  },
  
  // 4. Fallback Catch-All Page
  {
    path: '*',
    element: <NotFoundPage />,
  },
]);

export default router;
