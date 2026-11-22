import { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import TextField from '@mui/material/TextField';
import IconButton from '@mui/material/IconButton';
import Alert from '@mui/material/Alert';
import CircularProgress from '@mui/material/CircularProgress';
import MedicalServicesIcon from '@mui/icons-material/MedicalServices';
import CloseIcon from '@mui/icons-material/Close';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

import { useCreateSpecialty } from '../hooks/useSpecialties';

export function AddSpecialtyDialog({ open, onClose, onSuccess }) {
  const [formData, setFormData] = useState({ name: '', description: '' });
  const [validationError, setValidationError] = useState('');

  const { mutateAsync: createSpecialtyMutation, isPending, error, reset } = useCreateSpecialty();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (validationError) setValidationError('');
    if (error) reset();
  };

  const handleClose = () => {
    if (isPending) return; // Prevent closing while request is in-flight
    setFormData({ name: '', description: '' });
    setValidationError('');
    reset();
    if (onClose) onClose();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const trimmedName = formData.name.trim();
    if (!trimmedName) {
      setValidationError('اسم التخصص الطبي مطلوب.');
      return;
    }

    if (trimmedName.length > 200) {
      setValidationError('اسم التخصص يجب ألا يتجاوز 200 حرف.');
      return;
    }

    if (formData.description && formData.description.length > 1000) {
      setValidationError('وصف التخصص يجب ألا يتجاوز 1000 حرف.');
      return;
    }

    try {
      await createSpecialtyMutation({
        name: trimmedName,
        description: formData.description.trim() || undefined,
      });

      setFormData({ name: '', description: '' });
      setValidationError('');
      reset();

      if (onSuccess) {
        onSuccess(trimmedName);
      }
      if (onClose) {
        onClose();
      }
    } catch {
      // Error is captured in mutation state `error`
    }
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: '16px',
          p: 1,
          direction: 'rtl',
        },
      }}
    >
      <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', pb: 1 }}>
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
            <MedicalServicesIcon />
          </Box>
          <Box>
            <Typography sx={{ fontWeight: 800, fontSize: '1.05rem', color: 'text.primary' }}>
              إضافة تخصص طبي جديد
            </Typography>
            <Typography sx={{ fontSize: '0.75rem', color: 'text.secondary' }}>
              أدخل بيانات التخصص الطبي واعتماده في العيادات
            </Typography>
          </Box>
        </Box>

        <IconButton onClick={handleClose} size="small" aria-label="إغلاق" disabled={isPending}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <Box component="form" onSubmit={handleSubmit}>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2.5, pt: 1.5 }}>
          {/* Server / Network Error Alert */}
          {error && (
            <Alert severity="error">
              {error.message || 'حدث خطأ أثناء إضافة التخصص. يرجى المحاولة مرة أخرى.'}
            </Alert>
          )}

          {/* Validation Error Alert */}
          {validationError && (
            <Alert severity="warning">
              {validationError}
            </Alert>
          )}

          <Box>
            <Typography component="label" sx={{ display: 'block', fontWeight: 700, fontSize: '0.85rem', mb: 0.75 }}>
              اسم التخصص الطبي <span style={{ color: '#ba1a1a' }}>*</span>
            </Typography>
            <TextField
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required
              disabled={isPending}
              placeholder="مثال: طب وجراحة الأنف والأذن والحنجرة"
              fullWidth
              slotProps={{ htmlInput: { maxLength: 200 } }}
              helperText={`${formData.name.length}/200`}
            />
          </Box>

          <Box>
            <Typography component="label" sx={{ display: 'block', fontWeight: 700, fontSize: '0.85rem', mb: 0.75 }}>
              وصف التخصص ونطاق الرعاية السريرية
            </Typography>
            <TextField
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              multiline
              rows={3}
              disabled={isPending}
              placeholder="اكتب ملخصاً موجزاً عن الخدمات السريرية ونوعية الحالات المشمولة..."
              fullWidth
              slotProps={{ htmlInput: { maxLength: 1000 } }}
              helperText={`${formData.description.length}/1000`}
            />
          </Box>
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 2, pt: 1, gap: 1 }}>
          <Button
            onClick={handleClose}
            variant="outlined"
            color="secondary"
            disabled={isPending}
            sx={{ fontWeight: 600 }}
          >
            إلغاء
          </Button>
          <Button
            type="submit"
            variant="contained"
            color="primary"
            disabled={isPending}
            startIcon={
              isPending ? (
                <CircularProgress size={18} color="inherit" />
              ) : (
                <CheckCircleIcon sx={{ fontSize: 18 }} />
              )
            }
            sx={{ fontWeight: 700, minWidth: 150,gap: 1, '& .MuiButton-startIcon': { margin: 0 } }}
          >
            {isPending ? 'جاري الحفظ...' : 'حفظ واعتماد التخصص'}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
}

export default AddSpecialtyDialog;
