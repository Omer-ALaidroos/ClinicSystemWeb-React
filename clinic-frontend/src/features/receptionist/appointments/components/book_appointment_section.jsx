/**
 * BookAppointmentSection Component
 * Step 2 & 3 of Reception Flow: Select Specialty, Doctor, a working day from the
 * upcoming 7 days, an Available Slot, and book a Scheduled appointment.
 */

import { useState } from 'react';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Alert from '@mui/material/Alert';
import Grid from '@mui/material/Grid';
import Skeleton from '@mui/material/Skeleton';
import CircularProgress from '@mui/material/CircularProgress';
import EventAvailableIcon from '@mui/icons-material/EventAvailable';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import PersonIcon from '@mui/icons-material/Person';

import {
  useActiveSpecialties,
  useDoctorsList,
  useDoctorNext7DaysSlots,
  useBookReceptionAppointment,
} from '../hooks/useReceptionAppointments';

export function BookAppointmentSection({
  selectedPatient,
  onClearPatient,
  onBooked,
}) {
  const [specialtyId, setSpecialtyId] = useState('all');
  const [doctorId, setDoctorId] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedSlot, setSelectedSlot] = useState(null);

  const { data: specialties = [] } = useActiveSpecialties();
  const { data: doctors = [], isLoading: isDoctorsLoading } = useDoctorsList(specialtyId);
  const { days: next7Days, isLoading: is7DaysLoading } = useDoctorNext7DaysSlots(doctorId);

  const {
    mutateAsync: bookMutation,
    isPending: isBooking,
    error: bookError,
    reset: resetBookError,
  } = useBookReceptionAppointment();

  // Derive active day: user's chosen day (if still has slots) or first working day with available slots
  const firstAvailableDay = next7Days.find((d) => d.slots.length > 0);
  const activeDate =
    next7Days.some((d) => d.dateStr === selectedDate && d.slots.length > 0)
      ? selectedDate
      : firstAvailableDay?.dateStr || '';

  const activeDayInfo = next7Days.find((d) => d.dateStr === activeDate) || null;
  const availableSlots = activeDayInfo?.slots || [];
  const hasAnyWorkingDay = next7Days.some((d) => d.slots.length > 0);

  const handleSpecialtyChange = (newSpecialtyId) => {
    setSpecialtyId(newSpecialtyId);
    setDoctorId('');
    setSelectedDate('');
    setSelectedSlot(null);
    resetBookError();
  };

  const handleDoctorChange = (newDoctorId) => {
    setDoctorId(newDoctorId);
    setSelectedDate('');
    setSelectedSlot(null);
    resetBookError();
  };

  const handleDaySelect = (dateStr) => {
    setSelectedDate(dateStr);
    setSelectedSlot(null);
    resetBookError();
  };

  const handleConfirmBooking = async () => {
    if (!selectedPatient?.id || !doctorId || !activeDate || !selectedSlot?.startTime) return;
    try {
      await bookMutation({
        patientId: selectedPatient.id,
        doctorId,
        date: activeDate,
        startTime: selectedSlot.startTime,
      });
      onBooked?.({
        patient: selectedPatient,
        doctorId,
        date: activeDate,
        slot: selectedSlot,
      });
      setSelectedSlot(null);
    } catch (err) {
      if (err?.status === 409) {
        setSelectedSlot(null);
        activeDayInfo?.refetch?.();
      }
    }
  };

  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 2, sm: 3 },
        borderRadius: '16px',
        bgcolor: '#ffffff',
        border: '1px solid var(--border-subtle, #e4ebe9)',
        display: 'flex',
        flexDirection: 'column',
        gap: 2.5,
        opacity: selectedPatient ? 1 : 0.65,
      }}
    >
      {/* Header */}
      <Box>
        <Typography variant="h6" sx={{ fontWeight: 800, fontSize: '1.05rem', color: 'text.primary' }}>
          2. اختيار الطبيب وأيام العمل والموعد المتاح
        </Typography>
        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
          اختر التخصص والطبيب لعرض أيام دوامه المتاحة خلال الـ 7 أيام القادمة وأوقاتها
        </Typography>
      </Box>

      {/* Selected Patient Banner */}
      {selectedPatient ? (
        <Box
          sx={{
            p: 1.75,
            borderRadius: '12px',
            bgcolor: '#ecfdf5',
            border: '1px solid #a7f3d0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 1.5,
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
            <PersonIcon sx={{ color: '#006952' }} />
            <Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
                <Typography sx={{ fontWeight: 800, fontSize: '0.9rem', color: 'text.primary' }}>
                  المريض المحدد: {selectedPatient.fullName}
                </Typography>
                {selectedPatient.requiresActivation && (
                  <Chip
                    label="بانتظار تفعيل التطبيق"
                    size="small"
                    sx={{ fontSize: '0.7rem', fontWeight: 700, bgcolor: '#fef3c7', color: '#b45309' }}
                  />
                )}
              </Box>
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                الجوال: <span dir="ltr">{selectedPatient.phoneNumber}</span> · {selectedPatient.genderLabel}
              </Typography>
            </Box>
          </Box>
          {onClearPatient && (
            <Button size="small" color="inherit" onClick={onClearPatient} sx={{ fontWeight: 700 }}>
              تغيير المريض
            </Button>
          )}
        </Box>
      ) : (
        <Alert severity="info" sx={{ borderRadius: '10px' }}>
          يرجى البحث عن المريض واختياره (أو تسجيل مريض جديد) في الخطوة الأولى قبل حجز الموعد.
        </Alert>
      )}

      {/* Specialty & Doctor Selection */}
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 6 }}>
          <TextField
            select
            label="التخصص الطبي (تصفية)"
            fullWidth
            value={specialtyId}
            onChange={(e) => handleSpecialtyChange(e.target.value)}
            disabled={!selectedPatient || isBooking}
          >
            <MenuItem value="all">جميع التخصصات</MenuItem>
            {specialties.map((spec) => (
              <MenuItem key={spec.id} value={spec.id}>
                {spec.name}
              </MenuItem>
            ))}
          </TextField>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <TextField
            select
            label="الطبيب *"
            fullWidth
            value={doctorId}
            onChange={(e) => handleDoctorChange(e.target.value)}
            disabled={!selectedPatient || isDoctorsLoading || isBooking}
          >
            <MenuItem value="" disabled>
              {isDoctorsLoading ? 'جاري تحميل الأطباء...' : 'اختر الطبيب'}
            </MenuItem>
            {doctors.map((doc) => (
              <MenuItem key={doc.id} value={doc.id}>
                {doc.name} {doc.specialtyName ? `(${doc.specialtyName})` : ''}
              </MenuItem>
            ))}
          </TextField>
        </Grid>
      </Grid>

      {/* Upcoming 7 Days Working Schedule Strip */}
      {selectedPatient && doctorId && (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <CalendarMonthIcon sx={{ color: 'primary.main', fontSize: 20 }} />
            <Typography variant="subtitle2" sx={{ fontWeight: 800, color: 'text.primary' }}>
              أيام عمل الطبيب خلال الـ 7 أيام القادمة
            </Typography>
          </Box>

          {is7DaysLoading ? (
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: 'repeat(4, 1fr)', md: 'repeat(7, 1fr)' },
                gap: 1.25,
              }}
            >
              {[1, 2, 3, 4, 5, 6, 7].map((i) => (
                <Skeleton key={i} variant="rounded" height={88} sx={{ borderRadius: '12px' }} />
              ))}
            </Box>
          ) : (
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: 'repeat(4, 1fr)', md: 'repeat(7, 1fr)' },
                gap: 1.25,
              }}
            >
              {next7Days.map((day) => {
                const count = day.slots.length;
                const isAvailable = count > 0;
                const isSelected = activeDate === day.dateStr;

                return (
                  <Box
                    key={day.dateStr}
                    component="button"
                    type="button"
                    disabled={!isAvailable || isBooking}
                    onClick={() => handleDaySelect(day.dateStr)}
                    sx={{
                      p: 1.5,
                      borderRadius: '12px',
                      border: isSelected
                        ? '2px solid #006952'
                        : isAvailable
                          ? '1px solid #cbd5e1'
                          : '1px dashed #e2e8f0',
                      bgcolor: isSelected
                        ? '#ecfdf5'
                        : isAvailable
                          ? '#ffffff'
                          : '#f8fafc',
                      opacity: isAvailable ? 1 : 0.55,
                      cursor: isAvailable && !isBooking ? 'pointer' : 'not-allowed',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 0.5,
                      textAlign: 'center',
                      transition: 'all 150ms ease',
                      '&:hover': isAvailable && !isBooking
                        ? {
                            borderColor: '#006952',
                            bgcolor: isSelected ? '#ecfdf5' : '#f0fdf4',
                          }
                        : undefined,
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: '0.78rem',
                        fontWeight: 800,
                        color: isSelected ? '#006952' : 'text.primary',
                      }}
                    >
                      {day.dayName}
                      {day.isToday ? ' (اليوم)' : ''}
                    </Typography>
                    <Typography sx={{ fontSize: '0.75rem', color: 'text.secondary', fontWeight: 600 }}>
                      {day.dateLabel}
                    </Typography>
                    <Chip
                      label={isAvailable ? `${count} متاح` : 'غير متاح'}
                      size="small"
                      sx={{
                        mt: 0.5,
                        height: 22,
                        fontSize: '0.68rem',
                        fontWeight: 700,
                        bgcolor: isSelected
                          ? '#006952'
                          : isAvailable
                            ? '#ddf5ee'
                            : '#f1f5f9',
                        color: isSelected
                          ? '#ffffff'
                          : isAvailable
                            ? '#006952'
                            : '#64748b',
                      }}
                    />
                  </Box>
                );
              })}
            </Box>
          )}

          {!is7DaysLoading && !hasAnyWorkingDay && (
            <Box
              sx={{
                p: 2.5,
                borderRadius: '12px',
                bgcolor: '#f8fafc',
                border: '1px dashed #cbd5e1',
                textAlign: 'center',
              }}
            >
              <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.secondary' }}>
                لا توجد أيام عمل أو مواعيد متاحة لهذا الطبيب خلال الـ 7 أيام القادمة. يرجى اختيار طبيب آخر.
              </Typography>
            </Box>
          )}
        </Box>
      )}

      {/* Available Slots for Selected Day */}
      {selectedPatient && doctorId && activeDate && !is7DaysLoading && (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <AccessTimeIcon sx={{ color: 'primary.main', fontSize: 20 }} />
            <Typography variant="subtitle2" sx={{ fontWeight: 800, color: 'text.primary' }}>
              المواعيد المتاحة ليوم {activeDayInfo?.dayName} ({activeDate})
            </Typography>
          </Box>

          {activeDayInfo?.isError ? (
            <Alert severity="error" sx={{ borderRadius: '10px' }}>
              {activeDayInfo.error?.message || 'تعذر جلب الأوقات المتاحة لهذا اليوم.'}
            </Alert>
          ) : (
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.25 }}>
              {availableSlots.map((slot) => {
                const isSlotSelected = selectedSlot?.startTime === slot.startTime;
                return (
                  <Button
                    key={slot.startTime}
                    variant={isSlotSelected ? 'contained' : 'outlined'}
                    color="primary"
                    onClick={() => setSelectedSlot(slot)}
                    disabled={isBooking}
                    sx={{
                      borderRadius: '10px',
                      fontWeight: 700,
                      px: 2,
                      py: 1,
                    }}
                  >
                    {slot.timeStartLabel} - {slot.timeEndLabel}
                  </Button>
                );
              })}
            </Box>
          )}
        </Box>
      )}

      {/* Booking Error */}
      {bookError && (
        <Alert severity="error" sx={{ borderRadius: '10px' }}>
          {bookError.status === 409
            ? 'هذا الوقت لم يعد متاحاً (تم حجزه للتو). تم تحديث الأوقات المتاحة، يرجى اختيار وقت آخر.'
            : bookError.message || 'تعذر إتمام حجز الموعد.'}
        </Alert>
      )}

      {/* Submit Action */}
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', pt: 1 }}>
        <Button
          variant="contained"
          color="primary"
          size="large"
          disabled={!selectedPatient || !doctorId || !activeDate || !selectedSlot || isBooking}
          onClick={handleConfirmBooking}
          startIcon={isBooking ? <CircularProgress size={18} color="inherit" /> : <EventAvailableIcon />}
          sx={{ fontWeight: 800, px: 4, borderRadius: '12px' }}
        >
          {isBooking ? 'جاري تأكيد الحجز...' : 'تأكيد حجز الموعد'}
        </Button>
      </Box>
    </Paper>
  );
}
