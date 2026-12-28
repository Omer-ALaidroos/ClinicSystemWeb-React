/**
 * Receptionist Patients Hooks
 * React Query hooks for searching and quick-registering patients from reception.
 */

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { searchPatients, registerPatient } from '../api/receptionPatientsApi';

export const RECEPTION_PATIENTS_SEARCH_KEY = ['reception-patients-search'];

/**
 * Search patients by phone number, name, email, or address.
 * @param {string} query
 * @param {boolean|undefined} isActive
 */
export function useSearchPatients(query, isActive) {
  const trimmed = typeof query === 'string' ? query.trim() : '';

  return useQuery({
    queryKey: [...RECEPTION_PATIENTS_SEARCH_KEY, trimmed, isActive ?? 'all'],
    queryFn: () => searchPatients({ query: trimmed, isActive }),
    enabled: trimmed.length >= 2,
    staleTime: 1000 * 30,
  });
}

/**
 * Mutation: Quick-register a new patient from reception (no password).
 */
export function useRegisterPatient() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (patientData) => registerPatient(patientData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: RECEPTION_PATIENTS_SEARCH_KEY });
    },
  });
}
