/**
 * Doctor Appointments API Service
 * Handles HTTP communication with ASP.NET Core endpoints for Doctor Appointment Management.
 */

import axiosClient from '../../../../lib/api/axiosClient';

const ENDPOINTS = {
  GET_APPOINTMENTS_FOR_DOCTOR: (doctorId) =>
    `/api/appointments/get-appointments-for-doctor/${encodeURIComponent(doctorId)}`,
  CONFIRM_APPOINTMENT: (appointmentId) =>
    `/api/appointments/${encodeURIComponent(appointmentId)}/confirm`,
  NO_SHOW_APPOINTMENT: (appointmentId) =>
    `/api/appointments/${encodeURIComponent(appointmentId)}/no-show`,
  CANCEL_APPOINTMENT: (appointmentId) =>
    `/api/appointments/${encodeURIComponent(appointmentId)}/cancel`,
  DOCTOR_ME: '/api/doctors/me',
};

export const AppointmentStatus = Object.freeze({
  SCHEDULED: 0,
  CONFIRMED: 1,
  COMPLETED: 2,
  CANCELLED: 3,
  NO_SHOW: 4,
});

export const Gender = Object.freeze({
  MALE: 0,
  FEMALE: 1,
});

/**
 * Formats Date object to YYYY-MM-DD using local calendar fields.
 */
export function formatDateKey(date) {
  if (!(date instanceof Date)) return String(date || '');
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Converts TimeSpan string or object into 12-hour Arabic time display (e.g. "08:00 ص").
 */
export function formatTimeSpanDisplay(timeSpan) {
  if (!timeSpan) return '08:00 ص';

  let hours = 8;
  let minutes = 0;

  if (typeof timeSpan === 'string') {
    const clean = timeSpan.includes('T') ? timeSpan.split('T')[1] : timeSpan;
    const parts = clean.split(':');
    hours = parseInt(parts[0], 10) || 0;
    minutes = parseInt(parts[1], 10) || 0;
  } else if (typeof timeSpan === 'object') {
    hours = timeSpan.hours ?? timeSpan.Hours ?? 0;
    minutes = timeSpan.minutes ?? timeSpan.Minutes ?? 0;
  }

  const period = hours >= 12 ? 'م' : 'ص';
  const displayHours = hours % 12 === 0 ? 12 : hours % 12;
  const displayHoursStr = String(displayHours).padStart(2, '0');
  const displayMinutesStr = String(minutes).padStart(2, '0');

  return `${displayHoursStr}:${displayMinutesStr} ${period}`;
}

/**
 * Returns Arabic label and status styling metadata for an AppointmentStatus.
 */
export function getStatusMeta(status) {
  switch (Number(status)) {
    case AppointmentStatus.SCHEDULED:
      return {
        label: 'مجدول (قيد الانتظار)',
        color: '#2563eb',
        bgcolor: '#eff6ff',
        borderColor: '#dbeafe',
      };
    case AppointmentStatus.CONFIRMED:
      return {
        label: 'مؤكد',
        color: '#006952',
        bgcolor: '#ddf5ee',
        borderColor: '#99f6e4',
      };
    case AppointmentStatus.COMPLETED:
      return {
        label: 'مكتمل',
        color: '#16a34a',
        bgcolor: '#f0fdf4',
        borderColor: '#bbf7d0',
      };
    case AppointmentStatus.CANCELLED:
      return {
        label: 'ملغي',
        color: '#dc2626',
        bgcolor: '#fef2f2',
        borderColor: '#fecaca',
      };
    case AppointmentStatus.NO_SHOW:
      return {
        label: 'لم يحضر',
        color: '#ea580c',
        bgcolor: '#fff7ed',
        borderColor: '#fed7aa',
      };
    default:
      return {
        label: 'غير محدد',
        color: '#475569',
        bgcolor: '#f1f5f9',
        borderColor: '#e2e8f0',
      };
  }
}

/**
 * Returns Arabic gender label.
 */
export function formatGenderLabel(gender) {
  switch (Number(gender)) {
    case Gender.MALE:
      return 'ذكر';
    case Gender.FEMALE:
      return 'أنثى';
    default:
      return 'غير محدد';
  }
}

function generateFileNumber(id) {
  if (!id) return 'P-0000';
  const clean = String(id).replace(/[^0-9a-fA-F]/g, '');
  if (clean.length >= 4) {
    const hexSegment = clean.slice(0, 4).toUpperCase();
    const num = (parseInt(hexSegment, 16) % 9000) + 1000;
    return `P-${num}`;
  }
  return 'P-1000';
}

/**
 * Normalizes an AppointmentDto from /api/appointments/get-appointments-for-doctor/{doctorId}.
 * Expected item shape: { id, patientName, age, sex, startTime, status }
 */
export function normalizeAppointment(item, fallbackDoctorId = '') {
  if (!item || typeof item !== 'object') return null;

  const id = item.id || item.Id || '';
  const doctorId = item.doctorId || item.DoctorId || fallbackDoctorId || '';
  const patientName = item.patientName || item.PatientName || 'مريض غير محدد';
  const age = typeof item.age === 'number' ? item.age : typeof item.Age === 'number' ? item.Age : 0;
  const rawSex =
    item.sex !== undefined ? item.sex : item.Sex !== undefined ? item.Sex : item.gender ?? item.Gender;
  const sex = Number(rawSex ?? 0);
  const rawStartTime = item.startTime || item.StartTime || '08:00:00';
  const rawStatus =
    item.status !== undefined ? item.status : item.Status !== undefined ? item.Status : 0;
  const status = Number(rawStatus);
  const statusMeta = getStatusMeta(status);

  return {
    id,
    doctorId,
    patientName,
    age,
    sex,
    sexLabel: formatGenderLabel(sex),
    startTime: String(rawStartTime),
    timeFormatted: formatTimeSpanDisplay(rawStartTime),
    status,
    statusLabel: statusMeta.label,
    statusMeta,
    isScheduled: status === AppointmentStatus.SCHEDULED || status === AppointmentStatus.CONFIRMED,
    isConfirmed: status === AppointmentStatus.CONFIRMED,
    isPendingScheduled: status === AppointmentStatus.SCHEDULED,
    isCompleted: status === AppointmentStatus.COMPLETED,
    isCancelled: status === AppointmentStatus.CANCELLED,
    isNoShow: status === AppointmentStatus.NO_SHOW,
    fileNumber: item.fileNumber || item.FileNumber || generateFileNumber(id),
  };
}

function normalizeArrayResponse(body) {
  if (!body) return [];
  if (Array.isArray(body)) return body;
  if (typeof body === 'object') {
    const candidates = [
      body.data,
      body.Data,
      body.result,
      body.Result,
      body.value,
      body.Value,
      body.items,
      body.Items,
      body.appointments,
      body.Appointments,
      body.payload,
      body.Payload,
      body.$values,
    ];
    for (const candidate of candidates) {
      if (Array.isArray(candidate)) return candidate;
      if (candidate && typeof candidate === 'object' && Array.isArray(candidate.$values)) {
        return candidate.$values;
      }
    }
  }
  return [];
}

function normalizeObjectResponse(body) {
  if (!body || typeof body !== 'object') return null;
  const nested = body.data ?? body.Data ?? body.result ?? body.Result ?? body.value ?? body.Value;
  if (nested && typeof nested === 'object' && !Array.isArray(nested)) {
    return nested;
  }
  return body;
}

/**
 * Fetches the current logged-in doctor profile from /api/doctors/me.
 * Expected response: { data: { id, userId, fullName, email, phoneNumber, specialtyId, specialtyName, licenseNumber, bio, isActive }, success, message, errors }
 */
export async function getDoctorMe() {
  const response = await axiosClient.get(ENDPOINTS.DOCTOR_ME);
  const body = response.data;
  if (body && body.success === false) {
    throw new Error(body.message || 'تعذر جلب بيانات الطبيب.');
  }
  return body?.data ?? normalizeObjectResponse(body);
}

/**
 * Fetches appointments for a specific doctor on a given date, sorted ascending by startTime.
 * Expected response: Array<{ id, patientName, age, sex, startTime, status }>
 */
export async function getAppointmentsForDoctor(doctorId, date) {
  if (!doctorId) {
    throw new Error('لم يتم التعرف على معرّف الطبيب المسجل.');
  }

  const params = { doctorId };
  if (date) {
    params.date = formatDateKey(date);
  }

  const response = await axiosClient.get(ENDPOINTS.GET_APPOINTMENTS_FOR_DOCTOR(doctorId), {
    params,
  });
  const rawList = Array.isArray(response.data)
    ? response.data
    : normalizeArrayResponse(response.data);

  return rawList
    .map((item) => normalizeAppointment(item, doctorId))
    .filter(Boolean)
    .sort((a, b) => (a.startTime || '').localeCompare(b.startTime || ''));
}

/**
 * Confirms an appointment.
 */
export async function confirmAppointment(appointmentId) {
  if (!appointmentId) throw new Error('معرف الموعد مطلوب.');
  const response = await axiosClient.post(ENDPOINTS.CONFIRM_APPOINTMENT(appointmentId));
  return response.data;
}

/**
 * Marks an appointment as No-Show.
 */
export async function noShowAppointment(appointmentId) {
  if (!appointmentId) throw new Error('معرف الموعد مطلوب.');
  const response = await axiosClient.post(ENDPOINTS.NO_SHOW_APPOINTMENT(appointmentId));
  return response.data;
}

/**
 * Cancels an appointment.
 */
export async function cancelAppointment(appointmentId) {
  if (!appointmentId) throw new Error('معرف الموعد مطلوب.');
  const response = await axiosClient.post(ENDPOINTS.CANCEL_APPOINTMENT(appointmentId));
  return response.data;
}
