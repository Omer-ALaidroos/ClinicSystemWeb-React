/**
 * EditReceptionistDialog Component
 * Modal for editing receptionist details and managing active/inactive state.
 * Uses ReceptionistController's PUT /api/receptionists/{id}.
 */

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
import Grid from '@mui/material/Grid';
import EditIcon from '@mui/icons-material/Edit';
import CloseIcon from '@mui/icons-material/Close';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

import {
  useUpdateReceptionist,
  useDeactivateReceptionist,
  useRestoreReceptionist,
} from '../hooks/useReceptionists';

export function EditReceptionistDialog({ open, receptionist, onClose, onSuccess }) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phoneNumber: '',
    isActive: true,
  });
  const [validationError, setValidationError] = useState('');

  const {
    mutateAsync: updateMutation,
    isPending: isUpdating,
    error: updateError,
    reset: resetUpdate,
  } = useUpdateReceptionist();
  const { mutateAsync: deactivateMutation, isPending: isDeactivating } = useDeactivateReceptionist();
  const { mutateAsync: restoreMutation, isPending: isRestoring } = useRestoreReceptionist();

  const isPending = isUpdating || isDeactivating || isRestoring;

  // Initialize form with receptionist data
  useEffect(() => {
    if (receptionist && open) {
      setFormData({
        fullName: receptionist.fullName || '',
        email: receptionist.email || '',
        phoneNumber: receptionist.phoneNumber || '',
        isActive: receptionist.isActive ?? true,
      });
      setValidationError('');
      resetUpdate();
    }
  }, [receptionist, open, resetUpdate]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (validationError) setValidationError('');
    if (updateError) resetUpdate();
  };

  const handleClose = () => {
    if (isPending) return;
    setValidationError('');
    resetUpdate();
    if (onClose) onClose();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!receptionist?.id) return;

    const trimmedFullName = formData.fullName.trim();
    const trimmedEmail = formData.email.trim();

    if (!trimmedFullName) {
      setValidationError('اسم موظف الاستقبال مطلوب.');
      return;
    }
    if (!trimmedEmail) {
      setValidationError('البريد الإلكتروني مطلوب.');
      return;
    }

    try {
      // 1. Update basic profile info
      await updateMutation({
        id: receptionist.id,
        fullName: trimmedFullName,
        email: trimmedEmail,
        phoneNumber: formData.phoneNumber.trim() || undefined,
      });

      // 2. Handle active status transition if changed
      if (formData.isActive !== receptionist.isActive) {
        if (!formData.isActive) {
          await deactivateMutation(receptionist.id);
        } else {
          await restoreMutation(receptionist.id);
        }
      }

      setValidationError('');
      resetUpdate();

      if (onSuccess) onSuccess(trimmedFullName);
      if (onClose) onClose();
    } catch {
      // Error is caught and surfaced in UI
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
            <EditIcon />
          </Box>
          <Box>
            <Typography sx={{ fontWeight: 800, fontSize: '1.05rem', color: 'text.primary' }}>
              تعديل بيانات موظف الاستقبال
            </Typography>
            <Typography sx={{ fontSize: '0.75rem', color: 'text.secondary' }}>
              تحديث بيانات الاتصال وحالة صلاحية الحساب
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
          {updateError && (
            <Alert severity="error">
              {updateError.message || 'حدث خطأ أثناء تعديل البيانات. يرجى المحاولة مرة أخرى.'}
            </Alert>
          )}

          {/* Validation Alert */}
          {validationError && (
            <Alert severity="warning">{validationError}</Alert>
          )}

          <Grid container spacing={2}>
            {/* Full Name */}
            <Grid size={{ xs: 12, sm: 6 }}>
              <Typography component="label" sx={{ display: 'block', fontWeight: 700, fontSize: '0.85rem', mb: 0.75 }}>
                الاسم الكامل <span style={{ color: '#ba1a1a' }}>*</span>
              </Typography>
              <TextField
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                required
                disabled={isPending}
                fullWidth
                size="small"
                slotProps={{ htmlInput: { maxLength: 200 } }}
              />
            </Grid>

            {/* Email */}
            <Grid size={{ xs: 12, sm: 6 }}>
              <Typography component="label" sx={{ display: 'block', fontWeight: 700, fontSize: '0.85rem', mb: 0.75 }}>
                البريد الإلكتروني <span style={{ color: '#ba1a1a' }}>*</span>
              </Typography>
              <TextField
                name="email"
                type="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                disabled={isPending}
                fullWidth
                size="small"
                slotProps={{ htmlInput: { dir: 'ltr' } }}
              />
            </Grid>

            {/* Phone Number */}
            <Grid size={{ xs: 12, sm: 6 }}>
              <Typography component="label" sx={{ display: 'block', fontWeight: 700, fontSize: '0.85rem', mb: 0.75 }}>
                رقم الهاتف / الجوال
              </Typography>
              <TextField
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleInputChange}
                disabled={isPending}
                fullWidth
                size="small"
                slotProps={{ htmlInput: { dir: 'ltr' } }}
              />
            </Grid>
          </Grid>

          {/* Status Switch */}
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
                حالة حساب موظف الاستقبال
              </Typography>
              <Typography sx={{ fontSize: '0.785rem', color: 'text.secondary', mt: 0.25 }}>
                {formData.isActive
                  ? 'الحساب نشط، مصرح له بالعمل على النظام'
                  : 'الحساب معطّل مؤقتاً (إجازة أو إيقاف مؤقت)'}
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
              label={formData.isActive ? 'نشط' : 'معطّل'}
              labelPlacement="start"
              sx={{ m: 0, fontWeight: 700 }}
            />
          </Box>
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 2.5, pt: 1, gap: 1 }}>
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
            sx={{ fontWeight: 700, minWidth: 160, gap: 1, '& .MuiButton-startIcon': { margin: 0 } }}
          >
            {isPending ? 'جاري الحفظ...' : 'حفظ التعديلات'}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
}

export default EditReceptionistDialog;
