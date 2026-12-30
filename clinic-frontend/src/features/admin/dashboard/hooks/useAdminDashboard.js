/**
 * useAdminDashboard Hook — React Query hook for Admin Dashboard data
 * Manages caching, date-range query keys, and smooth transitions between periods.
 */

import { useQuery, keepPreviousData } from '@tanstack/react-query';
import { getAdminDashboard } from '../api/dashboardApi';

export const ADMIN_DASHBOARD_QUERY_KEY = ['admin-dashboard'];

/**
 * Fetches aggregated admin dashboard data for an optional date range.
 *
 * @param {{ from?: string, to?: string }} filters
 */
export function useAdminDashboard({ from, to } = {}) {
  return useQuery({
    queryKey: [...ADMIN_DASHBOARD_QUERY_KEY, { from: from || null, to: to || null }],
    queryFn: () => getAdminDashboard({ from, to }),
    staleTime: 1000 * 60 * 2, // 2 minutes
    placeholderData: keepPreviousData,
  });
}
