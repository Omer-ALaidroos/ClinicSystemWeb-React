/**
 * EditDoctorDialog Component
 * Modal for editing doctor details and managing active/inactive state.
 * Uses DoctorController's PUT /api/doctors/{id},
 * and deactivate / restore endpoints for status changes.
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
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import Grid from '@mui/material/Grid';
import EditIcon from '@mui/icons-material/Edit';
import CloseIcon from '@mui/icons-material/Close';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

import {
  useUpdateDoctor,
  useDeactivateDoctor,
  useRestoreDoctor,
} from '../hooks/useDoctors';
import { useSpecialties } from '../../speciality/hooks/useSpecialties';

export function EditDoctorDialog({ open, doctor, onClose, onSuccess }) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phoneNumber: '',
    specialtyId: '',
    licenseNumber: '',
    bio: '',
    isActive: true,
  });
  const [validationError, setValidationError] = useState('');

  const { data: specialtiesData, isLoading: isLoadingSpecialties } = useSpecialties();
  const specialties = specialtiesData?.specialties ?? [];

  const { mutateAsync: updateDoctorMutation, isPending: isUpdating, error: updateError, reset: resetUpdate } = useUpdateDoctor();
  const { mutateAsync: deactivateMutation, isPending: isDeactivating } = useDeactivateDoctor();
  const { mutateAsync: restoreMutation, isPending: isRestoring } = useRestoreDoctor();

  const isPending = isUpdating || isDeactivating || isRestoring;

  // Initialize form with doctor data
  useEffect(() => {
    if (doctor && open) {
      setFormData({
        fullName: doctor.fullName || '',
        email: doctor.email || '',
        phoneNumber: doctor.phoneNumber || '',
        specialtyId: doctor.specialtyId || '',
        licenseNumber: doctor.licenseNumber || '',
        bio: doctor.bio || '',
        isActive: doctor.isActive ?? true,
      });
      setValidationError('');
      resetUpdate();
    }
  }, [doctor, open, resetUpdate]);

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
    if (!doctor?.id) return;

    const trimmedFullName = formData.fullName.trim();
    const trimmedEmail = formData.email.trim();

    if (!trimmedFullName) {
      setValidationError('اسم الطبيب مطلوب.');
      return;
    }

    if (!trimmedEmail) {
      setValidationError('البريد الإلكتروني مطلوب.');
      return;
    }

    try {
      // 1. Update basic profile info
      await updateDoctorMutation({
        id: doctor.id,
        fullName: trimmedFullName,
        email: trimmedEmail,
        phoneNumber: formData.phoneNumber.trim() || undefined,
        specialtyId: formData.specialtyId || undefined,
        licenseNumber: formData.licenseNumber.trim() || undefined,
        bio: formData.bio.trim() || undefined,
      });

      // 2. Handle active status transition if changed
      if (formData.isActive !== doctor.isActive) {
        if (!formData.isActive) {
          await deactivateMutation(doctor.id);
        } else {
          await restoreMutation(doctor.id);
        }
      }

      setValidationError('');
      resetUpdate();

      if (onSuccess) {
        onSuccess(trimmedFullName);
      }
      if (onClose) {
        onClose();
      }
    } catch {
      // Error is caught and surfaced in UI
    }
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="md"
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
              تعديل بيانات الطبيب
            </Typography>
            <Typography sx={{ fontSize: '0.75rem', color: 'text.secondary' }}>
              تحديث بيانات الاتصال، التخصص السريري، وحالة صلاحية الحساب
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
              {updateError.message || 'حدث خطأ أثناء تعديل بيانات الطبيب. يرجى المحاولة مرة أخرى.'}
            </Alert>
          )}

          {/* Validation Alert */}
          {validationError && (
            <Alert severity="warning">
              {validationError}
            </Alert>
          )}

          <Grid container spacing={2}>
            {/* Full Name */}
            <Grid size={{ xs: 12, sm: 6 }}>
              <Typography component="label" sx={{ display: 'block', fontWeight: 700, fontSize: '0.85rem', mb: 0.75 }}>
                اسم الطبيب الكامل <span style={{ color: '#ba1a1a' }}>*</span>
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
                البريد الإلكتروني المهني <span style={{ color: '#ba1a1a' }}>*</span>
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

            {/* Specialty Selection */}
            <Grid size={{ xs: 12, sm: 6 }}>
              <Typography component="label" sx={{ display: 'block', fontWeight: 700, fontSize: '0.85rem', mb: 0.75 }}>
                التخصص السريري
              </Typography>
              <FormControl fullWidth size="small">
                <Select
                  name="specialtyId"
                  value={formData.specialtyId}
                  onChange={handleInputChange}
                  displayEmpty
                  disabled={isPending || isLoadingSpecialties}
                  renderValue={(val) => {
                    if (!val) {
                      return <span style={{ color: '#94a3b8' }}>اختر التخصص الطبي...</span>;
                    }
                    const spec = specialties.find((s) => s.id === val);
                    return spec?.name || val;
                  }}
                >
                  <MenuItem value="" disabled>
                    اختر التخصص الطبي...
                  </MenuItem>
                  {specialties.map((spec) => (
                    <MenuItem key={spec.id} value={spec.id}>
                      {spec.name} {!spec.isActive && '(معلّق)'}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            {/* License Number */}
            <Grid size={{ xs: 12, sm: 6 }}>
              <Typography component="label" sx={{ display: 'block', fontWeight: 700, fontSize: '0.85rem', mb: 0.75 }}>
                رقم ترخيص الهيئة الصحية
              </Typography>
              <TextField
                name="licenseNumber"
                value={formData.licenseNumber}
                onChange={handleInputChange}
                disabled={isPending}
                fullWidth
                size="small"
                slotProps={{ htmlInput: { dir: 'ltr', maxLength: 100 } }}
              />
            </Grid>

            {/* Bio */}
            <Grid size={{ xs: 12 }}>
              <Typography component="label" sx={{ display: 'block', fontWeight: 700, fontSize: '0.85rem', mb: 0.75 }}>
                النبذة المهنية والخبرات السريرية
              </Typography>
              <TextField
                name="bio"
                value={formData.bio}
                onChange={handleInputChange}
                multiline
                rows={3}
                disabled={isPending}
                fullWidth
                slotProps={{ htmlInput: { maxLength: 500 } }}
                helperText={`${formData.bio.length}/500`}
              />
            </Grid>
          </Grid>

          {/* Doctor Status Switch */}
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
                حالة اعتماد وحساب الطبيب
              </Typography>
              <Typography sx={{ fontSize: '0.785rem', color: 'text.secondary', mt: 0.25 }}>
                {formData.isActive
                  ? 'الطبيب نشط، مصرح له باستقبال المرضى وحجز المواعيد'
                  : 'حساب الطبيب معطّل مؤقتاً (إجازة دورية أو إيقاف مؤقت)'}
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

export default EditDoctorDialog;
