/**
 * Doctor Daily Appointments Page
 */

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import { NavLink } from 'react-router';

const todayAppointments = [
  { id: 'APT-101', patient: 'محمد عبدالله الشمري', time: '09:00 ص', type: 'كشف دوري للقلب', status: 'مكتمل' },
  { id: 'APT-102', patient: 'فاطمة أحمد السالم', time: '09:30 ص', type: 'متابعة ضغط الدم', status: 'بالعيادة الآن' },
  { id: 'APT-103', patient: 'سعود فيصل العتيبي', time: '10:15 ص', type: 'تخطيط قلب كهربائي', status: 'في الانتظار' },
  { id: 'APT-104', patient: 'نورة خالد الدوسري', time: '11:00 ص', type: 'استشارة قلب تخصصية', status: 'مؤكد' },
];

export default function DoctorAppointmentsPage() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 800, color: 'text.primary' }}>
            جدول مواعيدي اليومية
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
            استعراض المرضى المجدولين اليوم وتفاصيل الحالات السريرية
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', gap: 1 }}>
          <Chip label="العيادة A1 · متصلة بالشبكة" color="success" variant="outlined" sx={{ fontWeight: 700 }} />
        </Box>
      </Box>

      {/* Appointment Cards */}
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {todayAppointments.map((apt) => (
          <Paper
            key={apt.id}
            elevation={0}
            sx={{
              p: 2.5,
              borderRadius: '14px',
              bgcolor: '#ffffff',
              border: '1px solid var(--border-subtle, #e4ebe9)',
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              justifyContent: 'space-between',
              alignItems: { xs: 'flex-start', sm: 'center' },
              gap: 2,
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: '12px',
                  bgcolor: 'var(--surface-container-low, #e5f8f3)',
                  color: 'primary.main',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 800,
                  fontSize: '0.85rem',
                }}
              >
                {apt.time.split(' ')[0]}
              </Box>
              <Box>
                <Typography sx={{ fontWeight: 800, fontSize: '0.95rem', color: 'text.primary' }}>
                  {apt.patient}
                </Typography>
                <Typography sx={{ fontSize: '0.8rem', color: 'text.secondary' }}>
                  {apt.type} · رقم الموعد: {apt.id}
                </Typography>
              </Box>
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, alignSelf: { xs: 'flex-end', sm: 'center' } }}>
              <Chip
                label={apt.status}
                size="small"
                sx={{
                  bgcolor:
                    apt.status === 'بالعيادة الآن'
                      ? '#ddf5ee'
                      : apt.status === 'مكتمل'
                      ? '#e2e8f0'
                      : '#fef3e2',
                  color:
                    apt.status === 'بالعيادة الآن'
                      ? '#006952'
                      : apt.status === 'مكتمل'
                      ? '#475569'
                      : '#f5a524',
                  fontWeight: 700,
                }}
              />

              <Button
                component={NavLink}
                to={`/doctor/appointments/${apt.id}`}
                variant="outlined"
                color="primary"
                size="small"
                sx={{ fontWeight: 700 }}
              >
                فتح السجل والكشف
              </Button>
            </Box>
          </Paper>
        ))}
      </Box>
    </Box>
  );
}
