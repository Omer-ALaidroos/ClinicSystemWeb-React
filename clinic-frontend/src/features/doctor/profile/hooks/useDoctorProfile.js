/**
 * Doctor Profile React Query Hook
 * Fetches and caches the logged-in doctor's profile using the shared ['doctor-me'] key.
 */

import { useQuery, useMutation } from '@tanstack/react-query';
import { getDoctorProfile, changePassword } from '../api/doctorProfileApi';

export const DOCTOR_PROFILE_QUERY_KEY = ['doctor-me'];

/**
 * Fetches the current doctor's read-only profile (/api/doctors/me).
 */
export function useDoctorProfile() {
  return useQuery({
    queryKey: DOCTOR_PROFILE_QUERY_KEY,
    queryFn: getDoctorProfile,
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });
}

/**
 * Mutation hook for changing the doctor's password.
 */
export function useChangePassword() {
  return useMutation({
    mutationFn: ({ userId, currentPassword, newPassword }) =>
      changePassword({ userId, currentPassword, newPassword }),
  });
}
