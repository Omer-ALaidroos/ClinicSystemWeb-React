/**
 * PaymentDialog Component
 * Collects cash payment for an appointment.
 * Creates invoice via POST /api/invoices/create.
 */

import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import CircularProgress from '@mui/material/CircularProgress';
import CloseIcon from '@mui/icons-material/Close';
import PointOfSaleIcon from '@mui/icons-material/PointOfSale';
import CheckIcon from '@mui/icons-material/Check';

export function PaymentDialog({ open, appointment, onClose, onConfirm, isSubmitting }) {
  if (!appointment) return null;

  const handleConfirm = () => {
    onConfirm({
      appointment,
      amount: appointment.amount,
    });
  };

  return (
    <Dialog
      open={open}
      onClose={isSubmitting ? undefined : onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: '20px',
          p: 1,
        },
      }}
    >
      {/* Header */}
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
            <PointOfSaleIcon />
          </Box>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 800 }}>
              سداد رسوم الكشف الطبي
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              نافذة تحصيل الرسوم بمكتب الاستقبال وإصدار السند
            </Typography>
          </Box>
        </Box>

        <IconButton onClick={onClose} disabled={isSubmitting} size="small">
          <CloseIcon fontSize="small" />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2.5, pt: 2 }}>
        {/* Summary Box */}
        <Box
          sx={{
            p: 2.5,
            borderRadius: '14px',
            bgcolor: '#f8fafc',
            border: '1px solid #e2e8f0',
            display: 'flex',
            flexDirection: 'column',
            gap: 1.25,
          }}
        >
          <Box sx={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
            <Typography sx={{ color: 'text.secondary' }}>اسم المريض:</Typography>
            <Typography sx={{ fontWeight: 700, color: 'text.primary' }}>{appointment.patientName}</Typography>
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
            <Typography sx={{ color: 'text.secondary' }}>رقم الملف الطبي:</Typography>
            <Typography sx={{ fontWeight: 700, color: 'text.primary' }}>#{appointment.fileNo}</Typography>
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
            <Typography sx={{ color: 'text.secondary' }}>الطبيب والعيادة:</Typography>
            <Typography sx={{ fontWeight: 700, color: 'text.primary' }}>
              {appointment.doctorName} ({appointment.specialtyName})
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
            <Typography sx={{ color: 'text.secondary' }}>نوع الخدمة / الكشف:</Typography>
            <Typography sx={{ fontWeight: 700, color: 'text.primary' }}>{appointment.visitType}</Typography>
          </Box>

          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              pt: 1.5,
              mt: 0.5,
              borderTop: '1px dashed #cbd5e1',
            }}
          >
            <Typography sx={{ fontWeight: 700, color: 'text.primary' }}>المبلغ المطلوب تحصيله:</Typography>
            <Typography sx={{ fontWeight: 800, fontSize: '1.25rem', color: 'primary.main' }}>
              {appointment.amount} ر.ي
            </Typography>
          </Box>
        </Box>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2.5, gap: 1.5 }}>
        <Button
          variant="outlined"
          onClick={onClose}
          disabled={isSubmitting}
          sx={{ borderRadius: '10px', fontWeight: 700 }}
        >
          إلغاء
        </Button>

        <Button
          variant="contained"
          color="primary"
          onClick={handleConfirm}
          disabled={isSubmitting}
          startIcon={isSubmitting ? <CircularProgress size={18} color="inherit" /> : <CheckIcon />}
          sx={{
            borderRadius: '10px',
            fontWeight: 800,
            px: 3,
            boxShadow: 'none',
            gap: 1,
          }}
        >
          {isSubmitting ? 'جاري التحصيل...' : 'تأكيد السداد والتحصيل الآن'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
