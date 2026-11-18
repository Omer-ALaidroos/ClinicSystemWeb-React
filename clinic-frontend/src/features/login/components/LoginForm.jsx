/**
 * LoginForm — Email/password form with Zod validation.
 * Includes password visibility toggle, loading state, and submit button.
 */

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';
import Typography from '@mui/material/Typography';
import CircularProgress from '@mui/material/CircularProgress';
import { ROLE_CONFIG } from '../../../constants/roles';

// Zod validation schema
const loginSchema = z.object({
  email: z
    .string()
    .min(1, 'يرجى إدخال عنوان البريد الإلكتروني.')
    .email('يرجى إدخال بريد إلكتروني بصيغة صحيحة.'),
  password: z.string().min(1, 'يرجى إدخال كلمة المرور.'),
});

export default function LoginForm({
  selectedRole,
  onSubmit,
  isLoading,
  isSuccess,
  onInputChange,
}) {
  const [showPassword, setShowPassword] = useState(false);

  const currentRoleConfig = ROLE_CONFIG.find((r) => r.key === selectedRole);
  const emailPlaceholder = currentRoleConfig?.placeholder || 'admin.tariq@hayatclinic.org';

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  const handleFormSubmit = (data) => {
    onSubmit(data);
  };

  // Determine button state
  let buttonContent;
  if (isSuccess) {
    buttonContent = (
      <>
        <span className="material-symbols-outlined" style={{ fontSize: 20 }}>
          check_circle
        </span>
        <span>تم تسجيل الدخول بنجاح! جاري التوجيه...</span>
      </>
    );
  } else if (isLoading) {
    buttonContent = (
      <>
        <CircularProgress size={18} sx={{ color: '#fff' }} />
        <span>جاري التحقق وتسجيل الدخول...</span>
      </>
    );
  } else {
    buttonContent = (
      <>
        <span>تسجيل الدخول إلى مساحة العمل الطبية</span>
        <span className="material-symbols-outlined" style={{ fontSize: 20 }}>
          arrow_back
        </span>
      </>
    );
  }

  return (
    <Box
      component="form"
      onSubmit={handleSubmit(handleFormSubmit)}
      noValidate
      sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}
    >
      {/* Email Field */}
      <Box>
        <Typography
          component="label"
          htmlFor="email"
          sx={{ fontSize: '0.875rem', fontWeight: 700, color: 'text.primary', mb: 0.5, display: 'block' }}
        >
          البريد الإلكتروني
        </Typography>
        <TextField
          id="email"
          type="email"
          placeholder={emailPlaceholder}
          autoComplete="email"
          disabled={isLoading}
          error={!!errors.email}
          helperText={errors.email?.message}
          {...register('email', {
            onChange: onInputChange,
          })}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <span
                    className="material-symbols-outlined"
                    style={{ fontSize: 20, color: '#6d7a74' }}
                  >
                    alternate_email
                  </span>
                </InputAdornment>
              ),
              sx: {
                direction: 'ltr',
                textAlign: 'left',
              },
            },
          }}
        />
      </Box>

      {/* Password Field */}
      <Box>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            mb: 0.5,
          }}
        >
          <Typography
            component="label"
            htmlFor="password"
            sx={{ fontSize: '0.875rem', fontWeight: 700, color: 'text.primary' }}
          >
            كلمة مرور أمان الحساب
          </Typography>
          <Typography
            component="a"
            href="#reset"
            sx={{
              fontSize: '0.75rem',
              fontWeight: 600,
              color: 'primary.main',
              textDecoration: 'none',
              '&:hover': { textDecoration: 'underline' },
            }}
          >
            نسيت كلمة المرور؟
          </Typography>
        </Box>
        <TextField
          id="password"
          type={showPassword ? 'text' : 'password'}
          placeholder="أدخل كلمة المرور"
          autoComplete="current-password"
          disabled={isLoading}
          error={!!errors.password}
          helperText={errors.password?.message}
          {...register('password', {
            onChange: onInputChange,
          })}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <span
                    className="material-symbols-outlined"
                    style={{ fontSize: 20, color: '#6d7a74' }}
                  >
                    lock
                  </span>
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={() => setShowPassword(!showPassword)}
                    edge="end"
                    aria-label={showPassword ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'}
                    size="small"
                  >
                    <span
                      className="material-symbols-outlined"
                      style={{ fontSize: 20, color: '#6d7a74' }}
                    >
                      {showPassword ? 'visibility_off' : 'visibility'}
                    </span>
                  </IconButton>
                </InputAdornment>
              ),
              sx: {
                direction: 'ltr',
                textAlign: 'left',
              },
            },
          }}
        />
      </Box>

      {/* Submit Button */}
      <Button
        type="submit"
        variant="contained"
        color="primary"
        fullWidth
        disabled={isLoading || isSuccess}
        sx={{
          height: 48,
          mt: 3,
          gap: 1,
          fontSize: '0.9375rem',
          opacity: isLoading || isSuccess ? 0.72 : 1,
        }}
      >
        {buttonContent}
      </Button>
    </Box>
  );
}
