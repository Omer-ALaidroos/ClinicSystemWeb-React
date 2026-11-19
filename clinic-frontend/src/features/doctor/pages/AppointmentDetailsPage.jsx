/**
 * Doctor Appointment Visit Details & Medical Notes
 */

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import { NavLink, useParams } from 'react-router';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

export default function AppointmentDetailsPage() {
  const { id } = useParams();

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <Button
          component={NavLink}
          to="/doctor/appointments"
          variant="text"
          color="primary"
          startIcon={<ArrowForwardIcon />}
        >
          العودة للمواعيد
        </Button>
        <Typography variant="h5" sx={{ fontWeight: 800, color: 'text.primary' }}>
          سجل الزيارة الطبية · {id || 'APT-102'}
        </Typography>
      </Box>

      {/* Patient Summary Card */}
      <Paper elevation={0} sx={{ p: 2.5, borderRadius: '14px', border: '1px solid var(--border-subtle, #e4ebe9)' }}>
        <Typography sx={{ fontWeight: 700, color: 'primary.main', mb: 1 }}>بيانات المريض</Typography>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' }, gap: 2 }}>
          <Box>
            <Typography variant="caption" color="text.secondary">اسم المريض</Typography>
            <Typography sx={{ fontWeight: 700 }}>فاطمة أحمد السالم</Typography>
          </Box>
          <Box>
            <Typography variant="caption" color="text.secondary">العمر والجنس</Typography>
            <Typography sx={{ fontWeight: 700 }}>45 سنة · أنثى</Typography>
          </Box>
          <Box>
            <Typography variant="caption" color="text.secondary">الملف الطبي</Typography>
            <Typography sx={{ fontWeight: 700 }}>#MRN-88412</Typography>
          </Box>
        </Box>
      </Paper>

      {/* Diagnosis & Prescription Form */}
      <Paper elevation={0} sx={{ p: 3, borderRadius: '14px', border: '1px solid var(--border-subtle, #e4ebe9)' }}>
        <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
          التشخيص والملاحظات السريرية
        </Typography>

        <Box component="form" sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
          <TextField
            label="التشخيص الأولي"
            fullWidth
            defaultValue="ارتفاع ضغط دم أولي مستقر - استجابة إيجابية للعلاج"
          />

          <TextField
            label="الملاحظات والتوصيات الطبية"
            fullWidth
            multiline
            rows={3}
            defaultValue="الاستمرار على الجرعة الحالية (Amlodipine 5mg)، ممارسة رياضة المشي 30 دقيقة يومياً، وتقليل استهلاك الأملاح. موعد مراجعة بعد 3 أشهر."
          />

          <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1.5, mt: 1 }}>
            <Button variant="outlined" color="secondary">
              طباعة الوصفة الطبية
            </Button>
            <Button variant="contained" color="primary">
              اعتماد وإنهاء الزيارة
            </Button>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
}
