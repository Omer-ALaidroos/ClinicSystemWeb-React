/**
 * Doctor API Service — Doctors Feature
 * All HTTP calls related to doctors and doctor user creation.
 * Uses the shared axiosClient (JWT interceptor, error normalization).
 */

import axiosClient from '../../../../lib/api/axiosClient';

const DOCTOR_ENDPOINTS = {
  GET_ALL: '/api/doctors',
  GET_BY_ID: (id) => `/api/doctors/${id}`,
  GET_BY_SPECIALTY: (specialtyId) => `/api/doctors/speciality/${specialtyId}`,
  UPDATE: (id) => `/api/doctors/${id}`,
  DEACTIVATE: (id) => `/api/doctors/${id}/deactivate`,
  RESTORE: (id) => `/api/doctors/${id}/restore`,
  CREATE: '/api/UserManagement/create-doctor',

  // Schedule Endpoints
  GET_SCHEDULES: (doctorId) => `/api/admin/GetDoctorSchedule/${doctorId}`,
  CREATE_SCHEDULE: (doctorId) => `/api/admin/create-schedule/${doctorId}`,
  UPDATE_SCHEDULE: (scheduleId) => `/api/admin/update-schedules/${scheduleId}`,
  DELETE_SCHEDULE: (scheduleId) => `/api/admin/delete-schedules/${scheduleId}`,
};

/**
 * Ensures a time string is formatted as "hh:mm:ss" for ASP.NET Core TimeSpan.
 * @param {string} timeStr - e.g. "08:30" or "08:30:00"
 * @returns {string}
 */
export function formatTimeSpan(timeStr) {
  if (!timeStr || typeof timeStr !== 'string') return '08:00:00';
  const clean = timeStr.trim();
  const parts = clean.split(':');
  if (parts.length === 2) {
    return `${parts[0].padStart(2, '0')}:${parts[1].padStart(2, '0')}:00`;
  }
  if (parts.length === 3) {
    return `${parts[0].padStart(2, '0')}:${parts[1].padStart(2, '0')}:${parts[2].padStart(2, '0')}`;
  }
  return clean;
}

/**
 * Fetches all doctors with optional search and active status filters.
 *
 * Endpoint: GET /api/doctors?search=&isActive=
 * Response: { success: true, data: Array<DoctorDto> }
 *
 * @param {{ search?: string, isActive?: boolean }} params
 * @returns {Promise<Array<object>>} List of doctors
 */
export async function getAllDoctors({ search, isActive } = {}) {
  const queryParams = {};
  if (search && search.trim()) {
    queryParams.search = search.trim();
  }
  if (typeof isActive === 'boolean') {
    queryParams.isActive = isActive;
  }

  const response = await axiosClient.get(DOCTOR_ENDPOINTS.GET_ALL, {
    params: queryParams,
  });

  // DoctorController returns Ok(ServiceResponse<IReadOnlyList<DoctorDto>>)
  const data = response.data?.data ?? response.data;
  return Array.isArray(data) ? data : [];
}

/**
 * Fetches a single doctor by GUID.
 *
 * Endpoint: GET /api/doctors/{id}
 *
 * @param {string} id - Doctor GUID
 * @returns {Promise<object>} Doctor details
 */
export async function getDoctorById(id) {
  if (!id) {
    throw new Error('معرف الطبيب غير صالح.');
  }

  const response = await axiosClient.get(DOCTOR_ENDPOINTS.GET_BY_ID(id));
  return response.data?.data ?? response.data;
}

/**
 * Creates a new doctor account via UserManagementController.
 *
 * Endpoint: POST /api/UserManagement/create-doctor
 * Payload: CreateDoctorDto {
 *   fullName, email, phoneNumber, password, specialtyId, licenseNumber, bio
 * }
 *
 * @param {object} doctorData
 * @returns {Promise<object>} Server response
 */
export async function createDoctor(doctorData) {
  if (!doctorData?.fullName?.trim()) {
    throw new Error('الاسم الكامل للطبيب مطلوب.');
  }
  if (!doctorData?.email?.trim()) {
    throw new Error('البريد الإلكتروني مطلوب.');
  }
  if (!doctorData?.password?.trim()) {
    throw new Error('كلمة المرور مطلوبة.');
  }
  if (!doctorData?.specialtyId) {
    throw new Error('التخصص الطبي مطلوب.');
  }
  if (!doctorData?.licenseNumber?.trim()) {
    throw new Error('رقم الترخيص المهني مطلوب.');
  }

  const payload = {
    fullName: doctorData.fullName.trim(),
    email: doctorData.email.trim(),
    phoneNumber: doctorData.phoneNumber?.trim() || null,
    password: doctorData.password,
    specialtyId: doctorData.specialtyId,
    licenseNumber: doctorData.licenseNumber.trim(),
    bio: doctorData.bio?.trim() || null,
  };

  const response = await axiosClient.post(DOCTOR_ENDPOINTS.CREATE, payload);
  return response.data;
}

/**
 * Updates an existing doctor profile.
 *
 * Endpoint: PUT /api/doctors/{id}
 * Payload: UpdateDoctorDto {
 *   fullName, email, phoneNumber, specialtyId, licenseNumber, bio
 * }
 *
 * @param {string} id - Doctor GUID
 * @param {object} updateData
 * @returns {Promise<object>} Updated doctor data
 */
export async function updateDoctor(id, updateData) {
  if (!id) {
    throw new Error('معرف الطبيب غير صالح.');
  }

  const payload = {
    fullName: updateData.fullName?.trim() || null,
    email: updateData.email?.trim() || null,
    phoneNumber: updateData.phoneNumber?.trim() || null,
    specialtyId: updateData.specialtyId || null,
    licenseNumber: updateData.licenseNumber?.trim() || null,
    bio: updateData.bio?.trim() || null,
  };

  const response = await axiosClient.put(DOCTOR_ENDPOINTS.UPDATE(id), payload);
  return response.data?.data ?? response.data;
}

/**
 * Deactivates a doctor account.
 *
 * Endpoint: DELETE /api/doctors/{id}/deactivate
 *
 * @param {string} id - Doctor GUID
 * @returns {Promise<void>}
 */
export async function deactivateDoctor(id) {
  if (!id) {
    throw new Error('معرف الطبيب غير صالح.');
  }

  const response = await axiosClient.delete(DOCTOR_ENDPOINTS.DEACTIVATE(id));
  return response.data;
}

/**
 * Restores a deactivated doctor account.
 *
 * Endpoint: POST /api/doctors/{id}/restore
 *
 * @param {string} id - Doctor GUID
 * @returns {Promise<void>}
 */
export async function restoreDoctor(id) {
  if (!id) {
    throw new Error('معرف الطبيب غير صالح.');
  }

  const response = await axiosClient.post(DOCTOR_ENDPOINTS.RESTORE(id));
  return response.data;
}

/**
 * Fetches all scheduled shifts for a doctor.
 *
 * Endpoint: GET /api/admin/GetDoctorSchedule/{doctorId}
 *
 * @param {string} doctorId - Doctor GUID
 * @returns {Promise<Array<object>>} List of schedules
 */
export async function getDoctorSchedules(doctorId) {
  if (!doctorId) {
    throw new Error('معرف الطبيب غير صالح.');
  }

  const response = await axiosClient.get(DOCTOR_ENDPOINTS.GET_SCHEDULES(doctorId));
  const data = response.data?.data ?? response.data;
  return Array.isArray(data) ? data : [];
}

/**
 * Creates a new schedule day for a doctor.
 *
 * Endpoint: POST /api/admin/create-schedule/{doctorId}
 * Payload: { dayOfWeek, startTime, endTime, slotDuration, isActive }
 *
 * @param {string} doctorId - Doctor GUID
 * @param {object} scheduleData
 * @returns {Promise<object>} Server response
 */
export async function createDoctorSchedule(doctorId, scheduleData) {
  if (!doctorId) {
    throw new Error('معرف الطبيب غير صالح.');
  }
  if (scheduleData.dayOfWeek === undefined || scheduleData.dayOfWeek === null) {
    throw new Error('يرجى تحديد يوم العمل.');
  }
  if (!scheduleData.startTime) {
    throw new Error('يرجى تحديد وقت البدء.');
  }
  if (!scheduleData.endTime) {
    throw new Error('يرجى تحديد وقت الانتهاء.');
  }

  const payload = {
    dayOfWeek: Number(scheduleData.dayOfWeek),
    startTime: formatTimeSpan(scheduleData.startTime),
    endTime: formatTimeSpan(scheduleData.endTime),
    slotDuration: Number(scheduleData.slotDuration) || 20,
    isActive: scheduleData.isActive !== false,
  };

  const response = await axiosClient.post(DOCTOR_ENDPOINTS.CREATE_SCHEDULE(doctorId), payload);
  return response.data;
}

/**
 * Updates an existing doctor schedule shift.
 *
 * Endpoint: PUT /api/admin/update-schedules/{scheduleId}
 *
 * @param {string} scheduleId - Schedule GUID
 * @param {object} scheduleData
 * @returns {Promise<object>} Server response
 */
export async function updateDoctorSchedule(scheduleId, scheduleData) {
  if (!scheduleId) {
    throw new Error('معرف الجدول غير صالح.');
  }

  const payload = {
    dayOfWeek: Number(scheduleData.dayOfWeek),
    startTime: formatTimeSpan(scheduleData.startTime),
    endTime: formatTimeSpan(scheduleData.endTime),
    slotDuration: Number(scheduleData.slotDuration) || 20,
    isActive: scheduleData.isActive !== false,
  };

  const response = await axiosClient.put(DOCTOR_ENDPOINTS.UPDATE_SCHEDULE(scheduleId), payload);
  return response.data;
}

/**
 * Deletes a doctor schedule shift.
 *
 * Endpoint: DELETE /api/admin/delete-schedules/{scheduleId}
 *
 * @param {string} scheduleId - Schedule GUID
 * @returns {Promise<object>} Server response
 */
export async function deleteDoctorSchedule(scheduleId) {
  if (!scheduleId) {
    throw new Error('معرف الجدول غير صالح.');
  }

  const response = await axiosClient.delete(DOCTOR_ENDPOINTS.DELETE_SCHEDULE(scheduleId));
  return response.data;
}

