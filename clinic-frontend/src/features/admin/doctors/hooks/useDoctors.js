/**
 * useDoctors & Mutation Hooks — React Query hooks for Doctor Management
 * Manages queries, cache invalidation, and async mutations.
 */

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  getAllDoctors,
  getDoctorById,
  createDoctor,
  updateDoctor,
  deactivateDoctor,
  restoreDoctor,
  getDoctorSchedules,
  createDoctorSchedule,
  updateDoctorSchedule,
  deleteDoctorSchedule,
} from '../api/doctorApi';
import { SPECIALTIES_QUERY_KEY } from '../../speciality/hooks/useSpecialties';

export const DOCTORS_QUERY_KEY = ['doctors'];
export const DOCTOR_SCHEDULES_QUERY_KEY = ['doctor-schedules'];

/**
 * Hook to fetch all doctors with optional filters.
 *
 * @param {{ search?: string, isActive?: boolean }} filters
 */
export function useDoctors(filters = {}) {
  const { search, isActive } = filters;

  return useQuery({
    queryKey: [...DOCTORS_QUERY_KEY, { search: search ?? '', isActive: isActive ?? null }],
    queryFn: () => getAllDoctors({ search, isActive }),
    staleTime: 1000 * 60 * 3, // 3 minutes
  });
}

/**
 * Hook to fetch a single doctor by GUID.
 *
 * @param {string} id
 */
export function useDoctorDetails(id) {
  return useQuery({
    queryKey: [...DOCTORS_QUERY_KEY, id],
    queryFn: () => getDoctorById(id),
    enabled: Boolean(id),
  });
}

/**
 * Hook to create a new doctor.
 * Invalidates both doctors cache and specialties cache (to update doctor counts).
 */
export function useCreateDoctor() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (newDoctor) => createDoctor(newDoctor),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: DOCTORS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: SPECIALTIES_QUERY_KEY });
    },
  });
}

/**
 * Hook to update an existing doctor.
 */
export function useUpdateDoctor() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, ...data }) => updateDoctor(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: DOCTORS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: SPECIALTIES_QUERY_KEY });
    },
  });
}

/**
 * Hook to deactivate a doctor account.
 */
export function useDeactivateDoctor() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) => deactivateDoctor(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: DOCTORS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: SPECIALTIES_QUERY_KEY });
    },
  });
}

/**
 * Hook to restore an inactive doctor account.
 */
export function useRestoreDoctor() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) => restoreDoctor(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: DOCTORS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: SPECIALTIES_QUERY_KEY });
    },
  });
}

/**
 * Hook to fetch doctor's schedules.
 *
 * @param {string} doctorId
 */
export function useDoctorSchedules(doctorId) {
  return useQuery({
    queryKey: [...DOCTOR_SCHEDULES_QUERY_KEY, doctorId],
    queryFn: () => getDoctorSchedules(doctorId),
    enabled: Boolean(doctorId),
  });
}

/**
 * Hook to create a new schedule for a doctor.
 */
export function useCreateDoctorSchedule() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ doctorId, scheduleData }) => createDoctorSchedule(doctorId, scheduleData),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: [...DOCTOR_SCHEDULES_QUERY_KEY, variables.doctorId],
      });
    },
  });
}

/**
 * Hook to update a doctor schedule.
 */
export function useUpdateDoctorSchedule() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ scheduleId, scheduleData }) => updateDoctorSchedule(scheduleId, scheduleData),
    onSuccess: (_, variables) => {
      if (variables.doctorId) {
        queryClient.invalidateQueries({
          queryKey: [...DOCTOR_SCHEDULES_QUERY_KEY, variables.doctorId],
        });
      } else {
        queryClient.invalidateQueries({ queryKey: DOCTOR_SCHEDULES_QUERY_KEY });
      }
    },
  });
}

/**
 * Hook to delete a doctor schedule.
 */
export function useDeleteDoctorSchedule() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ scheduleId }) => deleteDoctorSchedule(scheduleId),
    onSuccess: (_, variables) => {
      if (variables.doctorId) {
        queryClient.invalidateQueries({
          queryKey: [...DOCTOR_SCHEDULES_QUERY_KEY, variables.doctorId],
        });
      } else {
        queryClient.invalidateQueries({ queryKey: DOCTOR_SCHEDULES_QUERY_KEY });
      }
    },
  });
}
