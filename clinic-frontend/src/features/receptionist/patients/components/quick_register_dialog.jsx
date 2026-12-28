/**
 * QuickRegisterDialog Component
 * Modal for quick-registering a patient from reception (no password required).
 * Account is created with RequiresActivation = true for later OTP activation on the mobile app.
 */

import { useEffect, useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import IconButton from '@mui/material/IconButton';
import Alert from '@mui/material/Alert';
import CircularProgress from '@mui/material/CircularProgress';
import Grid from '@mui/material/Grid';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import CloseIcon from '@mui/icons-material/Close';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';

import {
  PATIENT_GENDER_OPTIONS,
  PatientGender,
} from '../api/receptionPatientsApi';
import { useRegisterPatient } from '../hooks/useReceptionPatients';

const todayStr = () => {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

const registerSchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(2, 'الاسم الكامل مطلوب (حرفين على الأقل).')
      .max(200, 'الاسم الكامل يجب ألا يتجاوز 200 حرف.'),
    phoneNumber: z
      .string()
      .trim()
      .min(6, 'رقم الجوال مطلوب.')
      .max(20, 'رقم الجوال يجب ألا يتجاوز 20 خانة.'),
    gender: z.number().int().min(0).max(3),
    birthMode: z.enum(['dob', 'age']),
    dateOfBirth: z.string().optional(),
    age: z.string().optional(),
    email: z
      .string()
      .trim()
      .email('صيغة البريد الإلكتروني غير صحيحة.')
      .or(z.literal(''))
      .optional(),
  })
  .superRefine((val, ctx) => {
    if (val.birthMode === 'dob') {
      if (!val.dateOfBirth) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['dateOfBirth'],
          message: 'يرجى إدخال تاريخ الميلاد.',
        });
      } else if (val.dateOfBirth > todayStr()) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['dateOfBirth'],
          message: 'تاريخ الميلاد لا يمكن أن يكون في المستقبل.',
        });
      }
    } else {
      const parsed = Number(val.age);
      if (val.age === '' || val.age === undefined || Number.isNaN(parsed)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['age'],
          message: 'يرجى إدخال العمر.',
        });
      } else if (!Number.isInteger(parsed) || parsed < 0 || parsed > 150) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['age'],
          message: 'العمر يجب أن يكون بين 0 و 150.',
        });
      }
    }
  });

export function QuickRegisterDialog({
  open,
  initialQuery = '',
  onClose,
  onRegistered,
  onUseSearchInstead,
}) {
  const [conflictPhone, setConflictPhone] = useState('');
  const { mutateAsync: registerMutation, isPending, error, reset: resetMutation } =
    useRegisterPatient();

  const {
    control,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      fullName: '',
      phoneNumber: '',
      gender: PatientGender.MALE,
      birthMode: 'age',
      dateOfBirth: '',
      age: '',
      email: '',
    },
  });

  const birthMode = watch('birthMode');
  const phoneValue = watch('phoneNumber');

  useEffect(() => {
    if (open) {
      const trimmed = initialQuery.trim();
      const looksLikePhone = /^[0-9+\-\s]{4,}$/.test(trimmed);
      reset({
        fullName: looksLikePhone ? '' : trimmed,
        phoneNumber: looksLikePhone ? trimmed : '',
        gender: PatientGender.MALE,
        birthMode: 'age',
        dateOfBirth: '',
        age: '',
        email: '',
      });
      setConflictPhone('');
      resetMutation();
    }
  }, [open, initialQuery, reset, resetMutation]);

  const handleClose = () => {
    if (isPending) return;
    resetMutation();
    setConflictPhone('');
    onClose?.();
  };

  const onSubmit = async (values) => {
    setConflictPhone('');
    try {
      const createdPatient = await registerMutation({
        fullName: values.fullName,
        phoneNumber: values.phoneNumber,
        gender: values.gender,
        dateOfBirth: values.birthMode === 'dob' ? values.dateOfBirth : null,
        age: values.birthMode === 'age' ? Number(values.age) : null,
        email: values.email || null,
      });
      onRegistered?.(createdPatient);
      handleClose();
    } catch (err) {
      if (err?.status === 409) {
        setConflictPhone(values.phoneNumber);
      }
    }
  };

  const isConflict = error?.status === 409;

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      fullWidth
      maxWidth="sm"
      PaperProps={{ sx: { borderRadius: '18px' } }}
    >
      <DialogTitle
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          pb: 1.5,
          borderBottom: '1px solid var(--border-subtle, #e4ebe9)',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
          <Box
            sx={{
              width: 38,
              height: 38,
              borderRadius: '10px',
              bgcolor: '#ddf5ee',
              color: '#006952',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <PersonAddIcon />
          </Box>
          <Box>
            <Typography sx={{ fontWeight: 800, fontSize: '1.05rem', color: 'text.primary' }}>
              تسجيل مريض جديد (سريع)
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              يُنشأ الملف بدون كلمة مرور، ويفعّل المريض حسابه لاحقاً من التطبيق عبر OTP
            </Typography>
          </Box>
        </Box>
        <IconButton onClick={handleClose} disabled={isPending} size="small">
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <DialogContent sx={{ pt: 2.5, display: 'flex', flexDirection: 'column', gap: 2 }}>
          {error && (
            <Alert
              severity={isConflict ? 'warning' : 'error'}
              sx={{ borderRadius: '10px' }}
              action={
                isConflict && onUseSearchInstead ? (
                  <Button
                    color="inherit"
                    size="small"
                    sx={{ fontWeight: 700 }}
                    onClick={() => {
                      const targetQuery = conflictPhone || phoneValue;
                      handleClose();
                      onUseSearchInstead(targetQuery);
                    }}
                  >
                    ابحث عنه
                  </Button>
                ) : null
              }
            >
              {isConflict
                ? 'رقم الجوال أو البريد الإلكتروني مسجل مسبقاً في النظام. يرجى البحث عن المريض واختياره بدلاً من إعادة التسجيل.'
                : error.message || 'تعذر تسجيل المريض.'}
            </Alert>
          )}

          <Grid container spacing={2}>
            <Grid size={{ xs: 12, sm: 6 }}>
              <Controller
                name="fullName"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="الاسم الكامل *"
                    placeholder="مثال: أحمد علي محمد"
                    fullWidth
                    error={Boolean(errors.fullName)}
                    helperText={errors.fullName?.message}
                    disabled={isPending}
                  />
                )}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <Controller
                name="phoneNumber"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="رقم الجوال *"
                    placeholder="0501234567"
                    fullWidth
                    inputProps={{ dir: 'ltr' }}
                    error={Boolean(errors.phoneNumber)}
                    helperText={errors.phoneNumber?.message}
                    disabled={isPending}
                  />
                )}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <Controller
                name="gender"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    select
                    label="الجنس *"
                    fullWidth
                    error={Boolean(errors.gender)}
                    helperText={errors.gender?.message}
                    disabled={isPending}
                    onChange={(e) => field.onChange(Number(e.target.value))}
                  >
                    {PATIENT_GENDER_OPTIONS.map((opt) => (
                      <MenuItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </MenuItem>
                    ))}
                  </TextField>
                )}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <Controller
                name="email"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="البريد الإلكتروني (اختياري)"
                    placeholder="patient@example.com"
                    fullWidth
                    inputProps={{ dir: 'ltr' }}
                    error={Boolean(errors.email)}
                    helperText={errors.email?.message}
                    disabled={isPending}
                  />
                )}
              />
            </Grid>

            <Grid size={{ xs: 12 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1, flexWrap: 'wrap', gap: 1 }}>
                <Typography variant="body2" sx={{ fontWeight: 700, color: 'text.primary' }}>
                  العمر أو تاريخ الميلاد *
                </Typography>
                <ToggleButtonGroup
                  size="small"
                  exclusive
                  value={birthMode}
                  onChange={(_, val) => {
                    if (val) setValue('birthMode', val);
                  }}
                  disabled={isPending}
                >
                  <ToggleButton value="age" sx={{ fontWeight: 700, px: 2 }}>
                    إدخال العمر
                  </ToggleButton>
                  <ToggleButton value="dob" sx={{ fontWeight: 700, px: 2 }}>
                    تاريخ الميلاد
                  </ToggleButton>
                </ToggleButtonGroup>
              </Box>

              {birthMode === 'age' ? (
                <Controller
                  name="age"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      type="number"
                      label="العمر (بالسنوات) *"
                      placeholder="مثال: 30"
                      fullWidth
                      inputProps={{ min: 0, max: 150 }}
                      error={Boolean(errors.age)}
                      helperText={errors.age?.message}
                      disabled={isPending}
                    />
                  )}
                />
              ) : (
                <Controller
                  name="dateOfBirth"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      type="date"
                      label="تاريخ الميلاد *"
                      fullWidth
                      InputLabelProps={{ shrink: true }}
                      inputProps={{ max: todayStr() }}
                      error={Boolean(errors.dateOfBirth)}
                      helperText={errors.dateOfBirth?.message}
                      disabled={isPending}
                    />
                  )}
                />
              )}
            </Grid>
          </Grid>

          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              p: 1.5,
              borderRadius: '10px',
              bgcolor: '#f0fdf4',
              border: '1px solid #bbf7d0',
            }}
          >
            <InfoOutlinedIcon sx={{ color: '#006952', fontSize: 20, flexShrink: 0 }} />
            <Typography variant="caption" sx={{ color: '#065f46', fontWeight: 600 }}>
              بعد التسجيل، يمكن للمريض تفعيل حسابه في تطبيق الموبايل باستخدام رقم الجوال المسجل.
            </Typography>
          </Box>
        </DialogContent>

        <DialogActions
          sx={{
            px: 3,
            py: 2,
            borderTop: '1px solid var(--border-subtle, #e4ebe9)',
            gap: 1,
          }}
        >
          <Button onClick={handleClose} disabled={isPending} color="inherit" sx={{ fontWeight: 700 }}>
            إلغاء
          </Button>
          <Button
            type="submit"
            variant="contained"
            color="primary"
            disabled={isPending}
            startIcon={isPending ? <CircularProgress size={16} color="inherit" /> : <PersonAddIcon />}
            sx={{ fontWeight: 700, px: 3 }}
          >
            {isPending ? 'جاري التسجيل...' : 'تسجيل واختيار المريض'}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
}
