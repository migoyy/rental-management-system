// ─── workspaceApi.js ──────────────────────────────────────────────────────────

import api from "./axios";
import { mockWorkspaces } from "../data/mockData";

const USE_MOCK = import.meta.env.VITE_USE_MOCK !== "false";

export const workspaceApi = {
  /** GET /workspaces */
  getAll: async (params) => {
    if (USE_MOCK) {
      await new Promise((r) => setTimeout(r, 400));
      return mockWorkspaces;
    }
    const res = await api.get("/workspaces", { params });
    return res.data;
  },

  /** GET /workspaces/:id */
  getById: async (id) => {
    if (USE_MOCK) return mockWorkspaces.find((w) => w.id === id) ?? null;
    const res = await api.get(`/workspaces/${id}`);
    return res.data;
  },

  /** POST /workspaces */
  create: async (data) => {
    if (USE_MOCK) return { ...data, id: Date.now(), status: "available" };
    const res = await api.post("/workspaces", data);
    return res.data;
  },

  /** PUT /workspaces/:id */
  update: async (id, data) => {
    if (USE_MOCK) return { id, ...data };
    const res = await api.put(`/workspaces/${id}`, data);
    return res.data;
  },

  /** DELETE /workspaces/:id */
  delete: async (id) => {
    if (USE_MOCK) return { success: true };
    await api.delete(`/workspaces/${id}`);
  },

  /** PATCH /workspaces/:id/status */
  updateStatus: async (id, status) => {
    if (USE_MOCK) return { id, status };
    const res = await api.patch(`/workspaces/${id}/status`, { status });
    return res.data;
  },
};
