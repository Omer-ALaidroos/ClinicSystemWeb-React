/**
 * Receptionist Appointments Hooks
 * React Query hooks for fetching appointments, handling mutations, and cache management.
 */

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  getReceptionAppointments,
  getAppointmentDetails,
  confirmAppointment,
  cancelAppointment,
  markAppointmentAsNoShow,
  getActiveSpecialties,
  getDoctors,
  createInvoice,
  getInvoiceByAppointment,
} from '../api/receptionAppointmentsApi';

export const RECEPTION_APPOINTMENTS_QUERY_KEY = ['reception-appointments'];
export const SPECIALTIES_QUERY_KEY = ['active-specialties'];
export const DOCTORS_QUERY_KEY = ['doctors-list'];
export const INVOICE_QUERY_KEY = ['appointment-invoice'];

/**
 * Fetch Reception appointments with date, doctor, specialty, payment status and search filters
 */
export function useReceptionAppointments(filters = {}) {
  const { date, speciality, doctor, isPaid, patientName } = filters;

  return useQuery({
    queryKey: [
      ...RECEPTION_APPOINTMENTS_QUERY_KEY,
      {
        date: date instanceof Date ? date.toISOString().split('T')[0] : date,
        speciality: speciality ?? 'all',
        doctor: doctor ?? 'all',
        isPaid: typeof isPaid === 'boolean' ? isPaid : null,
        patientName: patientName ?? '',
      },
    ],
    queryFn: () => getReceptionAppointments(filters),
    staleTime: 1000 * 30, // 30 seconds
    refetchOnWindowFocus: true,
  });
}

/**
 * Fetch details of a single appointment
 */
export function useAppointmentDetails(appointmentId) {
  return useQuery({
    queryKey: ['appointment-details', appointmentId],
    queryFn: () => getAppointmentDetails(appointmentId),
    enabled: Boolean(appointmentId),
  });
}

/**
 * Fetch active specialties
 */
export function useActiveSpecialties() {
  return useQuery({
    queryKey: SPECIALTIES_QUERY_KEY,
    queryFn: getActiveSpecialties,
    staleTime: 1000 * 60 * 10, // 10 minutes
  });
}

/**
 * Fetch doctors, optionally filtered by specialty
 */
export function useDoctorsList(specialtyId) {
  return useQuery({
    queryKey: [...DOCTORS_QUERY_KEY, specialtyId ?? 'all'],
    queryFn: () => getDoctors({ specialtyId }),
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}

/**
 * Fetch invoice linked to an appointment
 */
export function useAppointmentInvoice(appointmentId) {
  return useQuery({
    queryKey: [...INVOICE_QUERY_KEY, appointmentId],
    queryFn: () => getInvoiceByAppointment(appointmentId),
    enabled: Boolean(appointmentId),
  });
}

/**
 * Mutation: Confirm appointment / Check-in
 */
export function useConfirmAppointment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (appointmentId) => confirmAppointment(appointmentId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: RECEPTION_APPOINTMENTS_QUERY_KEY });
    },
  });
}

/**
 * Mutation: Cancel appointment
 */
export function useCancelAppointment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ appointmentId, note }) => cancelAppointment(appointmentId, note),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: RECEPTION_APPOINTMENTS_QUERY_KEY });
    },
  });
}

/**
 * Mutation: Mark appointment as No-Show
 */
export function useMarkNoShow() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (appointmentId) => markAppointmentAsNoShow(appointmentId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: RECEPTION_APPOINTMENTS_QUERY_KEY });
    },
  });
}

/**
 * Mutation: Collect payment & create invoice
 */
export function useCollectPayment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (invoiceData) => createInvoice(invoiceData),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: RECEPTION_APPOINTMENTS_QUERY_KEY });
      if (variables?.appointmentId) {
        queryClient.invalidateQueries({ queryKey: [...INVOICE_QUERY_KEY, variables.appointmentId] });
      }
    },
  });
}
