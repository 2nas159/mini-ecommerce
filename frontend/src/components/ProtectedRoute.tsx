import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

interface ProtectedRouteProps {
    children: React.ReactNode;
    requireAuth?: boolean;
    redirectTo?: string;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ 
    children, 
    requireAuth = true,
    redirectTo = '/login'
}) => {
    const { isAuthenticated, isLoading } = useAuth();
    const location = useLocation();

    // Show loading spinner while checking authentication
    if (isLoading) {
        return (
            <div className="min-h-screen bg-white flex items-center justify-center">
                <div className="text-center">
                    <div className="w-16 h-16 border-4 border-gray-200 border-t-gray-900 rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-gray-600">Loading...</p>
                </div>
            </div>
        );
    }

    // If route requires authentication and user is not authenticated
    if (requireAuth && !isAuthenticated) {
        // Redirect to login page with return url
        return <Navigate to={redirectTo} state={{ from: location }} replace />;
    }

    // If route requires user to be logged out and user is authenticated
    if (!requireAuth && isAuthenticated) {
        // Redirect to home page
        return <Navigate to="/" replace />;
    }

    // Render the protected content
    return <>{children}</>;
};

// Convenience components for common use cases
export const RequireAuth: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <ProtectedRoute requireAuth={true}>{children}</ProtectedRoute>
);

export const RequireGuest: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <ProtectedRoute requireAuth={false}>{children}</ProtectedRoute>
);
