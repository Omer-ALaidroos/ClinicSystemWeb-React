/**
 * AddReceptionistDialog Component
 * Modal for creating a new receptionist user in the system.
 * Uses UserManagementController's POST /api/UserManagement/create-receptionist.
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
import InputAdornment from '@mui/material/InputAdornment';
import Grid from '@mui/material/Grid';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import CloseIcon from '@mui/icons-material/Close';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';

import { useCreateReceptionist } from '../hooks/useReceptionists';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  phoneNumber: '',
  password: '',
};

export function AddReceptionistDialog({ open, onClose, onSuccess }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [showPassword, setShowPassword] = useState(false);
  const [validationError, setValidationError] = useState('');

  const { mutateAsync: createMutation, isPending, error, reset } = useCreateReceptionist();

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

    if (!trimmedFullName) {
      setValidationError('الاسم الكامل لموظف الاستقبال مطلوب.');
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
      setValidationError('كلمة المرور مطلوبة لإنشاء الحساب.');
      return;
    }
    if (trimmedPassword.length < 6) {
      setValidationError('كلمة المرور يجب أن لا تقل عن 6 أحرف.');
      return;
    }

    try {
      await createMutation({
        fullName: trimmedFullName,
        email: trimmedEmail,
        phoneNumber: formData.phoneNumber.trim() || undefined,
        password: trimmedPassword,
      });

      setFormData(INITIAL_FORM);
      setShowPassword(false);
      setValidationError('');
      reset();

      if (onSuccess) onSuccess(trimmedFullName);
      if (onClose) onClose();
    } catch {
      // Error handled by mutation state `error`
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
            <PersonAddIcon />
          </Box>
          <Box>
            <Typography sx={{ fontWeight: 800, fontSize: '1.05rem', color: 'text.primary' }}>
              إضافة موظف استقبال جديد
            </Typography>
            <Typography sx={{ fontSize: '0.75rem', color: 'text.secondary' }}>
              إنشاء حساب جديد لموظف الاستقبال في النظام
            </Typography>
          </Box>
        </Box>

        <IconButton onClick={handleClose} size="small" aria-label="إغلاق" disabled={isPending}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <Box component="form" onSubmit={handleSubmit}>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2.5, pt: 1.5 }}>
          {/* Server / Network Error */}
          {error && (
            <Alert severity="error">
              {error.message || 'حدث خطأ أثناء إضافة الموظف. يرجى المحاولة مرة أخرى.'}
            </Alert>
          )}

          {/* Validation Error */}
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
                placeholder="مثال: سارة بنت محمد الأحمدي"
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
                placeholder="reception@hayatclinic.sa"
                fullWidth
                size="small"
                slotProps={{ htmlInput: { dir: 'ltr' } }}
              />
            </Grid>

            {/* Password */}
            <Grid size={{ xs: 12, sm: 6 }}>
              <Typography component="label" sx={{ display: 'block', fontWeight: 700, fontSize: '0.85rem', mb: 0.75 }}>
                كلمة المرور الأولية <span style={{ color: '#ba1a1a' }}>*</span>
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
            {isPending ? 'جاري الإضافة...' : 'حفظ واعتماد الموظف'}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
}

export default AddReceptionistDialog;
