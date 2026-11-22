/**
 * Specialty API Service — Speciality Feature
 * All HTTP calls related to specialties.
 * Uses the shared axiosClient (JWT interceptor, error normalization).
 */

import axiosClient from '../../../../lib/api/axiosClient';

const SPECIALTY_ENDPOINTS = {
  GET_ALL: '/api/Specialties/GetAllWithOverview',
  CREATE: '/api/Specialties/create',
  UPDATE: (id) => `/api/Specialties/update/${id}`,
};

/**
 * Fetches all specialties with summary statistics.
 *
 * Endpoint: GET /api/Specialties/GetAllWithOverview
 * Response: {
 *   totalSpecialties: number,
 *   activeSpecialties: number,
 *   totalDoctors: number,
 *   specialties: Array<{ id, name, description, isActive, totalDoctors }>
 * }
 *
 * @returns {Promise<object>} Full API response data
 */
export async function getAllSpecialties() {
  const response = await axiosClient.get(SPECIALTY_ENDPOINTS.GET_ALL);
  return response.data;
}

/**
 * Creates a new medical specialty.
 *
 * Endpoint: POST /api/Specialties/create
 * Request Body: { name: string, description?: string | null }
 *
 * @param {{ name: string, description?: string }} data
 * @returns {Promise<object>} Server response data
 */
export async function createSpecialty(data) {
  if (!data?.name || !data.name.trim()) {
    throw new Error('اسم التخصص الطبي مطلوب.');
  }

  const payload = {
    name: data.name.trim(),
    description: data.description?.trim() || null,
  };

  const response = await axiosClient.post(SPECIALTY_ENDPOINTS.CREATE, payload);
  return response.data;
}

/**
 * Updates an existing medical specialty.
 *
 * Endpoint: PUT /api/Specialties/update/{id}
 * Request Body: { name: string, description?: string | null, isActive?: boolean }
 *
 * @param {string} id - Specialty GUID
 * @param {{ name: string, description?: string, isActive?: boolean }} data
 * @returns {Promise<object>} Server response data
 */
export async function updateSpecialty(id, data) {
  if (!id) {
    throw new Error('معرف التخصص الطبي غير صالح.');
  }

  if (!data?.name || !data.name.trim()) {
    throw new Error('اسم التخصص الطبي مطلوب.');
  }

  const payload = {
    name: data.name.trim(),
    description: data.description?.trim() || null,
    isActive: typeof data.isActive === 'boolean' ? data.isActive : true,
  };

  const response = await axiosClient.put(SPECIALTY_ENDPOINTS.UPDATE(id), payload);
  return response.data;
}
