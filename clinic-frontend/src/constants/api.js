/**
 * API Configuration Constants
 * Base URL and endpoint paths for the ASP.NET Core backend.
 */

export const API_BASE_URL = 'http://localhost:5266';

export const AUTH_ENDPOINTS = {
  LOGIN: '/api/Authentication/login',
  LOGOUT: '/api/Authentication/logout',
  REFRESH_TOKEN: '/api/Authentication/refresh-token',
  CHANGE_PASSWORD: '/api/Authentication/change-password',
};
