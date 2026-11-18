/**
 * Authentication API Service
 * Dedicated service for auth endpoints.
 * Ported from the vanilla JS authApi.js.
 */

import axiosClient from './axiosClient';
import { AUTH_ENDPOINTS } from '../../constants/api';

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
