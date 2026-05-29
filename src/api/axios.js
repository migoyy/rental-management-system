// ─── axios.js ─────────────────────────────────────────────────────────────────
// Central Axios instance. All API service files import from here.
// When the Laravel backend is ready, only VITE_API_URL needs to change.

import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8000/api",
  headers: {
    "Content-Type": "application/json",
    Accept:         "application/json",
  },
  withCredentials: true, // required for Laravel Sanctum cookies
});

// ── Request interceptor ───────────────────────────────────────────────────────
// Attach Bearer token on every request (Sanctum token-based auth).
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("auth_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ── Response interceptor ──────────────────────────────────────────────────────
// Globally handle 401 Unauthorised → redirect to login.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("auth_token");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default api;
