/**
 * Receptionist API Service – Receptionists Feature
 * All HTTP calls related to receptionists.
 * Uses the shared axiosClient (JWT interceptor, error normalization).
 */

import axiosClient from '../../../../lib/api/axiosClient';

const RECEPTIONIST_ENDPOINTS = {
  GET_ALL: '/api/receptionists',
  GET_BY_ID: (id) => `/api/receptionists/${id}`,
  UPDATE: (id) => `/api/receptionists/${id}`,
  DEACTIVATE: (id) => `/api/receptionists/${id}/deactivate`,
  RESTORE: (id) => `/api/receptionists/${id}/restore`,
  CREATE: '/api/UserManagement/create-receptionist',
};

/**
 * Fetches all receptionists with optional search and active status filters.
 *
 * Endpoint: GET /api/receptionists?search=&isActive=
 * Response: { success: true, data: Array<ReceptionistDto> }
 *
 * @param {{ search?: string, isActive?: boolean }} params
 * @returns {Promise<Array<object>>} List of receptionists
 */
export async function getAllReceptionists({ search, isActive } = {}) {
  const queryParams = {};
  if (search && search.trim()) {
    queryParams.search = search.trim();
  }
  if (typeof isActive === 'boolean') {
    queryParams.isActive = isActive;
  }

  const response = await axiosClient.get(RECEPTIONIST_ENDPOINTS.GET_ALL, {
    params: queryParams,
  });

  const data = response.data?.data ?? response.data;
  return Array.isArray(data) ? data : [];
}

/**
 * Fetches a single receptionist by GUID.
 *
 * Endpoint: GET /api/receptionists/{id}
 *
 * @param {string} id - Receptionist GUID
 * @returns {Promise<object>} Receptionist details
 */
export async function getReceptionistById(id) {
  if (!id) throw new Error('معرف موظف الاستقبال غير صالح.');
  const response = await axiosClient.get(RECEPTIONIST_ENDPOINTS.GET_BY_ID(id));
  return response.data?.data ?? response.data;
}

/**
 * Creates a new receptionist account via UserManagementController.
 *
 * Endpoint: POST /api/UserManagement/create-receptionist
 * Payload: CreateReceptionistDto { fullName, email, phoneNumber, password }
 *
 * @param {object} data
 * @returns {Promise<object>} Server response
 */
export async function createReceptionist(data) {
  if (!data?.fullName?.trim()) throw new Error('الاسم الكامل لموظف الاستقبال مطلوب.');
  if (!data?.email?.trim()) throw new Error('البريد الإلكتروني مطلوب.');
  if (!data?.password?.trim()) throw new Error('كلمة المرور مطلوبة.');

  const payload = {
    fullName: data.fullName.trim(),
    email: data.email.trim(),
    phoneNumber: data.phoneNumber?.trim() || null,
    password: data.password,
  };

  const response = await axiosClient.post(RECEPTIONIST_ENDPOINTS.CREATE, payload);
  return response.data;
}

/**
 * Updates an existing receptionist profile.
 *
 * Endpoint: PUT /api/receptionists/{id}
 * Payload: UpdateReceptionistDto { fullName, email, phoneNumber }
 *
 * @param {string} id - Receptionist GUID
 * @param {object} updateData
 * @returns {Promise<object>} Updated receptionist data
 */
export async function updateReceptionist(id, updateData) {
  if (!id) throw new Error('معرف موظف الاستقبال غير صالح.');

  const payload = {
    fullName: updateData.fullName?.trim() || null,
    email: updateData.email?.trim() || null,
    phoneNumber: updateData.phoneNumber?.trim() || null,
  };

  const response = await axiosClient.put(RECEPTIONIST_ENDPOINTS.UPDATE(id), payload);
  return response.data?.data ?? response.data;
}

/**
 * Deactivates a receptionist account.
 *
 * Endpoint: DELETE /api/receptionists/{id}/deactivate
 *
 * @param {string} id - Receptionist GUID
 */
export async function deactivateReceptionist(id) {
  if (!id) throw new Error('معرف موظف الاستقبال غير صالح.');
  const response = await axiosClient.delete(RECEPTIONIST_ENDPOINTS.DEACTIVATE(id));
  return response.data;
}

/**
 * Restores a deactivated receptionist account.
 *
 * Endpoint: POST /api/receptionists/{id}/restore
 *
 * @param {string} id - Receptionist GUID
 */
export async function restoreReceptionist(id) {
  if (!id) throw new Error('معرف موظف الاستقبال غير صالح.');
  const response = await axiosClient.post(RECEPTIONIST_ENDPOINTS.RESTORE(id));
  return response.data;
}
