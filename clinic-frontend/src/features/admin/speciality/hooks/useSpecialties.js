/**
 * useSpecialties — React Query hook for specialty data.
 * Wraps getAllSpecialties() with caching, loading, and error states.
 *
 * Returns the full API shape:
 *   { data, isLoading, isError, error, refetch }
 *
 * data shape (on success):
 *   {
 *     totalSpecialties: number,
 *     activeSpecialties: number,
 *     totalDoctors: number,
 *     specialties: Array<{ id, name, description, isActive, totalDoctors }>
 *   }
 */

import { useQuery } from '@tanstack/react-query';
import { getAllSpecialties } from '../api/specialtyApi';

// Stable query key — used for cache lookups and invalidation
export const SPECIALTIES_QUERY_KEY = ['specialties'];

export function useSpecialties() {
  return useQuery({
    queryKey: SPECIALTIES_QUERY_KEY,
    queryFn: getAllSpecialties,
    staleTime: 1000 * 60 * 5, // 5 minutes — specialties rarely change
  });
}
