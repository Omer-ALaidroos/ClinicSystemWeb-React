/**
 * ReceptionAppointmentsPage Component
 * Full-featured daily reception desk and appointments management.
 * Handles date navigation, server & client filters, payment processing, check-in, receipts, and details.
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
import FilterAltOffIcon from '@mui/icons-material/FilterAltOff';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';

import { AppointmentsSummaryStrip } from './components/appointments_summary_strip';
import { DateStepper } from './components/date_stepper';
import { AppointmentsFilterBar } from './components/appointments_filter_bar';
import { AppointmentCard } from './components/appointment_card';
import { PaymentDialog } from './components/payment_dialog';
import { InvoiceReceiptDialog } from './components/invoice_receipt_dialog';
import { AppointmentDetailsDialog } from './components/appointment_details_dialog';

import {
  useReceptionAppointments,
  useActiveSpecialties,
  useDoctorsList,
  useConfirmAppointment,
  useCancelAppointment,
  useMarkNoShow,
  useCollectPayment,
} from './hooks/useReceptionAppointments';

export default function ReceptionAppointmentsPage() {
  // --- State ---
  const [selectedDate, setSelectedDate] = useState(() => new Date());
  const [selectedSpecialty, setSelectedSpecialty] = useState('all');
  const [selectedDoctor, setSelectedDoctor] = useState('all');
  const [selectedPayment, setSelectedPayment] = useState('all');
  const [statusTab, setStatusTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Dialogs State
  const [payingAppointment, setPayingAppointment] = useState(null);
  const [receiptAppointment, setReceiptAppointment] = useState(null);
  const [detailsAppointment, setDetailsAppointment] = useState(null);

  // Snackbar feedback
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  const showSnackbar = (message, severity = 'success') => {
    setSnackbar({ open: true, message, severity });
  };

  // --- API Queries & Hooks ---
  const { data: specialties = [] } = useActiveSpecialties();
  const { data: doctors = [] } = useDoctorsList(selectedSpecialty);

  // Map filters for API query
  const queryFilters = useMemo(() => {
    const f = { date: selectedDate };
    if (selectedSpecialty !== 'all') {
      const found = specialties.find((s) => s.id === selectedSpecialty);
      f.speciality = found?.name || selectedSpecialty;
    }
    if (selectedDoctor !== 'all') {
      f.doctor = selectedDoctor;
    }
    if (selectedPayment === 'paid') f.isPaid = true;
    else if (selectedPayment === 'unpaid') f.isPaid = false;

    if (searchQuery.trim()) {
      f.patientName = searchQuery.trim();
    }
    return f;
  }, [selectedDate, selectedSpecialty, selectedDoctor, selectedPayment, searchQuery, specialties]);

  const {
    data: allAppointments = [],
    isLoading,
    isError,
    error,
    refetch,
  } = useReceptionAppointments(queryFilters);

  // --- Mutations ---
  const { mutateAsync: collectPaymentMutation, isPending: isPaying } = useCollectPayment();
  const { mutateAsync: confirmArrivalMutation } = useConfirmAppointment();
  const { mutateAsync: cancelAppointmentMutation } = useCancelAppointment();
  const { mutateAsync: markNoShowMutation } = useMarkNoShow();

  // --- Filtered and tabbed data ---
  const filteredAppointments = useMemo(() => {
    return allAppointments.filter((apt) => {
      if (!apt) return false;
      if (statusTab === 'scheduled') return apt.isScheduled || apt.isConfirmed;
      if (statusTab === 'completed') return apt.isCompleted;
      return true;
    });
  }, [allAppointments, statusTab]);

  // Statistics calculation
  const stats = useMemo(() => {
    const total = allAppointments.length;
    const paidCount = allAppointments.filter((a) => a.isPaid).length;
    const unpaidCount = allAppointments.filter((a) => !a.isPaid).length;
    const completedCount = allAppointments.filter((a) => a.isCompleted).length;
    const scheduledCount = allAppointments.filter((a) => a.isScheduled || a.isConfirmed).length;

    return {
      total,
      paidCount,
      unpaidCount,
      completedCount,
      tabCounts: {
        all: total,
        scheduled: scheduledCount,
        completed: completedCount,
      },
    };
  }, [allAppointments]);

  // --- Handlers ---
  const handleSpecialtyChange = (specId) => {
    setSelectedSpecialty(specId);
    setSelectedDoctor('all');
  };

  const handleResetFilters = () => {
    setSelectedSpecialty('all');
    setSelectedDoctor('all');
    setSelectedPayment('all');
    setStatusTab('all');
    setSearchQuery('');
  };

  const handleConfirmArrival = async (apt) => {
    try {
      if (apt.hasRealId) {
        await confirmArrivalMutation(apt.rawId);
      }
      showSnackbar(`تم تأكيد حضور المريض "${apt.patientName}" بنجاح.`);
    } catch (err) {
      showSnackbar(err.message || 'تعذر تأكيد الحضور.', 'error');
    }
  };

  const handleCancelAppointment = async (apt) => {
    const reason = window.prompt(`تأكيد إلغاء موعد المريض "${apt.patientName}". يرجى كتابة سبب الإلغاء (اختياري):`);
    if (reason !== null) {
      try {
        if (apt.hasRealId) {
          await cancelAppointmentMutation({ appointmentId: apt.rawId, note: reason });
        }
        showSnackbar(`تم إلغاء موعد المريض "${apt.patientName}".`, 'info');
      } catch (err) {
        showSnackbar(err.message || 'تعذر إلغاء الموعد.', 'error');
      }
    }
  };

  const handleMarkNoShow = async (apt) => {
    if (window.confirm(`هل أنت متأكد من تسجيل عدم حضور المريض "${apt.patientName}"؟`)) {
      try {
        if (apt.hasRealId) {
          await markNoShowMutation(apt.rawId);
        }
        showSnackbar(`تم تسجيل عدم حضور المريض "${apt.patientName}".`, 'warning');
      } catch (err) {
        showSnackbar(err.message || 'تعذر تسجيل عدم الحضور.', 'error');
      }
    }
  };

  const handleConfirmPayment = async ({ appointment, amount }) => {
    try {
      if (appointment.hasRealId) {
        await collectPaymentMutation({
          appointmentId: appointment.rawId,
          patientId: appointment.patientId,
          amount,
        });
      }

      // Update in-memory for immediate UI preview
      appointment.isPaid = true;
      appointment.paymentMethod = 'نقداً (Cash)';
      appointment.paidAt = new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' });
      appointment.receiptNo = `REC-${appointment.fileNo}-${Math.floor(1000 + Math.random() * 9000)}`;

      setPayingAppointment(null);
      setReceiptAppointment(appointment);
      showSnackbar(`تم تسجيل السداد لمريض "${appointment.patientName}" بنجاح وإصدار السند!`);
    } catch (err) {
      showSnackbar(err.message || 'فشل تحصيل الرسوم.', 'error');
    }
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      {/* ── Page Header ─────────────────────────────────────────────────── */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          justifyContent: 'space-between',
          alignItems: { xs: 'flex-start', sm: 'center' },
          gap: 2,
        }}
      >
        <Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Typography variant="h5" sx={{ fontWeight: 800, color: 'text.primary' }}>
              مكتب الاستقبال ومواعيد العيادات
            </Typography>
            <Box
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 0.75,
                px: 1.25,
                py: 0.25,
                borderRadius: '99px',
                bgcolor: '#ecfdf5',
                color: '#047857',
                border: '1px solid #a7f3d0',
                fontSize: '0.75rem',
                fontWeight: 700,
              }}
            >
              <SupportAgentIcon sx={{ fontSize: 16 }} />
              بوابة الاستقبال
            </Box>
          </Box>
          <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
            تسجيل وصول المرضى، التحقق من المواعيد، التحصيل المالي وإصدار سندات القبض
          </Typography>
        </Box>
      </Box>

      {/* ── Summary Strip ────────────────────────────────────────────────── */}
      <AppointmentsSummaryStrip
        total={stats.total}
        paidCount={stats.paidCount}
        unpaidCount={stats.unpaidCount}
        completedCount={stats.completedCount}
        isLoading={isLoading}
      />

      {/* ── Filter Card ──────────────────────────────────────────────────── */}
      <Paper
        elevation={0}
        sx={{
          p: { xs: 2.5, sm: 3 },
          borderRadius: '16px',
          bgcolor: '#ffffff',
          border: '1px solid var(--border-subtle, #e4ebe9)',
          boxShadow: '0 2px 10px rgba(0, 0, 0, 0.02)',
          display: 'flex',
          flexDirection: 'column',
          gap: 2.5,
        }}
      >
        <DateStepper selectedDate={selectedDate} onDateChange={setSelectedDate} />

        <AppointmentsFilterBar
          specialties={specialties}
          doctors={doctors}
          selectedSpecialty={selectedSpecialty}
          selectedDoctor={selectedDoctor}
          selectedPayment={selectedPayment}
          statusTab={statusTab}
          searchQuery={searchQuery}
          totalResults={filteredAppointments.length}
          counts={stats.tabCounts}
          onSpecialtyChange={handleSpecialtyChange}
          onDoctorChange={setSelectedDoctor}
          onPaymentChange={setSelectedPayment}
          onStatusTabChange={setStatusTab}
          onSearchChange={setSearchQuery}
          onResetFilters={handleResetFilters}
        />
      </Paper>

      {/* ── Appointments Stack / Content ─────────────────────────────────── */}
      {isLoading ? (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {[1, 2, 3].map((n) => (
            <Skeleton key={n} variant="rounded" height={100} sx={{ borderRadius: '16px' }} />
          ))}
        </Box>
      ) : isError ? (
        <Paper
          elevation={0}
          sx={{
            p: 4,
            textAlign: 'center',
            borderRadius: '16px',
            bgcolor: '#fef2f2',
            border: '1px solid #fecaca',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 2,
          }}
        >
          <Typography variant="h6" sx={{ fontWeight: 800, color: '#dc2626' }}>
            تعذر تحميل المواعيد من الخادم
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            {error?.message || 'حدث خطأ أثناء جلب قائمة المواعيد. يرجى التحقق من اتصال الخادم وإعادة المحاولة.'}
          </Typography>
          <Button
            variant="contained"
            color="primary"
            onClick={() => refetch()}
            startIcon={<RefreshIcon />}
            sx={{ fontWeight: 700, borderRadius: '10px' }}
          >
            إعادة المحاولة
          </Button>
        </Paper>
      ) : filteredAppointments.length === 0 ? (
        <Paper
          elevation={0}
          sx={{
            p: 5,
            textAlign: 'center',
            borderRadius: '16px',
            bgcolor: '#ffffff',
            border: '1px solid var(--border-subtle, #e4ebe9)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 2,
          }}
        >
          <Box
            sx={{
              width: 56,
              height: 56,
              borderRadius: '50%',
              bgcolor: 'var(--surface-container-low, #e5f8f3)',
              color: 'primary.main',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <FilterAltOffIcon sx={{ fontSize: 28 }} />
          </Box>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 800, color: 'text.primary' }}>
              لا توجد مواعيد مطابقة لخيارات البحث
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
              لم يتم العثور على أي حجز مسجل لهذا الطبيب أو التخصص في التاريخ المحدد، أو قد تم تصفية كافة النتائج.
            </Typography>
          </Box>
          <Button
            variant="outlined"
            color="primary"
            onClick={handleResetFilters}
            sx={{ borderRadius: '10px', fontWeight: 700 }}
          >
            إعادة ضبط كافة الفلاتر
          </Button>
        </Paper>
      ) : (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {filteredAppointments.map((apt) => (
            <AppointmentCard
              key={apt.id}
              appointment={apt}
              onPay={setPayingAppointment}
              onViewReceipt={setReceiptAppointment}
              onViewDetails={setDetailsAppointment}
              onConfirmArrival={handleConfirmArrival}
              onCancel={handleCancelAppointment}
              onMarkNoShow={handleMarkNoShow}
            />
          ))}
        </Box>
      )}

      {/* ── Dialogs ──────────────────────────────────────────────────────── */}
      <PaymentDialog
        open={Boolean(payingAppointment)}
        appointment={payingAppointment}
        onClose={() => setPayingAppointment(null)}
        onConfirm={handleConfirmPayment}
        isSubmitting={isPaying}
      />

      <InvoiceReceiptDialog
        open={Boolean(receiptAppointment)}
        appointment={receiptAppointment}
        onClose={() => setReceiptAppointment(null)}
      />

      <AppointmentDetailsDialog
        open={Boolean(detailsAppointment)}
        appointment={detailsAppointment}
        onClose={() => setDetailsAppointment(null)}
      />

      {/* ── Feedback Snackbar ────────────────────────────────────────────── */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          severity={snackbar.severity}
          variant="filled"
          sx={{ width: '100%', borderRadius: '12px', fontWeight: 700 }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
