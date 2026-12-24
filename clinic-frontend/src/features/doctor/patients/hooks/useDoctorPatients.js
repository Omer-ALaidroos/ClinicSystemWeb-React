/**
 * Doctor Patients React Query Hooks
 * Manages debounced search and infinite-scroll pagination for the doctor's patient list.
 */

import { useState, useEffect } from 'react';
import { useInfiniteQuery } from '@tanstack/react-query';
import { getDoctorPatients } from '../api/doctorPatientsApi';

export const DOCTOR_PATIENTS_QUERY_KEY = ['doctor-patients'];

/**
 * Debounces a rapidly changing value (e.g., search input).
 */
export function useDebouncedValue(value, delay = 350) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}

/**
 * Fetches paginated patients for the specified doctorId using infinite scroll.
 */
export function useDoctorPatients(doctorId, search = '', pageSize = 12) {
  const trimmedSearch = (search || '').trim();

  return useInfiniteQuery({
    queryKey: [...DOCTOR_PATIENTS_QUERY_KEY, doctorId, trimmedSearch, pageSize],
    initialPageParam: 1,
    queryFn: ({ pageParam }) =>
      getDoctorPatients({
        doctorId,
        pageNumber: pageParam,
        pageSize,
        search: trimmedSearch,
      }),
    getNextPageParam: (lastPage) => {
      if (!lastPage) return undefined;
      return lastPage.pageNumber < lastPage.totalPages
        ? lastPage.pageNumber + 1
        : undefined;
    },
    enabled: Boolean(doctorId),
    staleTime: 1000 * 30,
  });
}
