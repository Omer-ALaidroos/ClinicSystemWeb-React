/**
 * DoctorScheduleDialog Component
 * Modal for viewing, adding, editing, and deleting scheduled working shifts for a doctor.
 */

import { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import IconButton from '@mui/material/IconButton';
import Chip from '@mui/material/Chip';
import Skeleton from '@mui/material/Skeleton';
import Alert from '@mui/material/Alert';
import Paper from '@mui/material/Paper';
import CloseIcon from '@mui/icons-material/Close';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import TimerIcon from '@mui/icons-material/Timer';

import {
  useDoctorSchedules,
  useCreateDoctorSchedule,
  useUpdateDoctorSchedule,
  useDeleteDoctorSchedule,
} from '../hooks/useDoctors';
import { ScheduleFormDialog, DAYS_OF_WEEK } from './schedule_form_dialog';

/**
 * Format TimeSpan ("08:00:00") into friendly Arabic time ("08:00 ص").
 */
function formatTimeArabic(timeStr) {
  if (!timeStr) return '—';
  const parts = String(timeStr).split(':');
  if (parts.length < 2) return timeStr;

  let hours = parseInt(parts[0], 10);
  const minutes = parts[1].padStart(2, '0');
  const period = hours >= 12 ? 'م' : 'ص';

  if (hours > 12) hours -= 12;
  if (hours === 0) hours = 12;

  return `${String(hours).padStart(2, '0')}:${minutes} ${period}`;
}

export function DoctorScheduleDialog({ open, doctor, onClose, onShowToast }) {
  const doctorId = doctor?.id;
  const [formOpen, setFormOpen] = useState(false);
  const [editingSchedule, setEditingSchedule] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [localError, setLocalError] = useState('');

  // Queries and mutations
  const {
    data: schedules = [],
    isLoading,
    isError,
    error,
    refetch,
  } = useDoctorSchedules(open ? doctorId : null);

  const { mutateAsync: createScheduleMutation, isPending: isCreating } = useCreateDoctorSchedule();
  const { mutateAsync: updateScheduleMutation, isPending: isUpdating } = useUpdateDoctorSchedule();
  const { mutateAsync: deleteScheduleMutation, isPending: isDeleting } = useDeleteDoctorSchedule();

  const handleOpenAdd = () => {
    setEditingSchedule(null);
    setLocalError('');
    setFormOpen(true);
  };

  const handleOpenEdit = (schedule) => {
    setEditingSchedule(schedule);
    setLocalError('');
    setFormOpen(true);
  };

  const handleCloseForm = () => {
    setFormOpen(false);
    setEditingSchedule(null);
  };

  const handleFormSubmit = async (scheduleData) => {
    try {
      setLocalError('');
      if (editingSchedule?.id) {
        await updateScheduleMutation({
          scheduleId: editingSchedule.id,
          scheduleData,
          doctorId,
        });
        onShowToast?.('تم تعديل يوم العمل في الجدول بنجاح');
      } else {
        await createScheduleMutation({
          doctorId,
          scheduleData,
        });
        onShowToast?.('تمت إضافة يوم العمل إلى الجدول بنجاح');
      }
      handleCloseForm();
    } catch (err) {
      setLocalError(err.message || 'حدث خطأ أثناء حفظ الجدول.');
    }
  };

  const handleDelete = async (schedule) => {
    const dayLabel = DAYS_OF_WEEK.find((d) => d.value === Number(schedule.dayOfWeek))?.label || 'هذا اليوم';
    if (!window.confirm(`هل أنت متأكد من حذف يوم (${dayLabel}) من جدول الطبيب؟`)) {
      return;
    }

    try {
      setDeletingId(schedule.id);
      setLocalError('');
      await deleteScheduleMutation({ scheduleId: schedule.id, doctorId });
      onShowToast?.(`تم حذف يوم (${dayLabel}) بنجاح`);
    } catch (err) {
      setLocalError(err.message || 'تعذر حذف يوم العمل من الجدول.');
    } finally {
      setDeletingId(null);
    }
  };

  // Sort schedules by day of week (Sunday=0 to Saturday=6)
  const sortedSchedules = [...schedules].sort((a, b) => Number(a.dayOfWeek) - Number(b.dayOfWeek));

  return (
    <>
      <Dialog
        open={open}
        onClose={onClose}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: '16px',
            boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
            overflow: 'hidden',
          },
        }}
      >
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
                width: 44,
                height: 44,
                borderRadius: '12px',
                bgcolor: 'primary.main',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <CalendarMonthIcon sx={{ fontSize: 24 }} />
            </Box>
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 800, color: 'text.primary', lineHeight: 1.2 }}>
                جدول مواعيد وعيادة الطبيب
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.25 }}>
                {doctor?.fullName} — {doctor?.specialtyName || 'طبيب استشاري'}
              </Typography>
            </Box>
          </Box>

          <IconButton size="small" onClick={onClose} sx={{ color: 'text.secondary' }}>
            <CloseIcon fontSize="small" />
          </IconButton>
        </DialogTitle>

        {/* Content */}
        <DialogContent sx={{ p: 3 }}>
          {/* Local / Global Errors */}
          {(localError || isError) && (
            <Alert
              severity="error"
              sx={{ mb: 2.5, borderRadius: '10px', fontWeight: 600 }}
              action={
                isError ? (
                  <Button size="small" color="inherit" onClick={() => refetch()}>
                    إعادة المحاولة
                  </Button>
                ) : null
              }
            >
              {localError || error?.message || 'تعذر تحميل بيانات جدول الطبيب.'}
            </Alert>
          )}

          {/* Action Toolbar */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              mb: 2.5,
              mt:2,
              flexWrap: 'wrap',
              gap: 1.5,
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 800, color: 'text.primary' }}>
                أيام العمل والورديات الأسبوعية
              </Typography>
              <Chip
                label={`${sortedSchedules.length} أيام`}
                size="small"
                sx={{
                  fontWeight: 700,
                  fontSize: '0.75rem',
                  bgcolor: 'var(--surface-container-low, #e5f8f3)',
                  color: 'primary.main',
                }}
              />
            </Box>

            <Button
              variant="contained"
              color="primary"
              size="small"
              startIcon={<AddIcon />}
              onClick={handleOpenAdd}
              sx={{
                borderRadius: '10px',
                fontWeight: 700,
                mt: { xs: 1, sm: 0 },
                py: 1,
                px: 2,
                gap: 0.5,
                '& .MuiButton-startIcon': { margin: 0 },
              }}
            >
              إضافة يوم للجدول
            </Button>
          </Box>

          {/* Schedules Table */}
          <TableContainer
            component={Paper}
            elevation={0}
            sx={{
              borderRadius: '12px',
              border: '1px solid var(--border-subtle, #e4ebe9)',
              overflow: 'hidden',
            }}
          >
            <Table>
              <TableHead sx={{ bgcolor: 'var(--surface-container-low, #f4fbf8)' }}>
                <TableRow>
                  <TableCell sx={{ fontWeight: 800, py: 1.5, textAlign: 'right', width: '20%' }}>اليوم</TableCell>
                  <TableCell sx={{ fontWeight: 800, py: 1.5, textAlign: 'right', width: '38%' }}>أوقات العمل</TableCell>
                  <TableCell sx={{ fontWeight: 800, py: 1.5, textAlign: 'right', width: '20%' }}>مدة الكشف</TableCell>
                  <TableCell align="center" sx={{ fontWeight: 800, py: 1.5, width: '11%' }}>الحالة</TableCell>
                  <TableCell align="left" sx={{ fontWeight: 800, py: 1.5, width: '11%' }}>الإجراءات</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {/* Loading skeleton */}
                {isLoading &&
                  Array.from({ length: 3 }).map((_, i) => (
                    <TableRow key={i}>
                      <TableCell sx={{ textAlign: 'right' }}><Skeleton variant="rounded" width={80} height={24} /></TableCell>
                      <TableCell sx={{ textAlign: 'right' }}><Skeleton variant="text" width={140} /></TableCell>
                      <TableCell sx={{ textAlign: 'right' }}><Skeleton variant="text" width={70} /></TableCell>
                      <TableCell align="center"><Skeleton variant="rounded" width={60} height={24} sx={{ mx: 'auto' }} /></TableCell>
                      <TableCell align="left"><Skeleton variant="rounded" width={80} height={30} sx={{ ml: 'auto' }} /></TableCell>
                    </TableRow>
                  ))}

                {/* Schedule list */}
                {!isLoading &&
                  sortedSchedules.map((schedule) => {
                    const dayObj = DAYS_OF_WEEK.find((d) => d.value === Number(schedule.dayOfWeek));
                    const dayLabel = dayObj ? dayObj.label : `يوم ${schedule.dayOfWeek}`;
                    const timeRange = `${formatTimeArabic(schedule.startTime)} - ${formatTimeArabic(schedule.endTime)}`;

                    return (
                      <TableRow
                        key={schedule.id}
                        hover
                        sx={{
                          '&:hover': { bgcolor: 'rgba(229, 248, 243, 0.4)' },
                        }}
                      >
                        {/* Day */}
                        <TableCell sx={{ textAlign: 'right' }}>
                          <Typography sx={{ fontWeight: 800, color: 'text.primary', fontSize: '0.9rem' }}>
                            {dayLabel}
                          </Typography>
                        </TableCell>

                        {/* Working hours */}
                        <TableCell sx={{ textAlign: 'right' }}>
                          <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.75 }}>
                            <AccessTimeIcon sx={{ fontSize: 16, color: 'primary.main' }} />
                            <Typography
                              variant="body2"
                              sx={{
                                fontWeight: 700,
                                color: 'text.primary',
                              }}
                            >
                              {timeRange}
                            </Typography>
                          </Box>
                        </TableCell>

                        {/* Slot duration */}
                        <TableCell sx={{ textAlign: 'right' }}>
                          <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5 }}>
                            <TimerIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
                            <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                              {schedule.slotDuration} دقيقة
                            </Typography>
                          </Box>
                        </TableCell>

                        {/* Status */}
                        <TableCell align="center">
                          <Chip
                            label={schedule.isActive ? 'متاح' : 'معطّل'}
                            size="small"
                            sx={{
                              fontWeight: 700,
                              fontSize: '0.75rem',
                              bgcolor: schedule.isActive ? '#ddf5ee' : '#fef3e2',
                              color: schedule.isActive ? '#006952' : '#d97706',
                              borderRadius: '99px',
                            }}
                          />
                        </TableCell>

                        {/* Actions */}
                        <TableCell align="left">
                          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 0.5 }}>
                            <IconButton
                              size="small"
                              onClick={() => handleOpenEdit(schedule)}
                              title="تعديل اليوم"
                              sx={{ color: 'primary.main' }}
                            >
                              <EditIcon sx={{ fontSize: 18 }} />
                            </IconButton>
                            <IconButton
                              size="small"
                              onClick={() => handleDelete(schedule)}
                              disabled={deletingId === schedule.id}
                              title="حذف اليوم"
                              sx={{ color: '#ba1a1a' }}
                            >
                              <DeleteIcon sx={{ fontSize: 18 }} />
                            </IconButton>
                          </Box>
                        </TableCell>
                      </TableRow>
                    );
                  })}

                {/* Empty State */}
                {!isLoading && sortedSchedules.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={5} sx={{ py: 6, textAlign: 'center' }}>
                      <Box sx={{ color: 'text.secondary', maxWidth: 360, mx: 'auto' }}>
                        <CalendarMonthIcon sx={{ fontSize: 40, color: 'text.disabled', mb: 1 }} />
                        <Typography variant="subtitle1" sx={{ fontWeight: 700, color: 'text.primary', mb: 0.5 }}>
                          لا يوجد جدول مواعيد مسجّل
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
                          لم يتم تحديد أيام وساعات دوام لهذا الطبيب بعد. يمكنك البدء بإضافة يوم عمل جديد.
                        </Typography>
                        <Button
                          variant="outlined"
                          size="small"
                          color="primary"
                          startIcon={<AddIcon />}
                          onClick={handleOpenAdd}
                          sx={{ borderRadius: '8px', fontWeight: 700 }}
                        >
                          إضافة أول يوم عمل
                        </Button>
                      </Box>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </DialogContent>

        {/* Footer */}
        <DialogActions
          sx={{
            p: 2,
            borderTop: '1px solid var(--border-subtle, #e4ebe9)',
            bgcolor: 'var(--surface-container-low, #f9fbfb)',
          }}
        >
          <Button
            variant="outlined"
            onClick={onClose}
            sx={{ borderRadius: '10px', fontWeight: 700, px: 3 }}
          >
            إغلاق
          </Button>
        </DialogActions>
      </Dialog>

      {/* Child Dialog: Add/Edit Schedule Day */}
      <ScheduleFormDialog
        open={formOpen}
        doctorId={doctorId}
        schedule={editingSchedule}
        onClose={handleCloseForm}
        onSubmit={handleFormSubmit}
        isPending={isCreating || isUpdating}
      />
    </>
  );
}

export default DoctorScheduleDialog;
