/**
 * Admin Dashboard Page
 * Medical Clinic Executive Overview & Statistics
 */

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Button from '@mui/material/Button';
import { NavLink } from 'react-router';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import MedicalServicesIcon from '@mui/icons-material/MedicalServices';
import HourglassTopIcon from '@mui/icons-material/HourglassTop';
import EmergencyIcon from '@mui/icons-material/Emergency';
import PersonAddIcon from '@mui/icons-material/PersonAdd';

const statsCards = [
  {
    title: 'إجمالي مواعيد اليوم',
    value: '48',
    sub: 'مكتمل: 32 · متبقي: 16',
    icon: CalendarMonthIcon,
    color: '#006952',
    bg: '#ddf5ee',
  },
  {
    title: 'الأطباء المناوبون',
    value: '12',
    sub: 'في 6 تخصصات سريرية',
    icon: MedicalServicesIcon,
    color: '#0f9f7f',
    bg: '#e5f8f3',
  },
  {
    title: 'المرضى في الانتظار',
    value: '7',
    sub: 'متوسط الانتظار: 14 دقيقة',
    icon: HourglassTopIcon,
    color: '#f5a524',
    bg: '#fef3e2',
  },
  {
    title: 'حالات الطوارئ الموجهة',
    value: '3',
    sub: 'تم التعامل معها فوراً',
    icon: EmergencyIcon,
    color: '#ba1a1a',
    bg: '#ffdad6',
  },
];

export default function AdminDashboardPage() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      {/* Page Header */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          justifyContent: 'space-between',
          alignItems: { xs: 'flex-start', sm: 'center' },
          gap: 2,
        }}
      >
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 800, color: 'text.primary' }}>
            لوحة القيادة والمؤشرات الطبية
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
            متابعة فورية لنشاط المستوصف، المواعيد السريرية، ومناوبات الأطباء
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', gap: 1.5 }}>
          <Button
            component={NavLink}
            to="/admin/doctors"
            variant="contained"
            color="primary"
            startIcon={<PersonAddIcon />}
            sx={{ fontWeight: 700 }}
          >
            إدارة الأطباء
          </Button>
        </Box>
      </Box>

      {/* KPI Stats Grid */}
      <Grid container spacing={2.5}>
        {statsCards.map((stat) => {
          const StatIcon = stat.icon;
          return (
            <Grid key={stat.title} size={{ xs: 12, sm: 6, lg: 3 }}>
              <Paper
                elevation={0}
                sx={{
                  p: 2.5,
                  borderRadius: '16px',
                  bgcolor: '#ffffff',
                  border: '1px solid var(--border-subtle, #e4ebe9)',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.03)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 2,
                }}
              >
                <Box
                  sx={{
                    width: 52,
                    height: 52,
                    borderRadius: '12px',
                    bgcolor: stat.bg,
                    color: stat.color,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <StatIcon sx={{ fontSize: 28 }} />
                </Box>
                <Box>
                  <Typography sx={{ fontSize: '0.8rem', color: 'text.secondary', fontWeight: 600 }}>
                    {stat.title}
                  </Typography>
                  <Typography sx={{ fontSize: '1.6rem', fontWeight: 800, color: 'text.primary', lineHeight: 1.2 }}>
                    {stat.value}
                  </Typography>
                  <Typography sx={{ fontSize: '0.725rem', color: 'text.secondary', mt: 0.25 }}>
                    {stat.sub}
                  </Typography>
                </Box>
              </Paper>
            </Grid>
          );
        })}
      </Grid>

      {/* Active Clinics Section */}
      <Paper
        elevation={0}
        sx={{
          p: 3,
          borderRadius: '16px',
          bgcolor: '#ffffff',
          border: '1px solid var(--border-subtle, #e4ebe9)',
        }}
      >
        <Typography variant="h6" sx={{ fontWeight: 700, mb: 2, color: 'text.primary' }}>
          أقسام العيادات الفعالة حالياً
        </Typography>

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 2 }}>
          {[
            { dept: 'عيادة القلب والأوعية', doctor: 'د. سارة الكندري', room: 'الجناح A1', status: 'تستقبل مريضاً' },
            { dept: 'عيادة الباطنية العامة', doctor: 'د. أحمد الشمري', room: 'الجناح B2', status: 'متاح للحجز' },
            { dept: 'عيادة طب الأطفال', doctor: 'د. مريم السالم', room: 'الجناح C1', status: 'جلسة كشف' },
          ].map((clinic) => (
            <Box
              key={clinic.dept}
              sx={{
                p: 2,
                borderRadius: '12px',
                bgcolor: 'var(--surface-container-low, #e5f8f3)',
                border: '1px solid var(--border-subtle, #e4ebe9)',
              }}
            >
              <Typography sx={{ fontWeight: 700, fontSize: '0.9rem', color: 'primary.main' }}>
                {clinic.dept}
              </Typography>
              <Typography sx={{ fontSize: '0.825rem', fontWeight: 600, color: 'text.primary', mt: 0.5 }}>
                {clinic.doctor}
              </Typography>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 1.5, fontSize: '0.75rem', color: 'text.secondary' }}>
                <span>{clinic.room}</span>
                <span style={{ color: '#006952', fontWeight: 700 }}>● {clinic.status}</span>
              </Box>
            </Box>
          ))}
        </Box>
      </Paper>
    </Box>
  );
}
