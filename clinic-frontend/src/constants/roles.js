/**
 * Role Constants & Configuration
 * Defines user roles and their associated UI config for the clinic system.
 */

export const ROLES = {
  DOCTOR: 'doctor',
  ADMIN: 'admin',
  RECEPTIONIST: 'receptionist',
};

export const ROLE_CONFIG = [
  {
    key: ROLES.DOCTOR,
    label: 'طبيب',
    materialIcon: 'stethoscope',
    placeholder: 'dr.sarah@hayatclinic.org',
    dashboardPath: '/doctor/appointments',
  },
  {
    key: ROLES.ADMIN,
    label: 'مدير العيادة',
    materialIcon: 'admin_panel_settings',
    placeholder: 'admin.tariq@hayatclinic.org',
    dashboardPath: '/admin/dashboard',
  },
  {
    key: ROLES.RECEPTIONIST,
    label: 'موظف الاستقبال',
    materialIcon: 'desk',
    placeholder: 'reception.desk@hayatclinic.org',
    dashboardPath: '/receptionist/appointments',
  },
];

/**
 * Returns the dashboard path for a given role string.
 * Supports English and Arabic role names.
 */
export function getDashboardPath(role) {
  const normalized = (role || '').toLowerCase();
  if (normalized.includes('doctor') || normalized === 'طبيب') {
    return '/doctor/appointments';
  }
  if (normalized.includes('reception') || normalized === 'استقبال') {
    return '/receptionist/appointments';
  }
  return '/admin/dashboard';
}
