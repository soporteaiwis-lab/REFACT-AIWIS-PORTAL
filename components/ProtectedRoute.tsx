import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: 'admin' | 'client';
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, requiredRole }) => {
  const { user, isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    // Redirect to login page, but save the current location they were trying to go to
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Basic Role Based Access Control
  if (requiredRole && user?.role !== requiredRole && user?.role !== 'admin') {
     // If user is client but tries to access admin, or vice versa (Admin can access everything)
     return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;