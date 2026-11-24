/**
 * ScheduleFormDialog Component
 * Modal for creating or editing a single working day / shift in doctor's schedule.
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
import CircularProgress from '@mui/material/CircularProgress';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import FormControlLabel from '@mui/material/FormControlLabel';
import Switch from '@mui/material/Switch';
import Grid from '@mui/material/Grid';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import CloseIcon from '@mui/icons-material/Close';

export const DAYS_OF_WEEK = [
  { value: 0, label: 'الأحد' },
  { value: 1, label: 'الإثنين' },
  { value: 2, label: 'الثلاثاء' },
  { value: 3, label: 'الأربعاء' },
  { value: 4, label: 'الخميس' },
  { value: 5, label: 'الجمعة' },
  { value: 6, label: 'السبت' },
];

export const SLOT_DURATIONS = [
  { value: 10, label: '10 دقائق' },
  { value: 15, label: '15 دقيقة' },
  { value: 20, label: '20 دقيقة (الافتراضي)' },
  { value: 30, label: '30 دقيقة' },
  { value: 45, label: '45 دقيقة' },
  { value: 60, label: '60 دقيقة (ساعة)' },
];

/**
 * Trims TimeSpan string like "08:00:00" to "08:00" for type="time" inputs.
 */
function toTimeInputFormat(timeVal) {
  if (!timeVal) return '';
  const parts = String(timeVal).trim().split(':');
  if (parts.length >= 2) {
    return `${parts[0].padStart(2, '0')}:${parts[1].padStart(2, '0')}`;
  }
  return timeVal;
}

const INITIAL_FORM = {
  dayOfWeek: 0,
  startTime: '08:00',
  endTime: '14:00',
  slotDuration: 20,
  isActive: true,
};

export function ScheduleFormDialog({
  open,
  doctorId,
  schedule = null,
  onClose,
  onSubmit,
  isPending = false,
}) {
  const isEdit = Boolean(schedule?.id);
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [validationError, setValidationError] = useState('');

  useEffect(() => {
    if (schedule) {
      setFormData({
        dayOfWeek: Number(schedule.dayOfWeek ?? schedule.DayOfWeek ?? 0),
        startTime: toTimeInputFormat(schedule.startTime ?? schedule.StartTime ?? '08:00'),
        endTime: toTimeInputFormat(schedule.endTime ?? schedule.EndTime ?? '14:00'),
        slotDuration: Number(schedule.slotDuration ?? schedule.SlotDuration ?? 20),
        isActive: schedule.isActive !== undefined ? Boolean(schedule.isActive) : true,
      });
    } else {
      setFormData(INITIAL_FORM);
    }
    setValidationError('');
  }, [schedule, open]);

  const handleChange = (e) => {
    const { name, value, checked, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (validationError) setValidationError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.dayOfWeek === '' || formData.dayOfWeek === null || formData.dayOfWeek === undefined) {
      setValidationError('يرجى تحديد يوم العمل.');
      return;
    }
    if (!formData.startTime) {
      setValidationError('يرجى تحديد وقت بدء الدوام.');
      return;
    }
    if (!formData.endTime) {
      setValidationError('يرجى تحديد وقت انتهاء الدوام.');
      return;
    }
    if (formData.startTime >= formData.endTime) {
      setValidationError('وقت بدء الدوام يجب أن يكون قبل وقت الانتهاء.');
      return;
    }
    if (!formData.slotDuration || Number(formData.slotDuration) <= 0) {
      setValidationError('يرجى اختيار مدة كشف صالحة.');
      return;
    }

    onSubmit?.({
      dayOfWeek: Number(formData.dayOfWeek),
      startTime: formData.startTime,
      endTime: formData.endTime,
      slotDuration: Number(formData.slotDuration),
      isActive: Boolean(formData.isActive),
    });
  };

  return (
    <Dialog
      open={open}
      onClose={isPending ? undefined : onClose}
      maxWidth="xs"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: '16px',
          boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
          overflow: 'hidden',
        },
      }}
    >
      <form onSubmit={handleSubmit} noValidate>
        {/* Header */}
        <DialogTitle
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            bgcolor: 'var(--surface-container-low, #e5f8f3)',
            p: 2.5,
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Box
              sx={{
                width: 40,
                height: 40,
                borderRadius: '10px',
                bgcolor: 'primary.main',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <CalendarMonthIcon sx={{ fontSize: 22 }} />
            </Box>
            <Box>
              <Typography variant="subtitle1" sx={{ fontWeight: 800, color: 'text.primary', lineHeight: 1.2 }}>
                {isEdit ? 'تعديل يوم في الجدول' : 'إضافة يوم عمل جديد'}
              </Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                {isEdit ? 'تحديث أوقات الدوام ومدة المعاينة' : 'تحديد أوقات عمل الطبيب خلال الأسبوع'}
              </Typography>
            </Box>
          </Box>
          <IconButton
            size="small"
            onClick={onClose}
            disabled={isPending}
            sx={{ color: 'text.secondary' }}
          >
            <CloseIcon fontSize="small" />
          </IconButton>
        </DialogTitle>

        {/* Form Body */}
        <DialogContent sx={{ p: 3 ,mt:3}}>
          {validationError && (
            <Alert severity="error" sx={{ mb: 2.5, borderRadius: '10px', fontWeight: 600 }}>
              {validationError}
            </Alert>
          )}

          <Grid container spacing={2.5}>
            {/* Day of week */}
            <Grid size={{ xs: 12 }} sx={{ mt:2 }}>
              <FormControl fullWidth size="small">
                <InputLabel id="schedule-day-label">يوم العمل *</InputLabel>
                <Select
                  labelId="schedule-day-label"
                  name="dayOfWeek"
                  value={formData.dayOfWeek}
                  label="يوم العمل *"
                  onChange={handleChange}
                  sx={{ borderRadius: '10px' }}
                >
                  {DAYS_OF_WEEK.map((day) => (
                    <MenuItem key={day.value} value={day.value} sx={{ fontWeight: 600 }}>
                      {day.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            {/* Start Time */}
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                size="small"
                label="وقت البدء *"
                type="time"
                name="startTime"
                value={formData.startTime}
                onChange={handleChange}
                slotProps={{
                  inputLabel: { shrink: true },
                }}
                sx={{
                  '& .MuiOutlinedInput-root': { borderRadius: '10px' },
                }}
              />
            </Grid>

            {/* End Time */}
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                size="small"
                label="وقت الانتهاء *"
                type="time"
                name="endTime"
                value={formData.endTime}
                onChange={handleChange}
                slotProps={{
                  inputLabel: { shrink: true },
                }}
                sx={{
                  '& .MuiOutlinedInput-root': { borderRadius: '10px' },
                }}
              />
            </Grid>

            {/* Slot Duration */}
            <Grid size={{ xs: 12 }}>
              <FormControl fullWidth size="small">
                <InputLabel id="slot-duration-label">مدة كشف المريض *</InputLabel>
                <Select
                  labelId="slot-duration-label"
                  name="slotDuration"
                  value={formData.slotDuration}
                  label="مدة كشف المريض *"
                  onChange={handleChange}
                  sx={{ borderRadius: '10px' }}
                >
                  {SLOT_DURATIONS.map((dur) => (
                    <MenuItem key={dur.value} value={dur.value}>
                      {dur.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            {/* Active switch */}
            <Grid size={{ xs: 12 }}>
              <Box
                sx={{
                  p: 1.5,
                  borderRadius: '10px',
                  bgcolor: 'var(--surface-container-low, #f7faf9)',
                  border: '1px solid var(--border-subtle, #e4ebe9)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <Box>
                  <Typography variant="body2" sx={{ fontWeight: 700, color: 'text.primary' }}>
                    حالة دوام اليوم
                  </Typography>
                  <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                    {formData.isActive ? 'متاح لحجز المواعيد' : 'معطّل مؤقتاً لحجز المواعيد'}
                  </Typography>
                </Box>
                <FormControlLabel
                  control={
                    <Switch
                      name="isActive"
                      checked={formData.isActive}
                      onChange={handleChange}
                      color="primary"
                    />
                  }
                  label=""
                  sx={{ m: 0 }}
                />
              </Box>
            </Grid>
          </Grid>
        </DialogContent>

        {/* Footer Actions */}
        <DialogActions
          sx={{
            p: 2.5,
            borderTop: '1px solid var(--border-subtle, #e4ebe9)',
            gap: 1.5,
          }}
        >
          <Button
            variant="outlined"
            onClick={onClose}
            disabled={isPending}
            sx={{ borderRadius: '10px', fontWeight: 700 }}
          >
            إلغاء
          </Button>
          <Button
            type="submit"
            variant="contained"
            disabled={isPending}
            startIcon={isPending ? <CircularProgress size={18} color="inherit" /> : null}
            sx={{
              borderRadius: '10px',
              fontWeight: 700,
              px: 3,
            }}
          >
            {isPending ? 'جاري الحفظ...' : isEdit ? 'تعديل اليوم' : 'إضافة إلى الجدول'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}

export default ScheduleFormDialog;
