/**
 * DoctorAppointmentsPage
 * Real-time Doctor Daily Appointments management page backed by ASP.NET Core Web API.
 */

import { useState, useMemo } from 'react';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Skeleton from '@mui/material/Skeleton';
import Alert from '@mui/material/Alert';
import Snackbar from '@mui/material/Snackbar';
import RefreshIcon from '@mui/icons-material/Refresh';
import EventBusyIcon from '@mui/icons-material/EventBusy';
import FilterAltOffIcon from '@mui/icons-material/FilterAltOff';

import { useAuthContext } from '../../../context/AuthContext';
import {
  useDoctorProfile,
  useDoctorAppointments,
  useConfirmAppointment,
  useNoShowAppointment,
  useCancelAppointment,
} from './hooks/useDoctorAppointments';
import { DoctorSummaryBanner } from './components/doctor_summary_banner';
import { DoctorDateNav } from './components/doctor_date_nav';
import { DoctorFilterBar } from './components/doctor_filter_bar';
import { DoctorAppointmentCard } from './components/doctor_appointment_card';
import { DoctorAppointmentDialog } from './components/doctor_appointment_dialog';

function isSameDay(a, b) {
  return (
    a.getDate() === b.getDate() &&
    a.getMonth() === b.getMonth() &&
    a.getFullYear() === b.getFullYear()
  );
}

export default function DoctorAppointmentsPage() {
  const { user } = useAuthContext();

  // --- UI State ---
  const [selectedDate, setSelectedDate] = useState(() => new Date());
  const [statusFilter, setStatusFilter] = useState('all'); // 'all' | 'scheduled' | 'completed'
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  const showSnackbar = (message, severity = 'success') => {
    setSnackbar({ open: true, message, severity });
  };

  // --- Doctor Profile & ID Resolution ---
  const { data: profile, isLoading: isProfileLoading } = useDoctorProfile();

  const doctorId =
    profile?.id ||
    null;

  const doctorName =
    profile?.fullName ||'';
  const specialtyName =
    profile?.specialtyName  || '';

  // --- Appointments Query ---
  const {
    data: appointments = [],
    isLoading: isAppointmentsLoading,
    isError,
    error,
    refetch,
  } = useDoctorAppointments(doctorId, selectedDate);

  const isLoading = isProfileLoading || (Boolean(doctorId) && isAppointmentsLoading);

  // --- Mutations ---
  const confirmMutation = useConfirmAppointment();
  const noShowMutation = useNoShowAppointment();
  const cancelMutation = useCancelAppointment();
  const isSubmitting =
    confirmMutation.isPending || noShowMutation.isPending || cancelMutation.isPending;

  // --- Derived Stats & Filtered List ---
  const stats = useMemo(() => {
    const total = appointments.length;
    const scheduled = appointments.filter((a) => a.isScheduled).length;
    const completed = appointments.filter((a) => a.isCompleted).length;

    let clinicHours = isSameDay(selectedDate, new Date()) ? '08:00 - 14:00' : 'عطلة العيادة';
    if (total > 0) {
      const first = appointments[0]?.timeFormatted;
      const last = appointments[appointments.length - 1]?.timeFormatted;
      if (first && last) {
        clinicHours = `${first} - ${last}`;
      }
    }

    return {
      total,
      scheduled,
      completed,
      clinicHours,
      counts: {
        all: total,
        scheduled,
        completed,
      },
    };
  }, [appointments, selectedDate]);

  const filteredAppointments = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return appointments.filter((item) => {
      let matchesStatus = true;
      if (statusFilter === 'scheduled') matchesStatus = item.isScheduled;
      else if (statusFilter === 'completed') matchesStatus = item.isCompleted;

      let matchesSearch = true;
      if (q) {
        const patient = (item.patientName || '').toLowerCase();
        const file = (item.fileNumber || '').toLowerCase();
        const idStr = (item.id || '').toLowerCase();
        matchesSearch = patient.includes(q) || file.includes(q) || idStr.includes(q);
      }

      return matchesStatus && matchesSearch;
    });
  }, [appointments, statusFilter, searchQuery]);

  const firstScheduledId = useMemo(
    () => filteredAppointments.find((a) => a.isScheduled)?.id ?? null,
    [filteredAppointments]
  );

  // --- Action Handlers ---
  const handleConfirm = async (apt) => {
    try {
      await confirmMutation.mutateAsync(apt.id);
      showSnackbar('تم تأكيد الموعد بنجاح', 'success');
      setSelectedAppointment(null);
    } catch (err) {
      showSnackbar(err?.response?.data?.message || err?.message || 'حدث خطأ أثناء تأكيد الموعد', 'error');
    }
  };

  const handleNoShow = async (apt) => {
    const confirmed = window.confirm(
      `هل أنت متأكد من تسجيل عدم حضور المريض (${apt.patientName})؟`
    );
    if (!confirmed) return;

    try {
      await noShowMutation.mutateAsync(apt.id);
      showSnackbar('تم تسجيل عدم حضور المريض', 'info');
      setSelectedAppointment(null);
    } catch (err) {
      showSnackbar(err?.response?.data?.message || err?.message || 'حدث خطأ أثناء تنفيذ الإجراء', 'error');
    }
  };

  const handleCancel = async (apt) => {
    const confirmed = window.confirm(`هل أنت متأكد من إلغاء موعد المريض (${apt.patientName})؟`);
    if (!confirmed) return;

    try {
      await cancelMutation.mutateAsync(apt.id);
      showSnackbar('تم إلغاء الموعد بنجاح', 'success');
      setSelectedAppointment(null);
    } catch (err) {
      showSnackbar(err?.response?.data?.message || err?.message || 'حدث خطأ أثناء إلغاء الموعد', 'error');
    }
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
      {/* Summary Banner */}
      <DoctorSummaryBanner
        stats={stats}
        doctorName={doctorName}
        specialtyName={specialtyName}
      />

      {/* Date Navigation & 7-Day Strip */}
      <DoctorDateNav selectedDate={selectedDate} onDateChange={setSelectedDate} />

      {/* Filter Tabs & Search */}
      <DoctorFilterBar
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        counts={stats.counts}
      />

      {/* Missing Doctor ID Warning */}
      {!isProfileLoading && !doctorId && (
        <Alert severity="warning" sx={{ borderRadius: '12px' }}>
          لم يتم التعرف على معرّف الطبيب المسجل. يرجى تسجيل الدخول بحساب طبيب أو إعادة المحاولة.
        </Alert>
      )}

      {/* Loading State */}
      {isLoading && (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
          {[1, 2, 3].map((n) => (
            <Skeleton
              key={n}
              variant="rounded"
              height={92}
              sx={{ borderRadius: '14px', bgcolor: '#ffffff' }}
            />
          ))}
        </Box>
      )}

      {/* Error State */}
      {!isLoading && isError && (
        <Paper
          elevation={0}
          sx={{
            p: 4,
            borderRadius: '16px',
            border: '1px solid #fecaca',
            bgcolor: '#fff5f5',
            textAlign: 'center',
          }}
        >
          <Typography sx={{ fontWeight: 800, color: '#b91c1c', mb: 0.5 }}>
            تعذر تحميل المواعيد
          </Typography>
          <Typography variant="body2" sx={{ color: '#7f1d1d', mb: 2 }}>
            {error?.response?.data?.message || error?.message || 'حدث خطأ أثناء الاتصال بالخادم.'}
          </Typography>
          <Button
            variant="contained"
            color="primary"
            size="small"
            startIcon={<RefreshIcon />}
            onClick={() => refetch()}
          >
            إعادة المحاولة
          </Button>
        </Paper>
      )}

      {/* Empty State: No Appointments for Selected Day */}
      {!isLoading && !isError && doctorId && appointments.length === 0 && (
        <Paper
          elevation={0}
          sx={{
            p: 5,
            borderRadius: '16px',
            border: '1px solid var(--border-subtle, #e4ebe9)',
            bgcolor: '#ffffff',
            textAlign: 'center',
          }}
        >
          <EventBusyIcon sx={{ fontSize: 48, color: 'primary.main', mb: 1 }} />
          <Typography sx={{ fontWeight: 800, fontSize: '1.05rem', color: 'text.primary' }}>
            لا توجد مواعيد مجدولة في هذا اليوم
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5, mb: 2.5 }}>
            هذا اليوم ليس ضمن جدول وردياتك العيادية أو لا توجد أي مواعيد محجوزة.
          </Typography>
          <Button
            variant="contained"
            color="primary"
            size="small"
            onClick={() => setSelectedDate(new Date())}
          >
            العودة إلى مواعيد اليوم
          </Button>
        </Paper>
      )}

      {/* Empty State: No Matches for Filter/Search */}
      {!isLoading &&
        !isError &&
        appointments.length > 0 &&
        filteredAppointments.length === 0 && (
          <Paper
            elevation={0}
            sx={{
              p: 5,
              borderRadius: '16px',
              border: '1px solid var(--border-subtle, #e4ebe9)',
              bgcolor: '#ffffff',
              textAlign: 'center',
            }}
          >
            <FilterAltOffIcon sx={{ fontSize: 48, color: 'text.secondary', mb: 1 }} />
            <Typography sx={{ fontWeight: 800, fontSize: '1.05rem', color: 'text.primary' }}>
              لا توجد مواعيد مطابقة لهذا الفلتر
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5, mb: 2.5 }}>
              لم يتم العثور على أي مواعيد تندرج تحت التصنيف أو البحث المحدد لهذا اليوم.
            </Typography>
            <Button
              variant="contained"
              color="primary"
              size="small"
              onClick={() => {
                setStatusFilter('all');
                setSearchQuery('');
              }}
            >
              عرض جميع مواعيد اليوم
            </Button>
          </Paper>
        )}

      {/* Appointments Cards List */}
      {!isLoading && !isError && filteredAppointments.length > 0 && (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.75 }}>
          {filteredAppointments.map((apt) => (
            <DoctorAppointmentCard
              key={apt.id}
              appointment={apt}
              isNext={apt.id === firstScheduledId}
              onSelect={setSelectedAppointment}
            />
          ))}
        </Box>
      )}

      {/* Appointment Details & Actions Dialog */}
      <DoctorAppointmentDialog
        appointment={selectedAppointment}
        open={Boolean(selectedAppointment)}
        onClose={() => setSelectedAppointment(null)}
        onConfirm={handleConfirm}
        onNoShow={handleNoShow}
        onCancel={handleCancel}
        isSubmitting={isSubmitting}
      />

      {/* Toast Notification */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
      >
        <Alert
          severity={snackbar.severity}
          variant="filled"
          onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
          sx={{ width: '100%', fontWeight: 600 }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
