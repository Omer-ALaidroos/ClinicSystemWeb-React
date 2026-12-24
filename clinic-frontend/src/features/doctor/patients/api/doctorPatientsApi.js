/**
 * Doctor Patients API Service
 * Handles HTTP communication with ASP.NET Core endpoints for Doctor's Patients list.
 */

import axiosClient from '../../../../lib/api/axiosClient';

const ENDPOINTS = {
  GET_DOCTOR_PATIENTS: (doctorId) =>
    `/api/doctors/${encodeURIComponent(doctorId)}/patients`,
};

/**
 * Fetches a paginated list of distinct patients who have appointments with the specified doctor.
 *
 * @param {Object} params
 * @param {string} params.doctorId - Doctor.Id (GUID)
 * @param {number} [params.pageNumber=1] - 1-based page index
 * @param {number} [params.pageSize=12] - Items per page (1..100)
 * @param {string} [params.search] - Optional filter on patient's full name
 * @returns {Promise<{ patients: Array<{patientId: string, name: string}>, pageNumber: number, pageSize: number, totalCount: number, totalPages: number }>}
 */
export async function getDoctorPatients({
  doctorId,
  pageNumber = 1,
  pageSize = 12,
  search = '',
}) {
  if (!doctorId) {
    throw new Error('لم يتم التعرف على معرّف الطبيب المسجل.');
  }

  const params = {
    pageNumber,
    pageSize,
  };

  const trimmedSearch = typeof search === 'string' ? search.trim() : '';
  if (trimmedSearch) {
    params.search = trimmedSearch;
  }

  const response = await axiosClient.get(ENDPOINTS.GET_DOCTOR_PATIENTS(doctorId), {
    params,
  });

  const body = response.data;
  if (body && body.success === false) {
    throw new Error(body.message || 'تعذر جلب قائمة المرضى.');
  }

  const data = body?.data ?? body;
  return {
    patients: Array.isArray(data?.patients) ? data.patients : [],
    pageNumber: Number(data?.pageNumber) || pageNumber,
    pageSize: Number(data?.pageSize) || pageSize,
    totalCount: Number(data?.totalCount) || 0,
    totalPages: Number(data?.totalPages) || 0,
  };
}
