// ─── ProtectedRoute.jsx ───────────────────────────────────────────────────────
// Wraps private routes. Redirects to /login if not authenticated.
// Optionally restricts to specific roles.

import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Loader from "../components/Loader";

/**
 * Usage in AppRoutes:
 *   <Route element={<ProtectedRoute />}>          // any authenticated user
 *   <Route element={<ProtectedRoute roles={["owner"]} />}>  // owner only
 */
export default function ProtectedRoute({ roles }) {
  const { isAuthenticated, user, loading } = useAuth();

  // Still rehydrating token from localStorage
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <Loader text="Authenticating…" />
      </div>
    );
  }

  // Not logged in → send to login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Role restriction — send back to dashboard if not allowed
  if (roles && !roles.includes(user?.role)) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
}
