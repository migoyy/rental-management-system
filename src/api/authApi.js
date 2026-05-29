// ─── authApi.js ───────────────────────────────────────────────────────────────
// Prepared for Laravel Sanctum authentication.
// Set USE_MOCK=false and point VITE_API_URL to your Laravel server.

import api from "./axios";
import { mockUser } from "../data/mockData";

const USE_MOCK = import.meta.env.VITE_USE_MOCK !== "false";

export const authApi = {
  /**
   * POST /auth/login
   * Returns { token, user }
   */
  login: async (credentials) => {
    if (USE_MOCK) {
      await new Promise((r) => setTimeout(r, 800));
      if (
        credentials.email    === "admin@workspacehub.com" &&
        credentials.password === "password"
      ) {
        return { token: "mock_token_abc123", user: mockUser };
      }
      throw new Error("Invalid credentials");
    }
    const res = await api.post("/auth/login", credentials);
    return res.data;
  },

  /**
   * POST /auth/logout
   */
  logout: async () => {
    if (USE_MOCK) return;
    await api.post("/auth/logout");
  },

  /**
   * GET /auth/me
   * Returns the authenticated user object.
   */
  me: async () => {
    if (USE_MOCK) return mockUser;
    const res = await api.get("/auth/me");
    return res.data;
  },

  /**
   * POST /auth/forgot-password
   */
  forgotPassword: async (email) => {
    if (USE_MOCK) return { message: "Reset link sent." };
    const res = await api.post("/auth/forgot-password", { email });
    return res.data;
  },
};
