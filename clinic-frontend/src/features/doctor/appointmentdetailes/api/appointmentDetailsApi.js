/**
 * Appointment Details API Service
 * Handles HTTP communication for clinical visit details and consultation completion.
 */

import axiosClient from '../../../../lib/api/axiosClient';
import {
  AppointmentStatus,
  formatTimeSpanDisplay,
  getStatusMeta,
} from '../../appointments/api/doctorAppointmentsApi';

const ENDPOINTS = {
  GET_APPOINTMENT_DETAILS: (appointmentId) =>
    `/api/appointments/GetAppointmentDetails/${encodeURIComponent(appointmentId)}`,
  GET_MEDICAL_HISTORY: '/api/appointments/GetMedicalHistory',
  COMPLETE_APPOINTMENT: (appointmentId) =>
    `/api/appointments/${encodeURIComponent(appointmentId)}/complete`,
};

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

function normalizeObjectResponse(body) {
  if (!body || typeof body !== 'object') return null;
  const nested = body.data ?? body.Data ?? body.result ?? body.Result ?? body.value ?? body.Value;
  if (nested && typeof nested === 'object' && !Array.isArray(nested)) {
    return nested;
  }
  return body;
}

/**
 * Normalizes appointment clinical details payload from /api/appointments/GetAppointmentDetails/{id}.
 */
export function normalizeAppointmentDetails(raw, fallbackAppointmentId = '') {
  if (!raw || typeof raw !== 'object') return null;

  const apt = raw.appointment || raw.Appointment || {};
  const pat = raw.patient || raw.Patient || {};

  const id = apt.id || apt.Id || fallbackAppointmentId || '';
  const rawStatus = apt.status ?? apt.Status ?? AppointmentStatus.SCHEDULED;
  const status =
    typeof rawStatus === 'string'
      ? ({
          scheduled: 0,
          confirmed: 1,
          in_progress: 1,
          'in-progress': 1,
          completed: 2,
          cancelled: 3,
          no_show: 4,
          noshow: 4,
        }[rawStatus.toLowerCase()] ?? Number(rawStatus))
      : Number(rawStatus);
  const statusMeta = getStatusMeta(status);

  const rawStartTime = apt['start Time'] || apt.startTime || apt.StartTime || '';
  const rawEndTime = apt.endTime || apt.EndTime || '';
  const startFormatted = rawStartTime ? formatTimeSpanDisplay(rawStartTime) : '';
  const endFormatted = rawEndTime ? formatTimeSpanDisplay(rawEndTime) : '';
  const timeRangeFormatted =
    startFormatted && endFormatted
      ? `${startFormatted} - ${endFormatted}`
      : startFormatted || 'غير محدد';

  const rawGender = pat.gender ?? pat.Gender ?? pat.sex ?? pat.Sex;
  let genderLabel = 'غير محدد';
  let isFemale = false;
  if (rawGender !== undefined && rawGender !== null) {
    const gStr = String(rawGender).toLowerCase();
    if (gStr === 'female' || gStr === 'أنثى' || gStr === '1') {
      genderLabel = 'أنثى';
      isFemale = true;
    } else if (gStr === 'male' || gStr === 'ذكر' || gStr === '0') {
      genderLabel = 'ذكر';
    }
  }

  const existingRecord = raw.medicalRecord || raw.MedicalRecord || apt.medicalRecord || null;
  const existingPrescription = raw.prescription || raw.Prescription || apt.prescription || null;
  const rawPrescriptionItems = Array.isArray(existingPrescription)
    ? existingPrescription
    : existingPrescription?.items ||
      existingPrescription?.Items ||
      existingPrescription?.medications ||
      existingPrescription?.Medications ||
      [];
  const normalizedPrescriptionItems = Array.isArray(rawPrescriptionItems)
    ? rawPrescriptionItems.map((m) => ({
        medicineName: m.medicineName || m.MedicineName || m.name || m.Name || 'دواء غير محدد',
        dosage: m.dosage || m.Dosage || '',
        frequency: m.frequency || m.Frequency || '',
        duration: m.duration || m.Duration || '',
        route: m.route || m.Route || '',
        instructions: m.instructions || m.Instructions || '',
        notes: m.notes || m.Notes || '',
      }))
    : [];

  return {
    appointment: {
      id,
      doctorId: apt.doctorId || apt.DoctorId || '',
      fileNumber: apt.fileNumber || apt.FileNumber || generateFileNumber(id),
      status,
      statusLabel: statusMeta.label,
      statusMeta,
      startTime: rawStartTime,
      endTime: rawEndTime,
      timeRangeFormatted,
      duration: apt.duration || apt.Duration || '20 دقيقة',
      visitType: apt.visitType || apt.VisitType || 'كشف سريري',
      isCompleted: status === AppointmentStatus.COMPLETED,
      isCancelled: status === AppointmentStatus.CANCELLED,
      isNoShow: status === AppointmentStatus.NO_SHOW,
    },
    patient: {
      id: pat.id || pat.Id || pat.patientId || pat.PatientId || apt.patientId || apt.PatientId || '',
      name: pat.name || pat.Name || pat.fullName || pat.FullName || 'مريض غير محدد',
      age: pat.age ?? pat.Age ?? null,
      genderLabel,
      isFemale,
      phone: pat.phone || pat.Phone || pat.phoneNumber || pat.PhoneNumber || 'غير مسجل',
      bloodGroup: (pat.bloodGroup || pat.BloodGroup || '').trim() || 'غير محدد',
      allergies: pat.allergies || pat.Allergies || null,
    },
    medicalRecord: existingRecord
      ? {
          symptoms: existingRecord.symptoms || existingRecord.Symptoms || '',
          diagnosis: existingRecord.diagnosis || existingRecord.Diagnosis || '',
          treatment: existingRecord.treatment || existingRecord.Treatment || '',
        }
      : null,
    prescription: existingPrescription
      ? {
          notes: existingPrescription.notes || existingPrescription.Notes || '',
          items: normalizedPrescriptionItems,
        }
      : null,
  };
}

/**
 * Normalizes paginated medical history response from /api/appointments/GetMedicalHistory.
 */
export function normalizeMedicalHistory(raw) {
  if (!raw || typeof raw !== 'object') {
    return {
      visits: [],
      pageNumber: 1,
      pageSize: 3,
      totalCount: 0,
      totalPages: 0,
    };
  }

  const rawVisits = Array.isArray(raw.visits || raw.Visits)
    ? raw.visits || raw.Visits
    : [];

  const visits = rawVisits.map((v) => ({
    date: v.date || v.Date || '',
    symptoms: v.symptoms || v.Symptoms || '',
    diagnosis: v.diagnosis || v.Diagnosis || '',
    medications: Array.isArray(v.medications || v.Medications)
      ? (v.medications || v.Medications).map((m) => ({
          name: m.name || m.Name || m.medicineName || 'دواء غير محدد',
          dosage: m.dosage || m.Dosage || '',
          frequency: m.frequency || m.Frequency || '',
          status: m.status || m.Status || 'دواء نشط',
        }))
      : [],
  }));

  return {
    visits,
    pageNumber: Number(raw.pageNumber ?? raw.PageNumber ?? 1),
    pageSize: Number(raw.pageSize ?? raw.PageSize ?? 3),
    totalCount: Number(raw.totalCount ?? raw.TotalCount ?? visits.length),
    totalPages: Number(raw.totalPages ?? raw.TotalPages ?? (visits.length > 0 ? 1 : 0)),
  };
}

/**
 * Fetches paginated medical history for a patient and doctor.
 * Endpoint: GET /api/appointments/GetMedicalHistory
 */
export async function getMedicalHistory({
  patientId,
  doctorId,
  pageNumber = 1,
  pageSize = 3,
}) {
  if (!patientId || !doctorId) {
    throw new Error('معرف المريض ومعرف الطبيب مطلوبان لجلب السجل المرضي.');
  }
  const response = await axiosClient.get(ENDPOINTS.GET_MEDICAL_HISTORY, {
    params: { patientId, doctorId, pageNumber, pageSize },
  });
  const body = response.data;
  if (body && body.success === false) {
    throw new Error(body.message || 'تعذر جلب السجل المرضي.');
  }
  const raw = normalizeObjectResponse(body);
  return normalizeMedicalHistory(raw);
}

/**
 * Fetches full clinical details for an appointment.
 * Endpoint: GET /api/appointments/GetAppointmentDetails/{appointmentId}
 */
export async function getAppointmentDetails(appointmentId) {
  if (!appointmentId) throw new Error('معرف الموعد مطلوب.');
  const response = await axiosClient.get(ENDPOINTS.GET_APPOINTMENT_DETAILS(appointmentId));
  const body = response.data;
  if (body && body.success === false) {
    throw new Error(body.message || 'تعذر جلب تفاصيل الموعد.');
  }
  const raw = normalizeObjectResponse(body);
  return normalizeAppointmentDetails(raw, appointmentId);
}

/**
 * Completes an appointment with medical record and optional prescription.
 * Endpoint: POST /api/appointments/{appointmentId}/complete
 */
export async function completeAppointment(appointmentId, payload) {
  if (!appointmentId) throw new Error('معرف الموعد مطلوب.');
  if (!payload?.medicalRecord) {
    throw new Error('بيانات السجل الطبي مطلوبة لإنهاء الموعد.');
  }
  const response = await axiosClient.post(
    ENDPOINTS.COMPLETE_APPOINTMENT(appointmentId),
    payload
  );
  const body = response.data;
  if (body && body.success === false) {
    throw new Error(body.message || 'تعذر اعتماد الكشف الطبي.');
  }
  return body;
}
