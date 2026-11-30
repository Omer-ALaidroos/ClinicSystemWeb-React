/**
 * AppointmentDetailsDialog Component
 * Full overview dialog of appointment and patient file.
 */

import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Chip from '@mui/material/Chip';
import CloseIcon from '@mui/icons-material/Close';
import BadgeIcon from '@mui/icons-material/Badge';
import PhoneIcon from '@mui/icons-material/Phone';

export function AppointmentDetailsDialog({ open, appointment, onClose }) {
  if (!appointment) return null;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: '20px',
          p: 1,
        },
      }}
    >
      <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', pb: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Box
            sx={{
              width: 44,
              height: 44,
              borderRadius: '12px',
              bgcolor: 'var(--surface-container-low, #e5f8f3)',
              color: 'primary.main',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <BadgeIcon />
          </Box>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 800 }}>
              ملخص بطاقة الحجز والاستقبال
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              بيانات الموعد الطبي الكاملة وسجل الحضور
            </Typography>
          </Box>
        </Box>

        <IconButton onClick={onClose} size="small">
          <CloseIcon fontSize="small" />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ pt: 2 }}>
        <Box
          sx={{
            p: 2.5,
            borderRadius: '14px',
            bgcolor: '#f8fafc',
            border: '1px solid #e2e8f0',
            display: 'flex',
            flexDirection: 'column',
            gap: 1.5,
          }}
        >
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Typography sx={{ color: 'text.secondary' }}>المريض:</Typography>
            <Typography sx={{ fontWeight: 800 }}>{appointment.patientName}</Typography>
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Typography sx={{ color: 'text.secondary' }}>رقم الملف الطبي:</Typography>
            <Typography sx={{ fontWeight: 700 }}>#{appointment.fileNo}</Typography>
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography sx={{ color: 'text.secondary' }}>رقم الجوال:</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <PhoneIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
              <Typography sx={{ fontWeight: 700, direction: 'ltr' }}>{appointment.phone}</Typography>
            </Box>
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Typography sx={{ color: 'text.secondary' }}>الطبيب المعالج:</Typography>
            <Typography sx={{ fontWeight: 700 }}>{appointment.doctorName}</Typography>
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Typography sx={{ color: 'text.secondary' }}>التخصص الطبي:</Typography>
            <Typography sx={{ fontWeight: 700, color: 'primary.main' }}>{appointment.specialtyName}</Typography>
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Typography sx={{ color: 'text.secondary' }}>توقيت الموعد:</Typography>
            <Typography sx={{ fontWeight: 800, color: 'primary.main' }}>
              {appointment.timeStart} - {appointment.timeEnd}
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Typography sx={{ color: 'text.secondary' }}>نوع الزيارة:</Typography>
            <Typography sx={{ fontWeight: 700 }}>{appointment.visitType}</Typography>
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography sx={{ color: 'text.secondary' }}>حالة الحضور:</Typography>
            <Chip label={appointment.statusText} size="small" sx={{ fontWeight: 700 }} />
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography sx={{ color: 'text.secondary' }}>حالة السداد:</Typography>
            <Chip
              label={appointment.isPaid ? 'تم السداد' : 'غير مسدد'}
              size="small"
              color={appointment.isPaid ? 'success' : 'warning'}
              sx={{ fontWeight: 700 }}
            />
          </Box>
        </Box>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2.5 }}>
        <Button variant="contained" color="primary" onClick={onClose} sx={{ borderRadius: '10px', fontWeight: 700 }}>
          إغلاق النافذة
        </Button>
      </DialogActions>
    </Dialog>
  );
}
