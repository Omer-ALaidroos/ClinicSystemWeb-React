/**
 * useReceptionists & Mutation Hooks – React Query hooks for Receptionist Management
 * Manages queries, cache invalidation, and async mutations.
 */

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  getAllReceptionists,
  getReceptionistById,
  createReceptionist,
  updateReceptionist,
  deactivateReceptionist,
  restoreReceptionist,
} from '../api/receptionistApi';

export const RECEPTIONISTS_QUERY_KEY = ['receptionists'];

/**
 * Hook to fetch all receptionists with optional filters.
 *
 * @param {{ search?: string, isActive?: boolean }} filters
 */
export function useReceptionists(filters = {}) {
  const { search, isActive } = filters;

  return useQuery({
    queryKey: [...RECEPTIONISTS_QUERY_KEY, { search: search ?? '', isActive: isActive ?? null }],
    queryFn: () => getAllReceptionists({ search, isActive }),
    staleTime: 1000 * 60 * 3, // 3 minutes
  });
}

/**
 * Hook to fetch a single receptionist by GUID.
 *
 * @param {string} id
 */
export function useReceptionistDetails(id) {
  return useQuery({
    queryKey: [...RECEPTIONISTS_QUERY_KEY, id],
    queryFn: () => getReceptionistById(id),
    enabled: Boolean(id),
  });
}

/**
 * Hook to create a new receptionist.
 */
export function useCreateReceptionist() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (newReceptionist) => createReceptionist(newReceptionist),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: RECEPTIONISTS_QUERY_KEY });
    },
  });
}

/**
 * Hook to update an existing receptionist.
 */
export function useUpdateReceptionist() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, ...data }) => updateReceptionist(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: RECEPTIONISTS_QUERY_KEY });
    },
  });
}

/**
 * Hook to deactivate a receptionist account.
 */
export function useDeactivateReceptionist() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) => deactivateReceptionist(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: RECEPTIONISTS_QUERY_KEY });
    },
  });
}

/**
 * Hook to restore an inactive receptionist account.
 */
export function useRestoreReceptionist() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) => restoreReceptionist(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: RECEPTIONISTS_QUERY_KEY });
    },
  });
}
