/**
 * Doctor Profile API Service
 * Handles HTTP communication with ASP.NET Core /api/doctors/me endpoint.
 */

import axiosClient from '../../../../lib/api/axiosClient';
import { AUTH_ENDPOINTS } from '../../../../constants/api';

const ENDPOINTS = {
  DOCTOR_ME: '/api/doctors/me',
};

/**
 * Normalizes DoctorDto fields from camelCase or PascalCase backend responses.
 */
function normalizeDoctorProfile(raw) {
  if (!raw || typeof raw !== 'object') return null;

  return {
    id: raw.id ?? raw.Id ?? '',
    userId: raw.userId ?? raw.UserId ?? '',
    fullName: raw.fullName ?? raw.FullName ?? '',
    email: raw.email ?? raw.Email ?? '',
    phoneNumber: raw.phoneNumber ?? raw.PhoneNumber ?? null,
    specialtyId: raw.specialtyId ?? raw.SpecialtyId ?? '',
    specialtyName: raw.specialtyName ?? raw.SpecialtyName ?? null,
    licenseNumber: raw.licenseNumber ?? raw.LicenseNumber ?? null,
    bio: raw.bio ?? raw.Bio ?? null,
    isActive: Boolean(raw.isActive ?? raw.IsActive ?? false),
  };
}

/**
 * Fetches the current authenticated doctor's profile from /api/doctors/me.
 * @returns {Promise<Object|null>} Normalized DoctorDto object
 */
export async function getDoctorProfile() {
  const response = await axiosClient.get(ENDPOINTS.DOCTOR_ME);
  const body = response.data;

  if (body && body.success === false) {
    throw new Error(body.message || 'تعذر جلب بيانات الملف الشخصي للطبيب.');
  }

  const rawProfile = body?.data ?? body?.Data ?? body;
  return normalizeDoctorProfile(rawProfile);
}

/**
 * Changes the authenticated user's password via POST /api/Authentication/change-password.
 * Backend expects query parameters: userId, currentPassword, newPassword.
 */
export async function changePassword({ userId, currentPassword, newPassword }) {
  if (!userId || !currentPassword || !newPassword) {
    throw new Error('جميع الحقول مطلوبة لتغيير كلمة المرور.');
  }

  const response = await axiosClient.post(AUTH_ENDPOINTS.CHANGE_PASSWORD, null, {
    params: {
      userId,
      currentPassword,
      newPassword,
    },
  });

  const body = response.data;
  if (body && body.success === false) {
    throw new Error(body.message || 'تعذر تغيير كلمة المرور.');
  }

  return true;
}
