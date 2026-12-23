/**
 * CompleteVisitDialog
 * Confirmation modal before submitting medical record & completing the appointment.
 */

import Box from '@mui/material/Box';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import VerifiedIcon from '@mui/icons-material/Verified';
import CheckIcon from '@mui/icons-material/Check';

export function CompleteVisitDialog({
  open,
  onClose,
  onConfirm,
  patientName,
  fileNumber,
  medicationsCount,
  isSubmitting,
}) {
  return (
    <Dialog open={open} onClose={isSubmitting ? undefined : onClose} maxWidth="xs" fullWidth>
      <DialogTitle
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          pb: 1,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Box
            sx={{
              width: 42,
              height: 42,
              borderRadius: '10px',
              bgcolor: 'var(--surface-container-low, #e5f8f3)',
              color: 'primary.main',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <VerifiedIcon />
          </Box>
          <Box>
            <Typography sx={{ fontWeight: 800, fontSize: '1.05rem', color: 'text.primary' }}>
              تأكيد إنهاء واعتماد الكشف
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              ملف المريض: {patientName} (#{fileNumber})
            </Typography>
          </Box>
        </Box>
        <IconButton onClick={onClose} size="small" disabled={isSubmitting} aria-label="إغلاق">
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ pt: 1 }}>
        <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.7 }}>
          هل أنت متأكد من إنهاء واعتماد الزيارة الطبية؟ سيتم حفظ الأعراض والتشخيص والخطة العلاجية
          {medicationsCount > 0 ? ` مع وصفة طبية تحتوي على ${medicationsCount} دواء` : ''}, وتحديث حالة الموعد إلى{' '}
          <Box component="strong" sx={{ color: 'primary.main' }}>
            &quot;مكتمل&quot;
          </Box>
          .
        </Typography>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
        <Button variant="outlined" color="secondary" onClick={onClose} disabled={isSubmitting}>
          متابعة التعديل
        </Button>
        <Button
          variant="contained"
          color="primary"
          onClick={onConfirm}
          disabled={isSubmitting}
          startIcon={<CheckIcon />}
          sx={{ gap: 1.5, fontWeight: 700 }}
        >
          {isSubmitting ? 'جارٍ الاعتماد...' : 'نعم، تأكيد الاعتماد'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
