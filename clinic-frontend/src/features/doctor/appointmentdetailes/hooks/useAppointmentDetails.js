/**
 * Appointment Details React Query Hooks
 * Manages fetching clinical visit details, paginated medical history, and completing an appointment.
 */

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  getAppointmentDetails,
  getMedicalHistory,
  completeAppointment,
} from '../api/appointmentDetailsApi';
import { DOCTOR_APPOINTMENTS_QUERY_KEY } from '../../appointments/hooks/useDoctorAppointments';

export const APPOINTMENT_DETAILS_QUERY_KEY = ['doctor-appointment-details'];
export const MEDICAL_HISTORY_QUERY_KEY = ['doctor-medical-history'];

/**
 * Fetches full clinical details for a single appointment.
 */
export function useAppointmentDetails(appointmentId) {
  return useQuery({
    queryKey: [...APPOINTMENT_DETAILS_QUERY_KEY, appointmentId],
    queryFn: () => getAppointmentDetails(appointmentId),
    enabled: Boolean(appointmentId),
    staleTime: 1000 * 30,
    retry: 1,
  });
}

/**
 * Fetches paginated medical history for a patient and doctor.
 */
export function useMedicalHistory({ patientId, doctorId, pageNumber = 1, pageSize = 3 }) {
  return useQuery({
    queryKey: [...MEDICAL_HISTORY_QUERY_KEY, patientId, doctorId, pageNumber, pageSize],
    queryFn: () => getMedicalHistory({ patientId, doctorId, pageNumber, pageSize }),
    enabled: Boolean(patientId && doctorId),
    staleTime: 1000 * 30,
    retry: 1,
  });
}

/**
 * Completes an appointment with medical record & optional prescription.
 */
export function useCompleteAppointment() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ appointmentId, payload }) => completeAppointment(appointmentId, payload),
    onSuccess: (_, { appointmentId }) => {
      queryClient.invalidateQueries({ queryKey: DOCTOR_APPOINTMENTS_QUERY_KEY });
      queryClient.invalidateQueries({
        queryKey: [...APPOINTMENT_DETAILS_QUERY_KEY, appointmentId],
      });
      queryClient.invalidateQueries({ queryKey: MEDICAL_HISTORY_QUERY_KEY });
    },
  });
}
