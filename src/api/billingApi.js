// ─── billingApi.js ────────────────────────────────────────────────────────────

import api from "./axios";
import { mockBillingHistory } from "../data/mockData";

const USE_MOCK = import.meta.env.VITE_USE_MOCK !== "false";

export const billingApi = {
  /** GET /billing */
  getHistory: async (params) => {
    if (USE_MOCK) {
      await new Promise((r) => setTimeout(r, 400));
      return mockBillingHistory;
    }
    const res = await api.get("/billing", { params });
    return res.data;
  },

  /** GET /billing/:id */
  getInvoice: async (id) => {
    if (USE_MOCK) return mockBillingHistory.find((b) => b.id === id) ?? null;
    const res = await api.get(`/billing/${id}`);
    return res.data;
  },

  /** POST /billing/:rentalId/checkout */
  checkout: async (rentalId, data) => {
    if (USE_MOCK) {
      await new Promise((r) => setTimeout(r, 600));
      return {
        invoiceNo: `INV-2025-${String(Date.now()).slice(-4)}`,
        ...data,
        status:    "paid",
        date:      new Date().toLocaleDateString("en-PH", { month: "short", day: "numeric", year: "numeric" }),
      };
    }
    const res = await api.post(`/billing/${rentalId}/checkout`, data);
    return res.data;
  },

  /** POST /billing/:id/discount */
  applyDiscount: async (id, discountPercent) => {
    if (USE_MOCK) return { id, discount: discountPercent };
    const res = await api.post(`/billing/${id}/discount`, { discount: discountPercent });
    return res.data;
  },
};
