// ─── rentalApi.js ─────────────────────────────────────────────────────────────

import api from "./axios";
import { mockActiveSessions, mockCustomers, mockAddons } from "../data/mockData";

const USE_MOCK = import.meta.env.VITE_USE_MOCK !== "false";

export const rentalApi = {
  /** GET /rentals/active */
  getActive: async () => {
    if (USE_MOCK) {
      await new Promise((r) => setTimeout(r, 400));
      return mockActiveSessions;
    }
    const res = await api.get("/rentals/active");
    return res.data;
  },

  /** POST /rentals */
  create: async (data) => {
    if (USE_MOCK) {
      await new Promise((r) => setTimeout(r, 600));
      return {
        ...data,
        id:        Date.now(),
        startTime: new Date().toISOString(),
        status:    "active",
      };
    }
    const res = await api.post("/rentals", data);
    return res.data;
  },

  /** POST /rentals/:id/end */
  end: async (id) => {
    if (USE_MOCK) return { id, status: "ended", endTime: new Date().toISOString() };
    const res = await api.post(`/rentals/${id}/end`);
    return res.data;
  },

  /** POST /rentals/:id/extend */
  extend: async (id, minutes) => {
    if (USE_MOCK) return { id, extended: minutes };
    const res = await api.post(`/rentals/${id}/extend`, { minutes });
    return res.data;
  },

  /** POST /rentals/:id/addons */
  addAddon: async (id, addonId) => {
    if (USE_MOCK) {
      const addon = mockAddons.find((a) => a.id === addonId);
      return { rentalId: id, addon };
    }
    const res = await api.post(`/rentals/${id}/addons`, { addon_id: addonId });
    return res.data;
  },

  /** GET /customers */
  getCustomers: async () => {
    if (USE_MOCK) return mockCustomers;
    const res = await api.get("/customers");
    return res.data;
  },

  /** GET /addons */
  getAddons: async () => {
    if (USE_MOCK) return mockAddons;
    const res = await api.get("/addons");
    return res.data;
  },
};
