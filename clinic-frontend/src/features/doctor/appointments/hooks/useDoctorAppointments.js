/**
 * Doctor Appointments React Query Hooks
 * Manages fetching doctor profile, daily appointments, and appointment status mutations.
 */

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  getDoctorMe,
  getAppointmentsForDoctor,
  confirmAppointment,
  noShowAppointment,
  cancelAppointment,
  formatDateKey,
} from '../api/doctorAppointmentsApi';

export const DOCTOR_ME_QUERY_KEY = ['doctor-me'];
export const DOCTOR_APPOINTMENTS_QUERY_KEY = ['doctor-appointments'];

/**
 * Fetches the logged-in doctor's profile (/api/doctors/me).
 */
export function useDoctorProfile() {
  return useQuery({
    queryKey: DOCTOR_ME_QUERY_KEY,
    queryFn: getDoctorMe,
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });
}

/**
 * Fetches appointments for the given doctorId and date.
 */
export function useDoctorAppointments(doctorId, date) {
  const dateKey = formatDateKey(date);

  return useQuery({
    queryKey: [...DOCTOR_APPOINTMENTS_QUERY_KEY, doctorId, dateKey],
    queryFn: () => getAppointmentsForDoctor(doctorId, date),
    enabled: Boolean(doctorId),
    staleTime: 1000 * 30,
    refetchOnWindowFocus: true,
  });
}

/**
 * Confirms an appointment and refreshes the doctor's appointment list.
 */
export function useConfirmAppointment() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (appointmentId) => confirmAppointment(appointmentId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: DOCTOR_APPOINTMENTS_QUERY_KEY });
    },
  });
}

/**
 * Marks an appointment as no-show and refreshes the doctor's appointment list.
 */
export function useNoShowAppointment() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (appointmentId) => noShowAppointment(appointmentId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: DOCTOR_APPOINTMENTS_QUERY_KEY });
    },
  });
}

/**
 * Cancels an appointment and refreshes the doctor's appointment list.
 */
export function useCancelAppointment() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (appointmentId) => cancelAppointment(appointmentId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: DOCTOR_APPOINTMENTS_QUERY_KEY });
    },
  });
}
