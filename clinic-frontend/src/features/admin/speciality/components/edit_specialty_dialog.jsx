import { useState, useEffect } from 'react';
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
import Switch from '@mui/material/Switch';
import FormControlLabel from '@mui/material/FormControlLabel';
import CircularProgress from '@mui/material/CircularProgress';
import EditIcon from '@mui/icons-material/Edit';
import CloseIcon from '@mui/icons-material/Close';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

import { useUpdateSpecialty } from '../hooks/useSpecialties';

export function EditSpecialtyDialog({ open, specialty, onClose, onSuccess }) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    isActive: true,
  });
  const [validationError, setValidationError] = useState('');

  const { mutateAsync: updateMutation, isPending, error, reset } = useUpdateSpecialty();

  // Populate form with the current specialty data when dialog opens
  useEffect(() => {
    if (specialty && open) {
      setFormData({
        name: specialty.name || '',
        description: specialty.description || '',
        isActive: specialty.isActive ?? true,
      });
      setValidationError('');
      reset();
    }
  }, [specialty, open, reset]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (validationError) setValidationError('');
    if (error) reset();
  };

  const handleClose = () => {
    if (isPending) return;
    setValidationError('');
    reset();
    if (onClose) onClose();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!specialty?.id) return;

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
      await updateMutation({
        id: specialty.id,
        name: trimmedName,
        description: formData.description.trim() || undefined,
        isActive: formData.isActive,
      });

      setValidationError('');
      reset();

      if (onSuccess) {
        onSuccess(trimmedName);
      }
      if (onClose) {
        onClose();
      }
    } catch {
      // Error handled by mutation state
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
            <EditIcon />
          </Box>
          <Box>
            <Typography sx={{ fontWeight: 800, fontSize: '1.05rem', color: 'text.primary' }}>
              تعديل بيانات التخصص الطبي
            </Typography>
            <Typography sx={{ fontSize: '0.75rem', color: 'text.secondary' }}>
              تحديث تفاصيل التخصص وحالة اعتماده في العيادات
            </Typography>
          </Box>
        </Box>

        <IconButton onClick={handleClose} size="small" aria-label="إغلاق" disabled={isPending}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <Box component="form" onSubmit={handleSubmit}>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2.5, pt: 1.5 }}>
          {/* Server Error Alert */}
          {error && (
            <Alert severity="error">
              {error.message || 'حدث خطأ أثناء تعديل التخصص. يرجى المحاولة مرة أخرى.'}
            </Alert>
          )}

          {/* Validation Alert */}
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
              fullWidth
              slotProps={{ htmlInput: { maxLength: 1000 } }}
              helperText={`${formData.description.length}/1000`}
            />
          </Box>

          {/* Specialty Active Status Switch */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              p: 2,
              borderRadius: '12px',
              bgcolor: 'var(--surface-container-low, #f4fbf8)',
              border: '1px solid var(--border-subtle, #e4ebe9)',
            }}
          >
            <Box>
              <Typography sx={{ fontWeight: 700, fontSize: '0.9rem', color: 'text.primary' }}>
                حالة التخصص بالعيادات
              </Typography>
              <Typography sx={{ fontSize: '0.785rem', color: 'text.secondary', mt: 0.25 }}>
                {formData.isActive
                  ? 'التخصص نشط ومتاح لحجز المواعيد وتوزيع الأطباء'
                  : 'التخصص معلّق مؤقتاً ولا يظهر في الحجوزات الجديدة'}
              </Typography>
            </Box>

            <FormControlLabel
              control={
                <Switch
                  name="isActive"
                  checked={formData.isActive}
                  onChange={handleInputChange}
                  color="primary"
                  disabled={isPending}
                />
              }
              label={formData.isActive ? 'نشط' : 'معلّق'}
              labelPlacement="start"
              sx={{ m: 0, fontWeight: 700 }}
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
            {isPending ? 'جاري الحفظ...' : 'حفظ التعديلات'}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
}

export default EditSpecialtyDialog;
