/**
 * Receptionist Appointments Hooks
 * React Query hooks for fetching appointments, handling mutations, and cache management.
 */

import { useQuery, useQueries, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  getReceptionAppointments,
  getAppointmentDetails,
  cancelAppointment,
  getActiveSpecialties,
  getDoctors,
  createInvoice,
  getInvoiceByAppointment,
  getDoctorAvailableSlots,
  bookReceptionAppointment,
  formatDateIso,
} from '../api/receptionAppointmentsApi';

export const RECEPTION_APPOINTMENTS_QUERY_KEY = ['reception-appointments'];
export const SPECIALTIES_QUERY_KEY = ['active-specialties'];
export const DOCTORS_QUERY_KEY = ['doctors-list'];
export const INVOICE_QUERY_KEY = ['appointment-invoice'];
export const AVAILABLE_SLOTS_QUERY_KEY = ['doctor-available-slots'];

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

/**
 * Fetch available time slots for a doctor on a given date
 */
export function useDoctorAvailableSlots(doctorId, date) {
  const dateStr = formatDateIso(date);

  return useQuery({
    queryKey: [...AVAILABLE_SLOTS_QUERY_KEY, doctorId || '', dateStr],
    queryFn: () => getDoctorAvailableSlots(doctorId, dateStr),
    enabled: Boolean(doctorId && dateStr),
    staleTime: 1000 * 15,
  });
}

/**
 * Fetch available time slots for a doctor across the next 7 days (starting today).
 * Uses useQueries so all 7 days are fetched in parallel and cached per date.
 */
export function useDoctorNext7DaysSlots(doctorId) {
  const days = [];
  const base = new Date();
  for (let i = 0; i < 7; i += 1) {
    const d = new Date(base.getFullYear(), base.getMonth(), base.getDate() + i);
    const dateStr = formatDateIso(d);
    const dayName = d.toLocaleDateString('ar-SA', { weekday: 'long' });
    const dateLabel = d.toLocaleDateString('ar-SA', { day: 'numeric', month: 'short' });
    days.push({
      dateStr,
      dayName,
      dateLabel,
      isToday: i === 0,
    });
  }

  const results = useQueries({
    queries: days.map((day) => ({
      queryKey: [...AVAILABLE_SLOTS_QUERY_KEY, doctorId || '', day.dateStr],
      queryFn: () => getDoctorAvailableSlots(doctorId, day.dateStr),
      enabled: Boolean(doctorId),
      staleTime: 1000 * 15,
    })),
  });

  const dayItems = days.map((day, index) => {
    const res = results[index];
    const slots = Array.isArray(res?.data) ? res.data : [];
    return {
      ...day,
      slots,
      isLoading: Boolean(res?.isLoading),
      isError: Boolean(res?.isError),
      error: res?.error || null,
      refetch: res?.refetch,
    };
  });

  const isAnyLoading = Boolean(doctorId) && dayItems.some((d) => d.isLoading);

  return {
    days: dayItems,
    isLoading: isAnyLoading,
  };
}

/**
 * Mutation: Book appointment from reception
 */
export function useBookReceptionAppointment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (bookingData) => bookReceptionAppointment(bookingData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: RECEPTION_APPOINTMENTS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: AVAILABLE_SLOTS_QUERY_KEY });
    },
  });
}
