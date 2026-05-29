// ─── useWorkspace.js ──────────────────────────────────────────────────────────
// React Query hooks for workspace data.
// All data flows through workspaceApi — swap mock for real API seamlessly.

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { workspaceApi } from "../api/workspaceApi";

// ── Query Keys ────────────────────────────────────────────────────────────────
export const WORKSPACE_KEYS = {
  all:    ["workspaces"],
  list:   (params) => ["workspaces", "list", params],
  detail: (id)     => ["workspaces", "detail", id],
};

// ── Queries ───────────────────────────────────────────────────────────────────

/**
 * Fetch all workspaces, optionally filtered.
 * const { data, isLoading, error } = useWorkspaces({ status: "available" });
 */
export const useWorkspaces = (params) =>
  useQuery({
    queryKey: WORKSPACE_KEYS.list(params),
    queryFn:  () => workspaceApi.getAll(params),
    staleTime: 1000 * 20,
  });

/**
 * Fetch a single workspace by id.
 */
export const useWorkspace = (id) =>
  useQuery({
    queryKey: WORKSPACE_KEYS.detail(id),
    queryFn:  () => workspaceApi.getById(id),
    enabled:  !!id,
  });

// ── Mutations ─────────────────────────────────────────────────────────────────

export const useCreateWorkspace = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data) => workspaceApi.create(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: WORKSPACE_KEYS.all }),
  });
};

export const useUpdateWorkspace = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }) => workspaceApi.update(id, data),
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: WORKSPACE_KEYS.all });
      qc.invalidateQueries({ queryKey: WORKSPACE_KEYS.detail(id) });
    },
  });
};

export const useDeleteWorkspace = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id) => workspaceApi.delete(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: WORKSPACE_KEYS.all }),
  });
};

export const useUpdateWorkspaceStatus = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }) => workspaceApi.updateStatus(id, status),
    onSuccess: () => qc.invalidateQueries({ queryKey: WORKSPACE_KEYS.all }),
  });
};
