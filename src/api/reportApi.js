// ─── reportApi.js ─────────────────────────────────────────────────────────────

import api from "./axios";
import {
  mockRevenueWeekly,
  mockRevenueMonthly,
  mockPeakHours,
  mockSpaceUsage,
} from "../data/mockData";

const USE_MOCK = import.meta.env.VITE_USE_MOCK !== "false";

export const reportApi = {
  /** GET /reports/revenue?period=weekly|monthly */
  getRevenue: async (period = "weekly") => {
    if (USE_MOCK) {
      await new Promise((r) => setTimeout(r, 500));
      return period === "monthly" ? mockRevenueMonthly : mockRevenueWeekly;
    }
    const res = await api.get("/reports/revenue", { params: { period } });
    return res.data;
  },

  /** GET /reports/peak-hours */
  getPeakHours: async () => {
    if (USE_MOCK) return mockPeakHours;
    const res = await api.get("/reports/peak-hours");
    return res.data;
  },

  /** GET /reports/space-usage */
  getSpaceUsage: async () => {
    if (USE_MOCK) return mockSpaceUsage;
    const res = await api.get("/reports/space-usage");
    return res.data;
  },

  /** GET /reports/summary */
  getSummary: async () => {
    if (USE_MOCK) {
      return {
        todayRevenue:     4850,
        weekRevenue:      24600,
        monthRevenue:     98400,
        totalSessions:    312,
        avgSessionLength: "2h 18m",
        topSpace:         "PC-05",
      };
    }
    const res = await api.get("/reports/summary");
    return res.data;
  },
};
