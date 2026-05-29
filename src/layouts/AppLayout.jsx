// ─── AppLayout.jsx ────────────────────────────────────────────────────────────
// Main authenticated shell: Sidebar + Topbar + page content via <Outlet />.

import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Topbar  from "../components/Topbar";
import Footer  from "../components/Footer";
import { useAppContext } from "../context/AppContext";

export default function AppLayout() {
  const { sidebarCollapsed } = useAppContext();

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Fixed sidebar */}
      <Sidebar />

      {/* Shifting main area */}
      <div
        className={`flex flex-col min-h-screen transition-all duration-300 ease-in-out
          ${sidebarCollapsed ? "lg:ml-[68px]" : "ml-0 lg:ml-64"}`}
      >
        {/* Sticky top bar */}
        <Topbar />

        {/* Page content */}
        <main className="flex-1 p-4 lg:p-6">
          <Outlet />
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
}
