/**
 * Receptionist Appointments API Service
 * Handles HTTP requests for reception appointments, payments, check-in, and master data.
 * Backed by ASP.NET Core ClinicSystemApi.
 */

import axiosClient from '../../../../lib/api/axiosClient';

export const AppointmentStatus = Object.freeze({
  SCHEDULED: 0,
  CONFIRMED: 1,
  COMPLETED: 2,
  CANCELLED: 3,
  NO_SHOW: 4,
});

export const PaymentStatus = Object.freeze({
  UNPAID: 0,
  PAID: 1,
  FAILED: 2,
});

export const PaymentMethod = Object.freeze({
  CASH: 0,
});

const ENDPOINTS = {
  GET_APPOINTMENTS: '/api/appointments/GetAppointment',
  GET_APPOINTMENT_DETAILS: (id) => `/api/appointments/GetAppointmentDetails/${encodeURIComponent(id)}`,
  GET_APPOINTMENT_BY_ID: (id) => `/api/appointments/GetAppointmentById/${encodeURIComponent(id)}`,
  CANCEL_APPOINTMENT: (id) => `/api/appointments/${encodeURIComponent(id)}/cancel`,
  BOOK_RECEPTION_APPOINTMENT: '/api/reception/appointments',

  // Specialties
  SPECIALTIES_ACTIVE: '/api/Specialties/active',

  // Doctors
  DOCTORS: '/api/doctors',
  DOCTORS_BY_SPECIALTY: (specialtyId) => `/api/doctors/speciality/${encodeURIComponent(specialtyId)}`,
  DOCTOR_AVAILABLE_SLOTS: (doctorId) => `/api/doctors/${encodeURIComponent(doctorId)}/available-slots`,

  // Invoices & Payment
  CREATE_INVOICE: '/api/invoices/create',
  GET_INVOICE_BY_APPOINTMENT: (appointmentId) => `/api/invoices/appointments/${encodeURIComponent(appointmentId)}`,
  GET_INVOICE_BY_ID: (invoiceId) => `/api/invoices/GetById/${encodeURIComponent(invoiceId)}`,
};

/**
 * Normalizes time string or TimeSpan into Arabic formatted time (e.g. 09:30 ص)
 */
export function formatTimeSpan(timeSpan) {
  if (!timeSpan) return '08:00 ص';
  try {
    let str = String(timeSpan).trim();
    if (str.includes('T')) {
      str = str.split('T')[1];
    }
    const parts = str.split(':');
    let hours = parseInt(parts[0], 10);
    const minutes = parts[1] || '00';
    if (isNaN(hours)) return '08:00 ص';
    const period = hours >= 12 ? 'م' : 'ص';
    if (hours > 12) hours -= 12;
    if (hours === 0) hours = 12;
    const formattedHours = String(hours).padStart(2, '0');
    return `${formattedHours}:${minutes.slice(0, 2)} ${period}`;
  } catch {
    return '08:00 ص';
  }
}

/**
 * Generates a stable fallback file number
 */
function generateFileNo(seed) {
  if (!seed) return 'P-1000';
  let hash = 0;
  const str = String(seed);
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  const num = (Math.abs(hash) % 9000) + 1000;
  return `P-${num}`;
}

/**
 * Normalizes backend GetAppointmentDto to standard UI object
 */
export function normalizeAppointment(item, index = 0) {
  if (!item || typeof item !== 'object') return null;

  const rawId = item.id || item.Id || item.appointmentId || item.AppointmentId || '';
  const hasRealId = Boolean(
    rawId && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(rawId)
  );
  const id = rawId || `apt-${index}-${Date.now().toString(36)}`;

  const patientId = item.patientId || item.PatientId || null;
  const patientName = item.patientName || item.PatientName || 'مريض غير محدد';
  const doctorName = item.doctorName || item.DoctorName || 'د. طبيب العيادة';
  const specialtyName = item.specialtyName || item.SpecialtyName || 'العيادات العامة';

  const rawStartTime = item.startTime || item.StartTime || '08:00:00';
  const rawEndTime = item.endTime || item.EndTime || '08:30:00';
  const timeStart = formatTimeSpan(rawStartTime);
  const timeEnd = formatTimeSpan(rawEndTime);

  const rawApptStatus = item.appointmentStatus !== undefined
    ? item.appointmentStatus
    : (item.AppointmentStatus !== undefined ? item.AppointmentStatus : 0);
  const appointmentStatus = Number(rawApptStatus);

  const rawPayStatus = item.paymentStatus !== undefined
    ? item.paymentStatus
    : (item.PaymentStatus !== undefined ? item.PaymentStatus : 0);
  const paymentStatus = Number(rawPayStatus);

  const amount = Number(item.consultationFee ?? item.ConsultationFee ?? 200);
  const fileNo = item.fileNo || item.FileNo || generateFileNo(rawId || patientName);

  const isPaid = paymentStatus === PaymentStatus.PAID || paymentStatus === 1;
  const isCompleted = appointmentStatus === AppointmentStatus.COMPLETED || appointmentStatus === 2;
  const isScheduled = appointmentStatus === AppointmentStatus.SCHEDULED || appointmentStatus === 0;
  const isConfirmed = appointmentStatus === AppointmentStatus.CONFIRMED || appointmentStatus === 1;
  const isCancelled = appointmentStatus === AppointmentStatus.CANCELLED || appointmentStatus === 3;
  const isNoShow = appointmentStatus === AppointmentStatus.NO_SHOW || appointmentStatus === 4;

  let statusText = 'مجدول (Scheduled)';
  if (isCompleted) statusText = 'مكتمل (Completed)';
  else if (isConfirmed) statusText = 'مؤكد / بالعيادة';
  else if (isCancelled) statusText = 'ملغي (Cancelled)';
  else if (isNoShow) statusText = 'لم يحضر (No Show)';

  return {
    id,
    rawId,
    hasRealId,
    patientId,
    patientName,
    doctorName,
    specialtyName,
    rawStartTime,
    rawEndTime,
    timeStart,
    timeEnd,
    appointmentStatus,
    paymentStatus,
    amount,
    fileNo,
    phone: item.phone || item.Phone || '050-000-0000',
    visitType: item.visitType || item.VisitType || 'كشف واستشارة عيادة',
    isPaid,
    isCompleted,
    isScheduled,
    isConfirmed,
    isCancelled,
    isNoShow,
    statusText,
    paymentMethod: item.paymentMethod || null,
    paidAt: item.paidAt || null,
    receiptNo: item.receiptNo || (isPaid ? `REC-${fileNo}` : null),
  };
}

/**
 * Normalizes backend array responses
 */
function normalizeList(response) {
  const data = response?.data?.data ?? response?.data ?? [];
  if (Array.isArray(data)) return data;
  if (data && typeof data === 'object' && Array.isArray(data.$values)) return data.$values;
  return [];
}

/**
 * Fetch Reception appointments with query parameters
 */
export async function getReceptionAppointments(filters = {}) {
  const params = {};

  if (filters.date) {
    if (filters.date instanceof Date) {
      const year = filters.date.getFullYear();
      const month = String(filters.date.getMonth() + 1).padStart(2, '0');
      const day = String(filters.date.getDate()).padStart(2, '0');
      params.date = `${year}-${month}-${day}`;
    } else {
      params.date = filters.date;
    }
  }

  if (filters.speciality && filters.speciality !== 'all') {
    params.speciality = filters.speciality;
  }

  if (filters.doctor && filters.doctor !== 'all') {
    params.doctor = filters.doctor;
  }

  if (typeof filters.isPaid === 'boolean') {
    params.isPaid = filters.isPaid;
  }

  if (filters.patientName && filters.patientName.trim()) {
    params.patientName = filters.patientName.trim();
  }

  const response = await axiosClient.get(ENDPOINTS.GET_APPOINTMENTS, { params });
  const list = normalizeList(response);
  return list.map((item, idx) => normalizeAppointment(item, idx)).filter(Boolean);
}

/**
 * Fetch appointment full details
 */
export async function getAppointmentDetails(appointmentId) {
  if (!appointmentId) throw new Error('معرف الموعد مطلوب.');
  try {
    const response = await axiosClient.get(ENDPOINTS.GET_APPOINTMENT_DETAILS(appointmentId));
    return response.data?.data ?? response.data;
  } catch (err) {
    // Fallback to GetAppointmentById
    const fallbackResponse = await axiosClient.get(ENDPOINTS.GET_APPOINTMENT_BY_ID(appointmentId));
    return fallbackResponse.data?.data ?? fallbackResponse.data;
  }
}



/**
 * Cancel appointment
 */
export async function cancelAppointment(appointmentId, note = '') {
  if (!appointmentId) throw new Error('معرف الموعد مطلوب.');
  const response = await axiosClient.post(
    ENDPOINTS.CANCEL_APPOINTMENT(appointmentId),
    null,
    { params: { note: note || undefined } }
  );
  return response.data;
}

/**
 * Fetch active specialties
 */
export async function getActiveSpecialties() {
  const response = await axiosClient.get(ENDPOINTS.SPECIALTIES_ACTIVE);
  const list = normalizeList(response);
  return list.map((item) => ({
    id: item.id || item.Id || '',
    name: item.name || item.Name || '',
    description: item.description || item.Description || '',
  }));
}

/**
 * Fetch doctors with optional specialty filter
 */
export async function getDoctors({ specialtyId, isActive = true } = {}) {
  let url = ENDPOINTS.DOCTORS;
  if (specialtyId && specialtyId !== 'all') {
    url = ENDPOINTS.DOCTORS_BY_SPECIALTY(specialtyId);
  }
  const response = await axiosClient.get(url, {
    params: specialtyId && specialtyId !== 'all' ? {} : { isActive },
  });
  const list = normalizeList(response);
  return list.map((item) => ({
    id: item.id || item.Id || '',
    name: item.fullName || item.FullName || item.name || item.Name || 'د. طبيب',
    title: item.title || item.Title || 'طبيب معالج',
    specialtyId: item.specialtyId || item.SpecialtyId || '',
    specialtyName: item.specialtyName || item.SpecialtyName || '',
  }));
}

/**
 * Create invoice / collect payment
 */
export async function createInvoice(invoiceData) {
  const payload = {
    appointmentId: invoiceData.appointmentId || null,
    patientId: invoiceData.patientId || null,
    amount: Number(invoiceData.amount) || 0,
    paymentMethod: PaymentMethod.CASH,
    transactionReference: null,
  };
  const response = await axiosClient.post(ENDPOINTS.CREATE_INVOICE, payload);
  return response.data;
}

/**
 * Get invoice by appointment
 */
export async function getInvoiceByAppointment(appointmentId) {
  if (!appointmentId) return null;
  try {
    const response = await axiosClient.get(ENDPOINTS.GET_INVOICE_BY_APPOINTMENT(appointmentId));
    return response.data?.data ?? response.data;
  } catch {
    return null;
  }
}

/**
 * Formats Date object or ISO string to YYYY-MM-DD using local calendar fields.
 */
export function formatDateIso(date) {
  if (!date) return '';
  if (typeof date === 'string') return date.slice(0, 10);
  if (date instanceof Date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }
  return '';
}

/**
 * Fetches available time slots for a doctor on a given date.
 * Endpoint: GET /api/doctors/{doctorId}/available-slots?date=YYYY-MM-DD
 * Note: Returns an array directly (not wrapped in ServiceResponse).
 *
 * @param {string} doctorId
 * @param {Date|string} date
 * @returns {Promise<Array<{ date: string, startTime: string, endTime: string, timeStartLabel: string, timeEndLabel: string }>>}
 */
export async function getDoctorAvailableSlots(doctorId, date) {
  if (!doctorId) throw new Error('يرجى اختيار الطبيب.');
  const dateStr = formatDateIso(date);
  if (!dateStr) throw new Error('يرجى تحديد تاريخ الموعد.');

  const response = await axiosClient.get(ENDPOINTS.DOCTOR_AVAILABLE_SLOTS(doctorId), {
    params: { date: dateStr },
  });

  const rawList = Array.isArray(response.data)
    ? response.data
    : normalizeList(response);

  return rawList.map((slot) => {
    const startTime = slot.startTime || slot.StartTime || '';
    const endTime = slot.endTime || slot.EndTime || '';
    return {
      date: slot.date || slot.Date || dateStr,
      startTime,
      endTime,
      timeStartLabel: formatTimeSpan(startTime),
      timeEndLabel: formatTimeSpan(endTime),
    };
  });
}

/**
 * Books a Scheduled appointment from reception on behalf of a patient.
 * Endpoint: POST /api/reception/appointments
 *
 * @param {{ patientId: string, doctorId: string, date: Date|string, startTime: string }} data
 * @returns {Promise<object>}
 */
export async function bookReceptionAppointment({ patientId, doctorId, date, startTime }) {
  if (!patientId) throw new Error('يرجى اختيار المريض.');
  if (!doctorId) throw new Error('يرجى اختيار الطبيب.');
  const dateStr = formatDateIso(date);
  if (!dateStr) throw new Error('يرجى تحديد تاريخ الموعد.');
  if (!startTime) throw new Error('يرجى اختيار وقت الموعد المتاح.');

  const payload = {
    patientId,
    doctorId,
    date: dateStr,
    startTime,
  };

  const response = await axiosClient.post(ENDPOINTS.BOOK_RECEPTION_APPOINTMENT, payload);
  const body = response.data;
  if (body && body.success === false) {
    throw new Error(body.message || 'تعذر حجز الموعد.');
  }
  return body;
}
