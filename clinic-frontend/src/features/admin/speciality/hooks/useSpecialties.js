/**
 * useSpecialties, useCreateSpecialty & useUpdateSpecialty — React Query hooks for specialty data.
 * Manages queries, mutations, cache invalidation, and async states.
 */

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getAllSpecialties, createSpecialty, updateSpecialty } from '../api/specialtyApi';

// Stable query key — used for cache lookups and invalidation
export const SPECIALTIES_QUERY_KEY = ['specialties'];

/**
 * Hook to fetch all specialties and overview stats.
 */
export function useSpecialties() {
  return useQuery({
    queryKey: SPECIALTIES_QUERY_KEY,
    queryFn: getAllSpecialties,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}

/**
 * Hook to create a new medical specialty.
 * Automatically invalidates the specialties query cache on success
 * so list and summary strip update in real time.
 */
export function useCreateSpecialty() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (newSpecialty) => createSpecialty(newSpecialty),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: SPECIALTIES_QUERY_KEY });
    },
  });
}

/**
 * Hook to update an existing medical specialty.
 * Invalidates cache on success to update both cards and summary statistics.
 */
export function useUpdateSpecialty() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, ...data }) => updateSpecialty(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: SPECIALTIES_QUERY_KEY });
    },
  });
}
