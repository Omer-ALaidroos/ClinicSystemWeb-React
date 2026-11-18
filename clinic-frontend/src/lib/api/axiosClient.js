/**
 * Axios HTTP Client
 * Central Axios instance for ASP.NET Core Web API communication.
 * Injects JWT Bearer token, handles errors, and redirects on 401.
 * Ported from the vanilla JS httpClient.js.
 */

import axios from 'axios';
import { API_BASE_URL } from '../../constants/api';
import { getToken, clearAuth } from '../../utils/storage';

const axiosClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// --- Request Interceptor: Inject JWT ---
axiosClient.interceptors.request.use(
  (config) => {
    const token = getToken();
    if (token && !config.headers.Authorization) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// --- Response Interceptor: Error Handling ---
axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Network error (no response)
    if (!error.response) {
      const networkError = new Error(
        'خطأ في الشبكة: تعذر الاتصال بخادم العيادة. يرجى التحقق من حالة الاتصال.'
      );
      networkError.isNetworkError = true;
      networkError.originalError = error;
      return Promise.reject(networkError);
    }

    const { status, data } = error.response;
    const isLoginEndpoint = error.config?.url
      ?.toLowerCase()
      .includes('/authentication/login');

    // 401 on protected endpoints → clear session and redirect
    if (status === 401 && !isLoginEndpoint) {
      clearAuth();
      window.location.href = '/';
      const sessionError = new Error(
        'انتهت صلاحية الجلسة، يرجى تسجيل الدخول مجدداً.'
      );
      sessionError.status = 401;
      return Promise.reject(sessionError);
    }

    // Extract human-readable error message
    const message = extractErrorMessage(status, data);
    const apiError = new Error(message);
    apiError.status = status;
    apiError.data = data;
    apiError.response = error.response;
    return Promise.reject(apiError);
  }
);

/**
 * Parses ASP.NET Core error responses into a human-readable string.
 * Supports ProblemDetails, validation errors, and plain text.
 */
function extractErrorMessage(status, data) {
  if (data) {
    if (typeof data === 'string' && data.trim()) return data.trim();

    // ASP.NET Core Validation ProblemDetails
    const errorsObj = data.errors || data.Errors;
    if (errorsObj && typeof errorsObj === 'object') {
      const errorMessages = Object.entries(errorsObj).map(([field, messages]) => {
        const list = Array.isArray(messages) ? messages.join(', ') : messages;
        return `${field}: ${list}`;
      });
      if (errorMessages.length > 0) return errorMessages.join(' | ');
    }

    if (data.detail || data.Detail) return data.detail || data.Detail;
    if (data.message || data.Message) return data.message || data.Message;

    const err = data.error || data.Error;
    if (err) return typeof err === 'string' ? err : JSON.stringify(err);

    const title = data.title || data.Title;
    if (title && title !== 'Internal Server Error' && title !== 'Unauthorized') {
      return title;
    }
  }

  if (status === 401)
    return 'البريد الإلكتروني أو كلمة المرور غير صحيحة.';
  if (status === 500)
    return 'خطأ في الخادم: حدث استثناء غير معالج. تحقق من اتصال قاعدة البيانات وسجلات الخادم.';

  return `فشل الطلب مع رمز الحالة ${status}`;
}

export default axiosClient;
