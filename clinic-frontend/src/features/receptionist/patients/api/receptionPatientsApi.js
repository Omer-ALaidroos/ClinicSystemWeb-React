/**
 * Receptionist Patients API Service
 * Handles HTTP requests for searching and quick-registering patients from reception.
 * Backed by ASP.NET Core ClinicSystemApi.
 */

import axiosClient from '../../../../lib/api/axiosClient';

export const PatientGender = Object.freeze({
  UNKNOWN: 0,
  MALE: 1,
  FEMALE: 2,
  OTHER: 3,
});

export const PATIENT_GENDER_OPTIONS = [
  { value: PatientGender.MALE, label: 'ذكر' },
  { value: PatientGender.FEMALE, label: 'أنثى' },
  { value: PatientGender.OTHER, label: 'أخرى' },
  { value: PatientGender.UNKNOWN, label: 'غير محدد' },
];

const ENDPOINTS = {
  SEARCH_PATIENTS: '/api/reception/patients/search',
  REGISTER_PATIENT: '/api/reception/patients',
};

/**
 * Returns Arabic label for PatientGender enum value.
 * @param {number} gender
 * @returns {string}
 */
export function formatPatientGender(gender) {
  switch (Number(gender)) {
    case PatientGender.MALE:
      return 'ذكر';
    case PatientGender.FEMALE:
      return 'أنثى';
    case PatientGender.OTHER:
      return 'أخرى';
    default:
      return 'غير محدد';
  }
}

/**
 * Normalizes a PatientDto from backend responses.
 * @param {object} item
 * @returns {object|null}
 */
export function normalizePatient(item) {
  if (!item || typeof item !== 'object') return null;

  const gender = Number(item.gender ?? item.Gender ?? PatientGender.UNKNOWN);

  return {
    id: item.id || item.Id || '',
    userId: item.userId || item.UserId || '',
    fullName: item.fullName || item.FullName || 'مريض غير محدد',
    email: item.email || item.Email || '',
    phoneNumber: item.phoneNumber || item.PhoneNumber || '',
    dateOfBirth: item.dateOfBirth || item.DateOfBirth || null,
    gender,
    genderLabel: formatPatientGender(gender),
    bloodType: item.bloodType || item.BloodType || null,
    address: item.address || item.Address || null,
    emergencyContactName: item.emergencyContactName || item.EmergencyContactName || null,
    emergencyContactPhone: item.emergencyContactPhone || item.EmergencyContactPhone || null,
    isActive: item.isActive !== undefined ? Boolean(item.isActive) : true,
    requiresActivation: Boolean(item.requiresActivation ?? item.RequiresActivation ?? false),
  };
}

/**
 * Searches patients by FullName, PhoneNumber, Email, or Address.
 * Endpoint: GET /api/reception/patients/search?query=...&isActive=...
 *
 * @param {{ query: string, isActive?: boolean }} params
 * @returns {Promise<Array<object>>}
 */
export async function searchPatients({ query, isActive } = {}) {
  const trimmed = typeof query === 'string' ? query.trim() : '';
  if (!trimmed) {
    return [];
  }

  const params = { query: trimmed };
  if (typeof isActive === 'boolean') {
    params.isActive = isActive;
  }

  const response = await axiosClient.get(ENDPOINTS.SEARCH_PATIENTS, { params });
  const body = response.data;
  if (body && body.success === false) {
    throw new Error(body.message || 'تعذر البحث عن المرضى.');
  }

  const rawList = body?.data ?? body ?? [];
  const list = Array.isArray(rawList)
    ? rawList
    : Array.isArray(rawList?.$values)
      ? rawList.$values
      : [];

  return list.map(normalizePatient).filter(Boolean);
}

/**
 * Quick-registers a new patient from reception (without password; requires OTP activation later).
 * Endpoint: POST /api/reception/patients
 *
 * @param {object} patientData
 * @returns {Promise<object>} Normalized created PatientDto
 */
export async function registerPatient(patientData) {
  if (!patientData?.fullName?.trim()) {
    throw new Error('الاسم الكامل للمريض مطلوب.');
  }
  if (!patientData?.phoneNumber?.trim()) {
    throw new Error('رقم الجوال مطلوب.');
  }

  const hasDob = Boolean(patientData.dateOfBirth);
  const hasAge =
    patientData.age !== null &&
    patientData.age !== undefined &&
    String(patientData.age).trim() !== '';

  if (!hasDob && !hasAge) {
    throw new Error('يرجى إدخال تاريخ الميلاد أو العمر.');
  }

  const payload = {
    fullName: patientData.fullName.trim(),
    phoneNumber: patientData.phoneNumber.trim(),
    gender: Number(patientData.gender ?? PatientGender.UNKNOWN),
    dateOfBirth: hasDob ? patientData.dateOfBirth : null,
    age: hasDob ? null : Number(patientData.age),
    email: patientData.email?.trim() || null,
  };

  const response = await axiosClient.post(ENDPOINTS.REGISTER_PATIENT, payload);
  const body = response.data;
  if (body && body.success === false) {
    throw new Error(body.message || 'تعذر تسجيل المريض.');
  }

  const created = body?.data ?? body;
  return normalizePatient(created);
}
