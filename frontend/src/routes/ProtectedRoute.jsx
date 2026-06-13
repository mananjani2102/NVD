/**
 * @module routes/ProtectedRoute
 * @description Route guard component for authenticated-only pages. Redirects to login if user is not authenticated.
 */
import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectIsAuthenticated } from '../redux/slices/authSlice.js';

// Guard: redirect to /login if user is not authenticated
const ProtectedRoute = ({ children }) => {
  const isAuthenticated = useSelector(selectIsAuthenticated);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
