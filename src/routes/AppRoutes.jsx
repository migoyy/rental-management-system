// ─── AppRoutes.jsx ────────────────────────────────────────────────────────────
// Central routing configuration.
// All lazy-loaded pages are declared here.

import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

import ProtectedRoute from "./ProtectedRoute";
import AppLayout      from "../layouts/AppLayout";

// Pages
import Login          from "../pages/Login";
import Dashboard      from "../pages/Dashboard";
import Workspace      from "../pages/Workspace";
import NewRental      from "../pages/NewRental";
import ActiveSessions from "../pages/ActiveSessions";
import Billing        from "../pages/Billing";
import Reports        from "../pages/Reports";
import Customers      from "../pages/Customers";
import Users          from "../pages/Users";
import Settings       from "../pages/Settings";

export default function AppRoutes() {
  const { isAuthenticated } = useAuth();

  return (
    <Routes>
      {/* ── Public ─────────────────────────────────────────────────────── */}
      <Route
        path="/login"
        element={
          isAuthenticated
            ? <Navigate to="/dashboard" replace />
            : <Login />
        }
      />

      {/* ── Protected — any authenticated user ─────────────────────────── */}
      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route path="/dashboard"  element={<Dashboard />} />
          <Route path="/workspace"  element={<Workspace />} />
          <Route path="/new-rental" element={<NewRental />} />
          <Route path="/sessions"   element={<ActiveSessions />} />
          <Route path="/billing"    element={<Billing />} />
          <Route path="/customers"  element={<Customers />} />
        </Route>
      </Route>

      {/* ── Protected — owner only ──────────────────────────────────────── */}
      <Route element={<ProtectedRoute roles={["owner"]} />}>
        <Route element={<AppLayout />}>
          <Route path="/reports"  element={<Reports />} />
          <Route path="/users"    element={<Users />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Route>

      {/* ── Fallback ────────────────────────────────────────────────────── */}
      <Route
        path="*"
        element={
          <Navigate to={isAuthenticated ? "/dashboard" : "/login"} replace />
        }
      />
    </Routes>
  );
}
