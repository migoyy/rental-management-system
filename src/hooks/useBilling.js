// ─── useBilling.js ────────────────────────────────────────────────────────────
// React Query hooks for billing / invoices / checkout.

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { billingApi } from "../api/billingApi";

// ── Query Keys ────────────────────────────────────────────────────────────────
export const BILLING_KEYS = {
  all:    ["billing"],
  list:   (params) => ["billing", "list", params],
  detail: (id)     => ["billing", "detail", id],
};

// ── Queries ───────────────────────────────────────────────────────────────────

/**
 * Fetch billing / invoice history.
 * const { data } = useBillingHistory({ status: "pending" });
 */
export const useBillingHistory = (params) =>
  useQuery({
    queryKey: BILLING_KEYS.list(params),
    queryFn:  () => billingApi.getHistory(params),
    staleTime: 1000 * 30,
  });

/**
 * Fetch a single invoice.
 */
export const useInvoice = (id) =>
  useQuery({
    queryKey: BILLING_KEYS.detail(id),
    queryFn:  () => billingApi.getInvoice(id),
    enabled:  !!id,
  });

// ── Mutations ─────────────────────────────────────────────────────────────────

/**
 * Checkout / close a session and generate an invoice.
 * mutate({ rentalId, data: { paymentMethod, discount } })
 */
export const useCheckout = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ rentalId, data }) => billingApi.checkout(rentalId, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: BILLING_KEYS.all });
      qc.invalidateQueries({ queryKey: ["rentals", "active"] });
      qc.invalidateQueries({ queryKey: ["workspaces"] });
    },
  });
};

/**
 * Apply a discount to an existing invoice.
 * mutate({ id, discountPercent })
 */
export const useApplyDiscount = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, discountPercent }) => billingApi.applyDiscount(id, discountPercent),
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: BILLING_KEYS.detail(id) });
      qc.invalidateQueries({ queryKey: BILLING_KEYS.all });
    },
  });
};
