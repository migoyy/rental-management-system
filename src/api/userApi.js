// ─── userApi.js ───────────────────────────────────────────────────────────────

import api from "./axios";
import { mockStaff, mockCustomers } from "../data/mockData";

const USE_MOCK = import.meta.env.VITE_USE_MOCK !== "false";

export const userApi = {
  // ── Staff ──────────────────────────────────────────────────────────────────

  /** GET /users */
  getStaff: async () => {
    if (USE_MOCK) {
      await new Promise((r) => setTimeout(r, 400));
      return mockStaff;
    }
    const res = await api.get("/users");
    return res.data;
  },

  /** POST /users */
  createStaff: async (data) => {
    if (USE_MOCK) return { id: Date.now(), ...data, status: "active" };
    const res = await api.post("/users", data);
    return res.data;
  },

  /** PUT /users/:id */
  updateStaff: async (id, data) => {
    if (USE_MOCK) return { id, ...data };
    const res = await api.put(`/users/${id}`, data);
    return res.data;
  },

  /** DELETE /users/:id */
  deleteStaff: async (id) => {
    if (USE_MOCK) return { success: true };
    await api.delete(`/users/${id}`);
  },

  // ── Customers ──────────────────────────────────────────────────────────────

  /** GET /customers */
  getCustomers: async () => {
    if (USE_MOCK) {
      await new Promise((r) => setTimeout(r, 400));
      return mockCustomers;
    }
    const res = await api.get("/customers");
    return res.data;
  },

  /** POST /customers */
  createCustomer: async (data) => {
    if (USE_MOCK) return { id: Date.now(), ...data, totalVisits: 0, totalSpent: 0, status: "active" };
    const res = await api.post("/customers", data);
    return res.data;
  },

  /** PUT /customers/:id */
  updateCustomer: async (id, data) => {
    if (USE_MOCK) return { id, ...data };
    const res = await api.put(`/customers/${id}`, data);
    return res.data;
  },
};
