/**
 * ChangePasswordDialog Component
 * Modal for changing the doctor's account password via /api/Authentication/change-password.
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
import InputAdornment from '@mui/material/InputAdornment';
import Alert from '@mui/material/Alert';
import CircularProgress from '@mui/material/CircularProgress';
import LockResetIcon from '@mui/icons-material/LockReset';
import CloseIcon from '@mui/icons-material/Close';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';

import { useChangePassword } from '../hooks/useDoctorProfile';

const INITIAL_FORM = {
  currentPassword: '',
  newPassword: '',
  confirmPassword: '',
};

const FIELD_SX = {
  '& .MuiOutlinedInput-root': {
    borderRadius: '12px',
    bgcolor: '#f8faf9',
    '&.Mui-focused': {
      bgcolor: '#ffffff',
    },
  },
};

export function ChangePasswordDialog({ open, userId, onClose, onSuccess }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [validationError, setValidationError] = useState('');

  const {
    mutateAsync: changePasswordMutation,
    isPending,
    error: apiError,
    reset: resetMutation,
  } = useChangePassword();

  useEffect(() => {
    if (open) {
      setFormData(INITIAL_FORM);
      setShowCurrent(false);
      setShowNew(false);
      setShowConfirm(false);
      setValidationError('');
      resetMutation();
    }
  }, [open, resetMutation]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (validationError) setValidationError('');
    if (apiError) resetMutation();
  };

  const handleClose = () => {
    if (isPending) return;
    setValidationError('');
    resetMutation();
    onClose?.();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!userId) {
      setValidationError('تعذر التعرف على معرّف المستخدم.');
      return;
    }

    const { currentPassword, newPassword, confirmPassword } = formData;

    if (!currentPassword || !newPassword || !confirmPassword) {
      setValidationError('يرجى تعبئة جميع الحقول المطلوبة.');
      return;
    }

    if (newPassword.length < 6) {
      setValidationError('كلمة المرور الجديدة يجب أن تكون 6 أحرف على الأقل.');
      return;
    }

    if (newPassword === currentPassword) {
      setValidationError('كلمة المرور الجديدة يجب أن تختلف عن كلمة المرور الحالية.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setValidationError('تأكيد كلمة المرور غير مطابق لكلمة المرور الجديدة.');
      return;
    }

    try {
      await changePasswordMutation({
        userId,
        currentPassword,
        newPassword,
      });
      onSuccess?.();
      onClose?.();
    } catch {
      // Handled via apiError state from useMutation
    }
  };

  const errorMessage = validationError || apiError?.message || '';

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="xs"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: '20px',
          overflow: 'hidden',
          border: '1px solid var(--border-subtle, #e4ebe9)',
        },
      }}
    >
      <DialogTitle
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          px: 3,
          py: 2.25,
          bgcolor: '#f8faf9',
          borderBottom: '1px solid var(--border-subtle, #e4ebe9)',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Box
            sx={{
              width: 42,
              height: 42,
              borderRadius: '12px',
              bgcolor: 'var(--surface-container-low, #e5f8f3)',
              color: 'primary.main',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <LockResetIcon sx={{ fontSize: 22 }} />
          </Box>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 800, fontSize: '1.05rem', lineHeight: 1.3 }}>
              تغيير كلمة المرور
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              تحديث بيانات الدخول لحساب الطبيب
            </Typography>
          </Box>
        </Box>
        <IconButton onClick={handleClose} disabled={isPending} size="small">
          <CloseIcon fontSize="small" />
        </IconButton>
      </DialogTitle>

      <Box component="form" onSubmit={handleSubmit} noValidate>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, px: 3, py: 2.5 }}>
          {errorMessage && (
            <Alert severity="error" sx={{ borderRadius: '12px' }}>
              {errorMessage}
            </Alert>
          )}

          <TextField
            label="كلمة المرور الحالية"
            name="currentPassword"
            type={showCurrent ? 'text' : 'password'}
            value={formData.currentPassword}
            onChange={handleChange}
            disabled={isPending}
            fullWidth
            required
            autoComplete="current-password"
            sx={FIELD_SX}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={() => setShowCurrent((prev) => !prev)}
                    edge="end"
                    size="small"
                    aria-label="إظهار أو إخفاء كلمة المرور الحالية"
                  >
                    {showCurrent ? <VisibilityOffIcon fontSize="small" /> : <VisibilityIcon fontSize="small" />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          <TextField
            label="كلمة المرور الجديدة"
            name="newPassword"
            type={showNew ? 'text' : 'password'}
            value={formData.newPassword}
            onChange={handleChange}
            disabled={isPending}
            fullWidth
            required
            helperText="6 أحرف على الأقل"
            autoComplete="new-password"
            sx={FIELD_SX}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={() => setShowNew((prev) => !prev)}
                    edge="end"
                    size="small"
                    aria-label="إظهار أو إخفاء كلمة المرور الجديدة"
                  >
                    {showNew ? <VisibilityOffIcon fontSize="small" /> : <VisibilityIcon fontSize="small" />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          <TextField
            label="تأكيد كلمة المرور الجديدة"
            name="confirmPassword"
            type={showConfirm ? 'text' : 'password'}
            value={formData.confirmPassword}
            onChange={handleChange}
            disabled={isPending}
            fullWidth
            required
            autoComplete="new-password"
            sx={FIELD_SX}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={() => setShowConfirm((prev) => !prev)}
                    edge="end"
                    size="small"
                    aria-label="إظهار أو إخفاء تأكيد كلمة المرور"
                  >
                    {showConfirm ? <VisibilityOffIcon fontSize="small" /> : <VisibilityIcon fontSize="small" />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />
        </DialogContent>

        <DialogActions
          sx={{
            px: 3,
            py: 2,
            bgcolor: '#f8faf9',
            borderTop: '1px solid var(--border-subtle, #e4ebe9)',
            gap: 1.25,
          }}
        >
          <Button
            onClick={handleClose}
            disabled={isPending}
            variant="outlined"
            sx={{ borderRadius: '12px', px: 2.5, fontWeight: 700 }}
          >
            إلغاء
          </Button>
          <Button
            type="submit"
            disabled={isPending}
            variant="contained"
            disableElevation
            startIcon={isPending ? <CircularProgress size={16} color="inherit" /> : <LockResetIcon />}
            sx={{
              borderRadius: '12px',
              px: 2.5,
              fontWeight: 700,
              gap: 0.75,
              '& .MuiButton-startIcon': { margin: 0 },
            }}
          >
            {isPending ? 'جاري الحفظ...' : 'حفظ كلمة المرور'}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
}
