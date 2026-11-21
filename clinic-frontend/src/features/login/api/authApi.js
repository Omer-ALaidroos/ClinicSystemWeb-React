/**
 * Auth API Service — Login Feature
 * Handles all authentication HTTP calls.
 * Uses the shared axiosClient (JWT interceptor, error normalization).
 */

import axiosClient from '../../../lib/api/axiosClient';

const AUTH_ENDPOINTS = {
  LOGIN: '/api/Authentication/login',
  LOGOUT: '/api/Authentication/logout',
  REFRESH_TOKEN: '/api/Authentication/refresh-token',
};

/**
 * Logs in a user with email and password credentials.
 *
 * Endpoint: POST /api/Authentication/login
 * Request Body: { "email": "string", "password": "string" }
 * Response: 200 OK (JWT token + user details)
 *
 * @param {string} email
 * @param {string} password
 * @returns {Promise<object>} Server response data
 */
export async function loginUser(email, password) {
  if (!email || !password) {
    throw new Error('البريد الإلكتروني وكلمة المرور مطلوبان.');
  }

  const response = await axiosClient.post(AUTH_ENDPOINTS.LOGIN, {
    email: email.trim(),
    password: password.trim(),
  });

  return response.data;
}
