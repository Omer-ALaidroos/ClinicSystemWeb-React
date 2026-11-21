/**
 * Specialty API Service — Speciality Feature
 * All HTTP calls related to specialties.
 * Uses the shared axiosClient (JWT interceptor, error normalization).
 */

import axiosClient from '../../../../lib/api/axiosClient';

const SPECIALTY_ENDPOINTS = {
  GET_ALL: '/api/Specialties/GetAllWithOverview',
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
