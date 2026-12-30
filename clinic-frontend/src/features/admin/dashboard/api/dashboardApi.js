/**
 * Admin Dashboard API Service
 * Fetches aggregated executive overview, revenue trends, rankings, and today's operations.
 * Uses the shared axiosClient (JWT interceptor, error normalization).
 */

import axiosClient from '../../../../lib/api/axiosClient';

const DASHBOARD_ENDPOINTS = {
  GET_DASHBOARD: '/api/dashboard',
};

export const APPOINTMENT_STATUS_META = Object.freeze({
  0: { label: 'مجدول', color: '#0284c7', bg: '#e0f2fe' },
  1: { label: 'مؤكد', color: '#6d28d9', bg: '#ede9fe' },
  2: { label: 'مكتمل', color: '#006952', bg: '#ddf5ee' },
  3: { label: 'ملغي', color: '#ba1a1a', bg: '#ffdad6' },
  4: { label: 'لم يحضر', color: '#b45309', bg: '#fef3e2' },
});

export const PAYMENT_STATUS_META = Object.freeze({
  0: { label: 'غير مدفوع', color: '#b45309', bg: '#fef3e2' },
  1: { label: 'مدفوع', color: '#006952', bg: '#ddf5ee' },
  2: { label: 'فشل الدفع', color: '#ba1a1a', bg: '#ffdad6' },
});

export const PAYMENT_METHOD_META = Object.freeze({
  0: { label: 'نقداً', color: '#006952', bg: '#ddf5ee' },
  1: { label: 'بطاقة / إلكتروني', color: '#0284c7', bg: '#e0f2fe' },
});

/**
 * Formats an ASP.NET Core TimeSpan string (e.g. "09:00:00") into Arabic 12-hour format.
 * @param {string|null|undefined} timeSpan
 * @returns {string}
 */
export function formatDashboardTime(timeSpan) {
  if (!timeSpan) return '—';
  try {
    let str = String(timeSpan).trim();
    if (str.includes('T')) {
      str = str.split('T')[1];
    }
    const parts = str.split(':');
    let hours = parseInt(parts[0], 10);
    const minutes = (parts[1] || '00').slice(0, 2);
    if (Number.isNaN(hours)) return '—';
    const period = hours >= 12 ? 'م' : 'ص';
    if (hours > 12) hours -= 12;
    if (hours === 0) hours = 12;
    return `${String(hours).padStart(2, '0')}:${minutes} ${period}`;
  } catch {
    return '—';
  }
}

/**
 * Formats an ISO date string to a readable Arabic/local short date.
 * @param {string|null|undefined} dateStr
 * @returns {string}
 */
export function formatDashboardDate(dateStr) {
  if (!dateStr) return '—';
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleDateString('ar-EG', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

/**
 * Formats a numeric currency amount cleanly.
 * @param {number|null|undefined} amount
 * @returns {string}
 */
export function formatCurrency(amount) {
  const num = Number(amount ?? 0);
  return `${num.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} ر.س`;
}

const DEFAULT_SUMMARY = {
  totalRevenueToday: 0,
  totalRevenueThisMonth: 0,
  totalRevenueAllTime: 0,
  unpaidInvoicesCount: 0,
  unpaidInvoicesAmount: 0,
  totalAppointmentsToday: 0,
  completedAppointmentsToday: 0,
  cancelledAppointmentsToday: 0,
  noShowAppointmentsToday: 0,
  totalPatients: 0,
  activePatientsCount: 0,
  activeDoctorsCount: 0,
  totalDoctorsCount: 0,
  activeReceptionistsCount: 0,
  totalReceptionistsCount: 0,
  activeSpecialtiesCount: 0,
  totalSpecialtiesCount: 0,
};

/**
 * Fetches admin dashboard metrics with optional `from` and `to` date filters.
 *
 * Endpoint: GET /api/admin/dashboard?from=&to=
 * Response: ServiceResponse<AdminDashboardDto>
 *
 * @param {{ from?: string, to?: string }} params
 * @returns {Promise<object>} Normalized dashboard data
 */
export async function getAdminDashboard({ from, to } = {}) {
  const params = {};
  if (from) params.from = from;
  if (to) params.to = to;

  const response = await axiosClient.get(DASHBOARD_ENDPOINTS.GET_DASHBOARD, { params });
  const payload = response.data?.data ?? response.data ?? {};

  return {
    period: payload.period ?? { from: from ?? null, to: to ?? null },
    summary: { ...DEFAULT_SUMMARY, ...(payload.summary ?? {}) },
    appointmentStatusBreakdown: Array.isArray(payload.appointmentStatusBreakdown)
      ? payload.appointmentStatusBreakdown
      : [],
    revenueByPaymentMethod: Array.isArray(payload.revenueByPaymentMethod)
      ? payload.revenueByPaymentMethod
      : [],
    dailyRevenueTrend: Array.isArray(payload.dailyRevenueTrend)
      ? payload.dailyRevenueTrend
      : [],
    topSpecialties: Array.isArray(payload.topSpecialties) ? payload.topSpecialties : [],
    topDoctors: Array.isArray(payload.topDoctors) ? payload.topDoctors : [],
    todayAppointments: Array.isArray(payload.todayAppointments) ? payload.todayAppointments : [],
    pendingInvoices: Array.isArray(payload.pendingInvoices) ? payload.pendingInvoices : [],
    upcomingScheduleExceptions: Array.isArray(payload.upcomingScheduleExceptions)
      ? payload.upcomingScheduleExceptions
      : [],
  };
}
