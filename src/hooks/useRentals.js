// ─── useRentals.js ────────────────────────────────────────────────────────────
// React Query hooks for rentals / active sessions / customers / addons.

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { rentalApi } from "../api/rentalApi";

// ── Query Keys ────────────────────────────────────────────────────────────────
export const RENTAL_KEYS = {
  all:      ["rentals"],
  active:   ["rentals", "active"],
  customers:["customers"],
  addons:   ["addons"],
};

// ── Queries ───────────────────────────────────────────────────────────────────

/**
 * Live active sessions — auto-refetches every 10 seconds.
 */
export const useActiveSessions = () =>
  useQuery({
    queryKey:      RENTAL_KEYS.active,
    queryFn:       rentalApi.getActive,
    refetchInterval: 10_000,
  });

/**
 * All customers list.
 */
export const useCustomers = () =>
  useQuery({
    queryKey: RENTAL_KEYS.customers,
    queryFn:  rentalApi.getCustomers,
    staleTime: 1000 * 60,
  });

/**
 * Available add-ons list.
 */
export const useAddons = () =>
  useQuery({
    queryKey: RENTAL_KEYS.addons,
    queryFn:  rentalApi.getAddons,
    staleTime: 1000 * 60 * 5,
  });

// ── Mutations ─────────────────────────────────────────────────────────────────

/**
 * Start a new rental session.
 * mutate({ customerId, workspaceId, addons })
 */
export const useCreateRental = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data) => rentalApi.create(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: RENTAL_KEYS.active });
      qc.invalidateQueries({ queryKey: ["workspaces"] });
    },
  });
};

/**
 * End an active session.
 * mutate(sessionId)
 */
export const useEndSession = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id) => rentalApi.end(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: RENTAL_KEYS.active });
      qc.invalidateQueries({ queryKey: ["workspaces"] });
      qc.invalidateQueries({ queryKey: ["billing"] });
    },
  });
};

/**
 * Extend a session.
 * mutate({ id, minutes })
 */
export const useExtendSession = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, minutes }) => rentalApi.extend(id, minutes),
    onSuccess: () => qc.invalidateQueries({ queryKey: RENTAL_KEYS.active }),
  });
};

/**
 * Add a product/service add-on to a running session.
 * mutate({ rentalId, addonId })
 */
export const useAddSessionAddon = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ rentalId, addonId }) => rentalApi.addAddon(rentalId, addonId),
    onSuccess: () => qc.invalidateQueries({ queryKey: RENTAL_KEYS.active }),
  });
};
