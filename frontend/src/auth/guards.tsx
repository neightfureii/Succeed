import { Navigate, Outlet, useLocation } from 'react-router-dom';
import type { Role } from '../api';
import { useAuth } from './AuthContext';

// Any logged-in user
export function RequireAuth() {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <p className="p-6 text-muted">Loading…</p>;
  if (!user) return <Navigate to="/login" replace state={{ from: location }} />;
  return <Outlet />;
}

// Only specific roles (the real enforcement is requireRole on the backend)
export function RequireRole({ roles }: { roles: Role[] }) {
  const { user } = useAuth();
  if (!user || !roles.includes(user.role)) return <Navigate to="/" replace />;
  return <Outlet />;
}