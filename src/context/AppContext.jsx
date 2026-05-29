// ─── AppContext.jsx ───────────────────────────────────────────────────────────

import { createContext, useContext, useState, useCallback } from "react";

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [toasts,           setToasts]           = useState([]);
  const [activeSessions,   setActiveSessions]   = useState(0); // live count for sidebar badge

  // ── Sidebar ────────────────────────────────────────────────────────────────
  const toggleSidebar = useCallback(() => {
    setSidebarCollapsed((c) => !c);
  }, []);

  // ── Toast notifications ───────────────────────────────────────────────────
  /**
   * addToast("Session started!", "success")
   * addToast("Something went wrong", "error")
   * addToast("Check billing", "warning")
   */
  const addToast = useCallback((message, type = "success", duration = 3500) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, duration);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <AppContext.Provider
      value={{
        sidebarCollapsed,
        toggleSidebar,
        toasts,
        addToast,
        removeToast,
        activeSessions,
        setActiveSessions,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useAppContext must be used inside <AppProvider>");
  return ctx;
};
