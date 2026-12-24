/**
 * DoctorAppointmentDialog
 * Modal dialog displaying appointment summary and clinical/status actions:
 * - Start/Complete consultation (navigates to /doctor/appointments/:id)
 * - Confirm appointment (when SCHEDULED)
 * - Mark No-Show (with confirmation)
 * - Cancel appointment (with confirmation)
 */

import Box from '@mui/material/Box';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import AssignmentIcon from '@mui/icons-material/Assignment';
import PersonIcon from '@mui/icons-material/Person';
import WcIcon from '@mui/icons-material/Wc';
import MedicalServicesIcon from '@mui/icons-material/MedicalServices';
import VisibilityIcon from '@mui/icons-material/Visibility';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import DoneIcon from '@mui/icons-material/Done';
import PersonOffIcon from '@mui/icons-material/PersonOff';
import CancelIcon from '@mui/icons-material/Cancel';
import { useNavigate } from 'react-router';

export function DoctorAppointmentDialog({
  appointment,
  open,
  onClose,
  onConfirm,
  onNoShow,
  onCancel,
  isSubmitting,
}) {
  const navigate = useNavigate();

  if (!appointment) return null;

  const {
    id,
    patientName,
    fileNumber,
    timeFormatted,
    age,
    sexLabel,
    statusLabel,
    statusMeta,
    isPendingScheduled,
    isScheduled,
    isCompleted,
  } = appointment;

  const handleOpenVisit = () => {
    onClose();
    navigate(`/doctor/appointments/${encodeURIComponent(id)}`);
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid var(--border-subtle, #e4ebe9)',
          pb: 1.5,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Box
            sx={{
              width: 40,
              height: 40,
              borderRadius: '10px',
              bgcolor: 'var(--surface-container-low, #e5f8f3)',
              color: 'primary.main',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <AssignmentIcon />
          </Box>
          <Box>
            <Typography sx={{ fontWeight: 800, fontSize: '1.05rem', color: 'text.primary' }}>
              {patientName}
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary', fontFamily: 'monospace' }}>
              #{fileNumber}
            </Typography>
          </Box>
        </Box>
        <IconButton onClick={onClose} size="small" aria-label="إغلاق">
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 2.5 }}>
        {/* Time & Status Summary */}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            p: 1.75,
            borderRadius: '12px',
            bgcolor: '#f8fafc',
            border: '1px solid var(--border-subtle, #e4ebe9)',
          }}
        >
          <Box>
            <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>
              الوقت والفترة
            </Typography>
            <Typography sx={{ fontWeight: 800, fontSize: '1rem', color: 'text.primary' }}>
              {timeFormatted}
            </Typography>
          </Box>
          <Box sx={{ textAlign: 'left' }}>
            <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mb: 0.25 }}>
              الحالة الحالية
            </Typography>
            <Chip
              label={statusLabel}
              size="small"
              sx={{
                bgcolor: statusMeta.bgcolor,
                color: statusMeta.color,
                border: `1px solid ${statusMeta.borderColor}`,
                fontWeight: 700,
              }}
            />
          </Box>
        </Box>

        {/* Patient Demographics */}
        <Box
          sx={{
            display: 'flex',
            gap: 3,
            p: 1.5,
            borderRadius: '10px',
            bgcolor: '#f8fafc',
            border: '1px solid var(--border-subtle, #e4ebe9)',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
            <PersonIcon fontSize="small" color="primary" />
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              العمر: {age} سنة
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
            <WcIcon fontSize="small" color="primary" />
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              الجنس: {sexLabel}
            </Typography>
          </Box>
        </Box>

        {/* Appointment ID */}
        <Typography variant="caption" sx={{ color: 'text.secondary', fontFamily: 'monospace' }}>
          معرف الموعد: {id}
        </Typography>
      </DialogContent>

      <DialogActions
        sx={{
          flexDirection: 'column',
          alignItems: 'stretch',
          gap: 1,
          p: 2.5,
          pt: 1.5,
          borderTop: '1px solid var(--border-subtle, #e4ebe9)',
        }}
      >
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: isScheduled ? '1fr 1fr' : '1fr' }, gap: 1 }}>
          <Button
            variant="contained"
            color="primary"
            startIcon={isScheduled ? <MedicalServicesIcon /> : <VisibilityIcon />}
            disabled={isSubmitting}
            onClick={handleOpenVisit}
            sx={{ gap: 1 }}
          >
            {isScheduled
              ? 'بدء الكشف الطبي'
              : isCompleted
                ? 'عرض تفاصيل الكشف'
                : 'عرض التفاصيل'}
          </Button>

          {isScheduled && (
            <Button
              variant="contained"
              startIcon={<CheckCircleIcon />}
              disabled={isSubmitting}
              onClick={handleOpenVisit}
              sx={{ bgcolor: '#16a34a', '&:hover': { bgcolor: '#15803d' } }}
            >
              إنهاء الكشف (مكتمل)
            </Button>
          )}
        </Box>

        {isScheduled && (
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 1 }}>
            {isPendingScheduled && (
              <Button
                variant="outlined"
                color="primary"
                startIcon={<DoneIcon />}
                disabled={isSubmitting}
                onClick={() => onConfirm(appointment)}
              >
                تأكيد الموعد
              </Button>
            )}
            <Button
              variant="outlined"
              startIcon={<PersonOffIcon />}
              disabled={isSubmitting}
              onClick={() => onNoShow(appointment)}
              sx={{ color: '#ea580c', borderColor: '#fed7aa', '&:hover': { borderColor: '#ea580c' } }}
            >
              لم يحضر
            </Button>
          </Box>
        )}

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: isScheduled ? '1fr 1fr' : '1fr' }, gap: 1 }}>
          {isScheduled && (
            <Button
              variant="outlined"
              color="error"
              startIcon={<CancelIcon />}
              disabled={isSubmitting}
              onClick={() => onCancel(appointment)}
            >
              إلغاء الموعد
            </Button>
          )}
          <Button variant="outlined" color="secondary" disabled={isSubmitting} onClick={onClose}>
            إغلاق النافذة
          </Button>
        </Box>
      </DialogActions>
    </Dialog>
  );
}
