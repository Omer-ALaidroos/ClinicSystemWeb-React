/**
 * Sidebar Navigation Component
 * Adapts nav links according to the current user role:
 * - Admin: Dashboard, Doctors & Specialties, Appointments, Settings
 * - Doctor: Daily Appointments, Patient Files, Prescriptions, Profile
 * - Receptionist: Appointments Management & Registration
 */

import { NavLink } from 'react-router';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import LogoutIcon from '@mui/icons-material/Logout';
import DashboardIcon from '@mui/icons-material/Dashboard';
import MedicalServicesIcon from '@mui/icons-material/MedicalServices';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import AssignmentIcon from '@mui/icons-material/Assignment';
import SettingsIcon from '@mui/icons-material/Settings';
import FolderSharedIcon from '@mui/icons-material/FolderShared';
import MedicationIcon from '@mui/icons-material/Medication';
import PersonIcon from '@mui/icons-material/Person';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import HourglassTopIcon from '@mui/icons-material/HourglassTop';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import { getUserRole, getUser } from '../../utils/storage';
import { useAuth } from '../../hooks/useAuth';

// Role-specific navigation links
const NAV_CONFIG = {
  admin: {
    badgeTitle: 'نظام EHR المتكامل',
    badgeDesc: 'فرع الرياض الرئيسي',
    links: [
      { to: '/admin/dashboard', label: 'لوحة التحكم', icon: DashboardIcon },
      { to: '/admin/doctors', label: 'الأطباء والعيادات', icon: MedicalServicesIcon },
      { to: '/admin/speciality', label: 'التخصصات الطبية', icon: LocalHospitalIcon },
      { to: '/admin/receptionists', label: 'موظفو الاستقبال', icon: SupportAgentIcon },
      { to: '/admin/appointments', label: 'المواعيد والحجوزات', icon: CalendarMonthIcon },
      { to: '/admin/reports', label: 'السجلات والتقارير', icon: AssignmentIcon },
      { to: '/admin/settings', label: 'الإعدادات', icon: SettingsIcon },
    ],
  },
  doctor: {
    badgeTitle: 'العيادة A1 (متصل)',
    badgeDesc: 'الجناح الشرقي · عيادات القلب',
    links: [
      { to: '/doctor/appointments', label: 'مواعيدي اليومية', icon: CalendarMonthIcon },
      { to: '/doctor/patients', label: 'ملفات المرضى', icon: FolderSharedIcon },
      { to: '/doctor/prescriptions', label: 'الوصفات والتقارير', icon: MedicationIcon },
      { to: '/doctor/profile', label: 'الملف الشخصي', icon: PersonIcon },
    ],
  },
  receptionist: {
    badgeTitle: 'مكتب الاستقبال الرئيسي (A)',
    badgeDesc: 'بوابة تسجيل ومواعيد المرضى',
    links: [
      { to: '/receptionist/appointments', label: 'إدارة المواعيد والاستقبال', icon: CalendarMonthIcon },
      { to: '/receptionist/register', label: 'تسجيل مريض جديد', icon: PersonAddIcon },
      { to: '/receptionist/queue', label: 'شاشة الانتظار السريري', icon: HourglassTopIcon },
    ],
  },
};

export default function Sidebar({ isOpen, onCloseMobile }) {
  const { logout } = useAuth();
  const rawRole = (getUserRole() || 'admin').toLowerCase();
  const user = getUser();

  // Normalize role
  let roleKey = 'admin';
  if (rawRole.includes('doctor') || rawRole === 'طبيب') {
    roleKey = 'doctor';
  } else if (rawRole.includes('reception') || rawRole === 'استقبال') {
    roleKey = 'receptionist';
  }

  const roleConfig = NAV_CONFIG[roleKey] || NAV_CONFIG.admin;

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <Box
          onClick={onCloseMobile}
          sx={{
            display: { xs: 'block', lg: 'none' },
            position: 'fixed',
            inset: 0,
            bgcolor: 'rgba(0, 0, 0, 0.45)',
            zIndex: 1200,
          }}
        />
      )}

      {/* Main Sidebar Aside */}
      <Box
        component="aside"
        sx={{
          width: 270,
          flexShrink: 0,
          bgcolor: '#ffffff',
          borderLeft: '1px solid var(--border-subtle, #e4ebe9)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          p: 2.5,
          position: { xs: 'fixed', lg: 'sticky' },
          top: 0,
          bottom: 0,
          zIndex: { xs: 1300, lg: 1 },
          transform: {
            xs: isOpen ? 'translateX(0)' : 'translateX(100%)',
            lg: 'none',
          },
          transition: 'transform 250ms ease-in-out',
        }}
      >
        <Box sx={{ display: 'flex', flexDirection: 'column' }}>
          {/* Logo & Brand */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, pb: 2.5, mb: 2, borderBottom: '1px solid var(--border-subtle, #e4ebe9)' }}>
            <Box
              sx={{
                width: 40,
                height: 40,
                borderRadius: '10px',
                bgcolor: 'primary.main',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 2px 8px rgba(0, 105, 82, 0.25)',
              }}
            >
              <LocalHospitalIcon sx={{ fontSize: 24 }} />
            </Box>
            <Box>
              <Typography sx={{ fontWeight: 800, fontSize: '0.95rem', color: 'text.primary', lineHeight: 1.2 }}>
                مستوصف حياة
              </Typography>
              <Typography sx={{ fontSize: '0.75rem', color: 'primary.main', fontWeight: 600 }}>
                منظومة الرعاية الصحية
              </Typography>
            </Box>
          </Box>

          {/* Branch & Terminal Card */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1.25,
              p: 1.5,
              borderRadius: '10px',
              bgcolor: 'var(--surface-container-low, #e5f8f3)',
              border: '1px solid var(--border-subtle, #e4ebe9)',
              mb: 3,
            }}
          >
            <Box
              sx={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                bgcolor: '#16a36a',
                animation: 'pulse 2s ease-in-out infinite',
                flexShrink: 0,
                '@keyframes pulse': {
                  '0%, 100%': { opacity: 1, transform: 'scale(1)' },
                  '50%': { opacity: 0.4, transform: 'scale(1.2)' },
                },
              }}
            />
            <Box sx={{ minWidth: 0 }}>
              <Typography sx={{ fontSize: '0.785rem', fontWeight: 700, color: 'text.primary', noWrap: true }}>
                {roleConfig.badgeTitle}
              </Typography>
              <Typography sx={{ fontSize: '0.7rem', color: 'text.secondary', noWrap: true }}>
                {roleConfig.badgeDesc}
              </Typography>
            </Box>
          </Box>

          {/* Nav Links */}
          <Box component="nav" sx={{ display: 'flex', flexDirection: 'column', gap: 0.75 }}>
            {roleConfig.links.map((link) => {
              const LinkIcon = link.icon;
              return (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={onCloseMobile}
                  style={({ isActive }) => ({
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '10px 14px',
                    borderRadius: '10px',
                    fontSize: '0.875rem',
                    fontWeight: 600,
                    textDecoration: 'none',
                    color: isActive ? '#006952' : '#3d4944',
                    backgroundColor: isActive ? '#ddf5ee' : 'transparent',
                    transition: 'all 150ms ease',
                  })}
                >
                  <LinkIcon sx={{ fontSize: 20 }} />
                  <span>{link.label}</span>
                </NavLink>
              );
            })}
          </Box>
        </Box>

        {/* Footer: User profile and logout */}
        <Box sx={{ pt: 2, borderTop: '1px solid var(--border-subtle, #e4ebe9)' }}>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              p: 1.25,
              borderRadius: '10px',
              bgcolor: 'var(--surface-container-low, #e5f8f3)',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, minWidth: 0 }}>
              <Box
                sx={{
                  width: 34,
                  height: 34,
                  borderRadius: '50%',
                  bgcolor: 'primary.main',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 700,
                  fontSize: '0.8rem',
                  flexShrink: 0,
                }}
              >
                {roleKey === 'doctor' ? 'ط' : roleKey === 'receptionist' ? 'س' : 'م'}
              </Box>
              <Box sx={{ minWidth: 0 }}>
                <Typography sx={{ fontSize: '0.785rem', fontWeight: 700, noWrap: true, color: 'text.primary' }}>
                  {user?.name || user?.fullName || (roleKey === 'doctor' ? 'د. سارة الكندري' : roleKey === 'receptionist' ? 'نهى العتيبي' : 'طارق السعيد')}
                </Typography>
                <Typography sx={{ fontSize: '0.7rem', color: 'primary.main', fontWeight: 600 }}>
                  {roleKey === 'doctor' ? 'طبيب معالج' : roleKey === 'receptionist' ? 'موظف استقبال' : 'مدير النظام'}
                </Typography>
              </Box>
            </Box>

            <Box
              component="button"
              onClick={() => {
                if (window.confirm('هل أنت متأكد من رغبتك في تسجيل الخروج؟')) {
                  logout();
                }
              }}
              title="تسجيل الخروج"
              sx={{
                border: 'none',
                bgcolor: 'transparent',
                cursor: 'pointer',
                p: 0.5,
                borderRadius: '6px',
                color: '#ba1a1a',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                '&:hover': { bgcolor: 'rgba(186, 26, 26, 0.1)' },
              }}
            >
              <LogoutIcon sx={{ fontSize: 20 }} />
            </Box>
          </Box>
        </Box>
      </Box>
    </>
  );
}
