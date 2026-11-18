/**
 * ProtectedRoute — Route guard that redirects to login if not authenticated.
 */

import { Navigate, useLocation } from 'react-router';
import { isAuthenticated } from '../../utils/storage';

export default function ProtectedRoute({ children }) {
  const location = useLocation();

  if (!isAuthenticated()) {
    return <Navigate to="/" state={{ from: location }} replace />;
  }

  return children;
}
