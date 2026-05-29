// ─── AuthContext.jsx ──────────────────────────────────────────────────────────

import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { authApi } from "../api/authApi";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user,    setUser]    = useState(null);
  const [token,   setToken]   = useState(() => localStorage.getItem("auth_token"));
  const [loading, setLoading] = useState(true);

  // On mount — rehydrate user from stored token
  useEffect(() => {
    const init = async () => {
      if (token) {
        try {
          const me = await authApi.me();
          setUser(me);
        } catch {
          setToken(null);
          localStorage.removeItem("auth_token");
        }
      }
      setLoading(false);
    };
    init();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const login = useCallback(async (credentials) => {
    const data = await authApi.login(credentials);
    localStorage.setItem("auth_token", data.token);
    setToken(data.token);
    setUser(data.user);
    return data;
  }, []);

  const logout = useCallback(async () => {
    try { await authApi.logout(); } catch { /* ignore */ }
    localStorage.removeItem("auth_token");
    setToken(null);
    setUser(null);
  }, []);

  /** Check if the current user has a specific permission string */
  const hasPermission = useCallback(
    (permission) => user?.permissions?.includes(permission) ?? false,
    [user]
  );

  /** Check if the current user has a specific role */
  const hasRole = useCallback(
    (role) => user?.role === role,
    [user]
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        isAuthenticated: !!token,
        login,
        logout,
        hasPermission,
        hasRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
};
