/**
 * AddDoctorDialog Component
 * Modal for creating a new doctor user in the system.
 * Uses UserManagementController's POST /api/UserManagement/create-doctor.
 * Speciality selection is dynamically loaded from useSpecialties hook.
 */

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
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import InputAdornment from '@mui/material/InputAdornment';
import Grid from '@mui/material/Grid';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import CloseIcon from '@mui/icons-material/Close';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';

import { useCreateDoctor } from '../hooks/useDoctors';
import { useSpecialties } from '../../speciality/hooks/useSpecialties';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  phoneNumber: '',
  password: '',
  specialtyId: '',
  licenseNumber: '',
  bio: '',
};

export function AddDoctorDialog({ open, onClose, onSuccess }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [showPassword, setShowPassword] = useState(false);
  const [validationError, setValidationError] = useState('');

  const { data: specialtiesData, isLoading: isLoadingSpecialties } = useSpecialties();
  const specialties = specialtiesData?.specialties ?? [];

  const { mutateAsync: createDoctorMutation, isPending, error, reset } = useCreateDoctor();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (validationError) setValidationError('');
    if (error) reset();
  };

  const handleClose = () => {
    if (isPending) return;
    setFormData(INITIAL_FORM);
    setShowPassword(false);
    setValidationError('');
    reset();
    if (onClose) onClose();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const trimmedFullName = formData.fullName.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedPassword = formData.password.trim();
    const trimmedLicense = formData.licenseNumber.trim();

    if (!trimmedFullName) {
      setValidationError('اسم الطبيب الكامل مطلوب.');
      return;
    }
    if (!trimmedEmail) {
      setValidationError('البريد الإلكتروني مطلوب.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setValidationError('يرجى إدخال عنوان بريد إلكتروني صحيح.');
      return;
    }
    if (!trimmedPassword) {
      setValidationError('كلمة المرور مطلوبة لإنشاء حساب الطبيب.');
      return;
    }
    if (trimmedPassword.length < 6) {
      setValidationError('كلمة المرور يجب أن لا تقل عن 6 أحرف/أرقام.');
      return;
    }
    if (!formData.specialtyId) {
      setValidationError('يرجى اختيار التخصص الطبي.');
      return;
    }
    if (!trimmedLicense) {
      setValidationError('رقم الترخيص المهني مطلوب.');
      return;
    }

    try {
      await createDoctorMutation({
        fullName: trimmedFullName,
        email: trimmedEmail,
        phoneNumber: formData.phoneNumber.trim() || undefined,
        password: trimmedPassword,
        specialtyId: formData.specialtyId,
        licenseNumber: trimmedLicense,
        bio: formData.bio.trim() || undefined,
      });

      setFormData(INITIAL_FORM);
      setShowPassword(false);
      setValidationError('');
      reset();

      if (onSuccess) {
        onSuccess(trimmedFullName);
      }
      if (onClose) {
        onClose();
      }
    } catch {
      // Error handled by mutation state `error`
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
            <PersonAddIcon />
          </Box>
          <Box>
            <Typography sx={{ fontWeight: 800, fontSize: '1.05rem', color: 'text.primary' }}>
              إضافة طبيب جديد للكادر
            </Typography>
            <Typography sx={{ fontSize: '0.75rem', color: 'text.secondary' }}>
              إنشاء حساب معتمد جديد للطبيب وربطه بالتخصص السريري وترخيص المزاولة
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
              {error.message || 'حدث خطأ أثناء إضافة الطبيب. يرجى المحاولة مرة أخرى.'}
            </Alert>
          )}

          {/* Validation Error Alert */}
          {validationError && (
            <Alert severity="warning">
              {validationError}
            </Alert>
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
                placeholder="مثال: د. فيصل بن خالد الشمري"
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
                placeholder="dr.faisal@hayatclinic.sa"
                fullWidth
                size="small"
                slotProps={{ htmlInput: { dir: 'ltr' } }}
              />
            </Grid>

            {/* Password */}
            <Grid size={{ xs: 12, sm: 6 }}>
              <Typography component="label" sx={{ display: 'block', fontWeight: 700, fontSize: '0.85rem', mb: 0.75 }}>
                كلمة المرور الأولية للولوج <span style={{ color: '#ba1a1a' }}>*</span>
              </Typography>
              <TextField
                name="password"
                type={showPassword ? 'text' : 'password'}
                value={formData.password}
                onChange={handleInputChange}
                required
                disabled={isPending}
                placeholder="لا تقل عن 6 خانات"
                fullWidth
                size="small"
                slotProps={{
                  htmlInput: { dir: 'ltr' },
                  input: {
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          aria-label="تبديل إظهار كلمة المرور"
                          onClick={() => setShowPassword((prev) => !prev)}
                          edge="end"
                          size="small"
                        >
                          {showPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  },
                }}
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
                placeholder="05XXXXXXXX"
                fullWidth
                size="small"
                slotProps={{ htmlInput: { dir: 'ltr' } }}
              />
            </Grid>

            {/* Specialty Selection */}
            <Grid size={{ xs: 12, sm: 6 }}>
              <Typography component="label" sx={{ display: 'block', fontWeight: 700, fontSize: '0.85rem', mb: 0.75 }}>
                التخصص السريري <span style={{ color: '#ba1a1a' }}>*</span>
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
                رقم ترخيص الهيئة الصحية <span style={{ color: '#ba1a1a' }}>*</span>
              </Typography>
              <TextField
                name="licenseNumber"
                value={formData.licenseNumber}
                onChange={handleInputChange}
                required
                disabled={isPending}
                placeholder="مثال: LIC-SA-94021"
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
                placeholder="اكتب ملخصاً موجزاً عن المؤهلات الطبية، الزمالات، والخبرات السابقة..."
                fullWidth
                slotProps={{ htmlInput: { maxLength: 500 } }}
                helperText={`${formData.bio.length}/500`}
              />
            </Grid>
          </Grid>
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
            {isPending ? 'جاري الاعتماد...' : 'حفظ واعتماد الطبيب'}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
}

export default AddDoctorDialog;
