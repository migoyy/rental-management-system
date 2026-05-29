// ─── Sidebar.jsx ──────────────────────────────────────────────────────────────

import {
  LayoutDashboard, Monitor, Plus, Zap, CreditCard,
  Users, BarChart3, ShieldCheck, Settings, LogOut, Building2,
} from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth }       from "../context/AuthContext";
import { useAppContext } from "../context/AppContext";
import { getInitials }   from "../utils/helpers";

const NAV_ITEMS = [
  { path: "/dashboard",  label: "Dashboard",       Icon: LayoutDashboard, roles: ["owner", "cashier"] },
  { path: "/workspace",  label: "Workspaces",      Icon: Monitor,         roles: ["owner", "cashier"] },
  { path: "/new-rental", label: "New Rental",       Icon: Plus,            roles: ["owner", "cashier"] },
  { path: "/sessions",   label: "Active Sessions",  Icon: Zap,             roles: ["owner", "cashier"], badge: true },
  { path: "/billing",    label: "Billing",          Icon: CreditCard,      roles: ["owner", "cashier"] },
  { path: "/customers",  label: "Customers",        Icon: Users,           roles: ["owner", "cashier"] },
  { path: "/reports",    label: "Reports",          Icon: BarChart3,       roles: ["owner"] },
  { path: "/users",      label: "Staff & Users",    Icon: ShieldCheck,     roles: ["owner"] },
  { path: "/settings",   label: "Settings",         Icon: Settings,        roles: ["owner"] },
];

export default function Sidebar() {
  const { user, logout }                                    = useAuth();
  const { sidebarCollapsed, toggleSidebar, activeSessions } = useAppContext();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const filtered = NAV_ITEMS.filter((n) =>
    n.roles.includes(user?.role || "cashier")
  );

  return (
    <>
      {/* Mobile backdrop */}
      {!sidebarCollapsed && (
        <div
          className="fixed inset-0 bg-black/40 z-30 lg:hidden"
          onClick={toggleSidebar}
        />
      )}

      <aside
        className={`fixed left-0 top-0 h-full z-40 bg-slate-900 flex flex-col
          transition-all duration-300 ease-in-out
          ${sidebarCollapsed ? "w-0 lg:w-[68px] overflow-hidden" : "w-64"}`}
      >
        {/* ── Brand ──────────────────────────────────────────────────────── */}
        <div
          className={`flex items-center gap-3 px-4 py-[18px] border-b border-slate-800
            ${sidebarCollapsed ? "lg:justify-center" : ""}`}
        >
          <div className="w-9 h-9 bg-blue-500 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-blue-900/40">
            <Building2 size={17} className="text-white" />
          </div>
          {!sidebarCollapsed && (
            <div className="overflow-hidden">
              <p className="text-white font-bold text-sm leading-none">WorkspaceHub</p>
              <p className="text-slate-400 text-xs mt-0.5">KAP IT Solutions</p>
            </div>
          )}
        </div>

        {/* ── Navigation ─────────────────────────────────────────────────── */}
        <nav className="flex-1 px-2 py-3 space-y-0.5 overflow-y-auto">
          {filtered.map(({ path, label, Icon, badge }) => (
            <NavLink
              key={path}
              to={path}
              title={sidebarCollapsed ? label : ""}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium
                 transition-all duration-150 w-full
                 ${isActive
                   ? "bg-blue-600 text-white shadow-lg shadow-blue-900/30"
                   : "text-slate-400 hover:bg-slate-800 hover:text-white"}
                 ${sidebarCollapsed ? "lg:justify-center" : ""}`
              }
            >
              <Icon size={17} className="flex-shrink-0" />
              {!sidebarCollapsed && (
                <span className="flex-1 text-left">{label}</span>
              )}
              {!sidebarCollapsed && badge && activeSessions > 0 && (
                <span className="ml-auto w-5 h-5 bg-blue-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                  {activeSessions}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        {/* ── User + Logout ───────────────────────────────────────────────── */}
        <div className="px-2 pb-4 pt-3 border-t border-slate-800 space-y-0.5">
          <div className={`flex items-center gap-2.5 px-3 py-2 ${sidebarCollapsed ? "lg:justify-center" : ""}`}>
            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
              {getInitials(user?.name)}
            </div>
            {!sidebarCollapsed && (
              <div className="overflow-hidden">
                <p className="text-white text-sm font-semibold truncate">{user?.name}</p>
                <p className="text-slate-400 text-xs capitalize">{user?.role}</p>
              </div>
            )}
          </div>

          <button
            onClick={handleLogout}
            title={sidebarCollapsed ? "Logout" : ""}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-slate-400
              hover:bg-red-900/30 hover:text-red-400 text-sm transition-colors
              ${sidebarCollapsed ? "lg:justify-center" : ""}`}
          >
            <LogOut size={16} />
            {!sidebarCollapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>
    </>
  );
}
