// ─── Topbar.jsx ───────────────────────────────────────────────────────────────

import { Bell, Menu, Settings } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import { useAuth }       from "../context/AuthContext";
import { getInitials }   from "../utils/helpers";

const PAGE_LABELS = {
  "/dashboard":  "Dashboard",
  "/workspace":  "Workspaces",
  "/new-rental": "New Rental",
  "/sessions":   "Active Sessions",
  "/billing":    "Billing",
  "/customers":  "Customers",
  "/reports":    "Reports",
  "/users":      "Staff & Users",
  "/settings":   "Settings",
};

export default function Topbar() {
  const navigate  = useNavigate();
  const location  = useLocation();
  const { toggleSidebar } = useAppContext();
  const { user }          = useAuth();

  const label = PAGE_LABELS[location.pathname] || "Dashboard";

  return (
    <header className="h-[60px] bg-white border-b border-slate-100 flex items-center justify-between px-4 lg:px-6 sticky top-0 z-20 shadow-sm">
      {/* Left */}
      <div className="flex items-center gap-3">
        <button
          onClick={toggleSidebar}
          className="w-9 h-9 flex items-center justify-center rounded-xl hover:bg-slate-100 text-slate-500 transition-colors"
          aria-label="Toggle sidebar"
        >
          <Menu size={19} />
        </button>
        <div>
          <h1 className="text-[15px] font-bold text-slate-800 leading-none">{label}</h1>
          <p className="text-[11px] text-slate-400 mt-0.5">WorkspaceHub · CDO</p>
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-1.5">
        <button
          className="relative w-9 h-9 flex items-center justify-center rounded-xl hover:bg-slate-100 text-slate-500 transition-colors"
          aria-label="Notifications"
        >
          <Bell size={17} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white" />
        </button>

        <button
          onClick={() => navigate("/settings")}
          className="w-9 h-9 flex items-center justify-center rounded-xl hover:bg-slate-100 text-slate-500 transition-colors"
          aria-label="Settings"
        >
          <Settings size={17} />
        </button>

        {/* Avatar */}
        <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center text-white text-xs font-bold ml-1 select-none">
          {getInitials(user?.name)}
        </div>
      </div>
    </header>
  );
}
