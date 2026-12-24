/**
 * AppointmentDetailsPage
 * Doctor consultation workspace: displays patient profile, read-only medical history,
 * medical record form (Symptoms, Diagnosis, Treatment), and optional prescription builder.
 */

import { useState, useEffect, useMemo } from 'react';
import { NavLink, useParams, useNavigate } from 'react-router';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Alert from '@mui/material/Alert';
import Snackbar from '@mui/material/Snackbar';
import Skeleton from '@mui/material/Skeleton';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ScheduleIcon from '@mui/icons-material/Schedule';
import AssignmentTurnedInIcon from '@mui/icons-material/AssignmentTurnedIn';
import RefreshIcon from '@mui/icons-material/Refresh';

import { useDoctorProfile } from '../appointments/hooks/useDoctorAppointments';
import {
  useAppointmentDetails,
  useMedicalHistory,
  useCompleteAppointment,
} from './hooks/useAppointmentDetails';
import { PatientSummaryCard } from './components/patient_summary_card';
import { MedicalHistoryPanel } from './components/medical_history_panel';
import { MedicalRecordForm } from './components/medical_record_form';
import { PrescriptionSection } from './components/prescription_section';
import { AddMedicationDialog } from './components/add_medication_dialog';
import { CompleteVisitDialog } from './components/complete_visit_dialog';

const EMPTY_RECORD = {
  symptoms: '',
  diagnosis: '',
  treatment: '',
};

function getDraftKey(appointmentId) {
  return `clinic_visit_draft_${appointmentId}`;
}

export default function AppointmentDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  // --- Queries & Mutations ---
  const { data: doctorProfile } = useDoctorProfile();
  const {
    data: details,
    isLoading,
    isError,
    error,
    refetch,
  } = useAppointmentDetails(id);
  const completeMutation = useCompleteAppointment();

  // --- Form & Dialog State ---
  const [medicalRecord, setMedicalRecord] = useState(EMPTY_RECORD);
  const [medications, setMedications] = useState([]);
  const [fieldErrors, setFieldErrors] = useState({});
  const [lastSavedAt, setLastSavedAt] = useState('');
  const [addMedOpen, setAddMedOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [historyPage, setHistoryPage] = useState(1);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  const appointment = details?.appointment;
  const patient = details?.patient;

  const isReadOnly = Boolean(
    appointment?.isCompleted || appointment?.isCancelled || appointment?.isNoShow
  );

  const doctorName = doctorProfile?.fullName || doctorProfile?.name || '';
  const patientId = patient?.id || '';
  const doctorId = doctorProfile?.id || appointment?.doctorId || '';

  const {
    data: medicalHistory,
    isLoading: isHistoryLoading,
    isError: isHistoryError,
    error: historyError,
    refetch: refetchHistory,
  } = useMedicalHistory({
    patientId,
    doctorId,
    pageNumber: historyPage,
    pageSize: 3,
  });

  // Hydrate form from completed record or saved local draft
  useEffect(() => {
    if (!id || !details) return;

    if (details.medicalRecord || details.prescription) {
      setMedicalRecord({
        symptoms: details.medicalRecord?.symptoms || '',
        diagnosis: details.medicalRecord?.diagnosis || '',
        treatment: details.medicalRecord?.treatment || '',
      });
      setMedications(
        Array.isArray(details.prescription?.items) ? details.prescription.items : []
      );
      return;
    }

    try {
      const saved = localStorage.getItem(getDraftKey(id));
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.medicalRecord) setMedicalRecord(parsed.medicalRecord);
        if (Array.isArray(parsed.medications)) setMedications(parsed.medications);
      }
    } catch {
      // Ignore malformed draft
    }
  }, [id, details]);

  // Debounced auto-save draft to localStorage while editing
  useEffect(() => {
    if (!id || isReadOnly || !details) return;
    const hasContent =
      medicalRecord.symptoms.trim() ||
      medicalRecord.diagnosis.trim() ||
      medicalRecord.treatment.trim() ||
      medications.length > 0;
    if (!hasContent) return;

    const timer = setTimeout(() => {
      try {
        localStorage.setItem(
          getDraftKey(id),
          JSON.stringify({ medicalRecord, medications })
        );
        const nowStr = new Date().toLocaleTimeString('ar-SA', {
          hour: '2-digit',
          minute: '2-digit',
        });
        setLastSavedAt(nowStr);
      } catch {
        // Ignore storage quota errors
      }
    }, 600);

    return () => clearTimeout(timer);
  }, [id, isReadOnly, details, medicalRecord, medications]);

  const handleRecordChange = (field, value) => {
    setMedicalRecord((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handleAddMedication = (med) => {
    setMedications((prev) => [...prev, med]);
  };

  const handleRemoveMedication = (index) => {
    setMedications((prev) => prev.filter((_, idx) => idx !== index));
  };

  const validateMedicalRecord = () => {
    const nextErrors = {};
    if (!medicalRecord.symptoms.trim()) {
      nextErrors.symptoms = 'يرجى إدخال الأعراض والشكوى السريرية.';
    }
    if (!medicalRecord.diagnosis.trim()) {
      nextErrors.diagnosis = 'يرجى إدخال التشخيص الطبي.';
    }
    if (!medicalRecord.treatment.trim()) {
      nextErrors.treatment = 'يرجى إدخال الخطة العلاجية والتوصيات.';
    }
    setFieldErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleOpenConfirm = () => {
    if (!validateMedicalRecord()) {
      setSnackbar({
        open: true,
        message: 'يرجى استكمال الأعراض والتشخيص والخطة العلاجية قبل الاعتماد.',
        severity: 'error',
      });
      return;
    }
    setConfirmOpen(true);
  };

  const payload = useMemo(() => {
    const prescriptionNotes = medications
      .filter((m) => m.notes?.trim())
      .map((m) => `${m.medicineName}: ${m.notes.trim()}`)
      .join('\n');

    return {
      medicalRecord: {
        symptoms: medicalRecord.symptoms.trim(),
        diagnosis: medicalRecord.diagnosis.trim(),
        treatment: medicalRecord.treatment.trim(),
      },
      prescription:
        medications.length > 0
          ? {
              ...(prescriptionNotes ? { notes: prescriptionNotes } : {}),
              items: medications.map(
                ({ medicineName, dosage, frequency, duration, route, instructions }) => ({
                  medicineName,
                  dosage: dosage || '',
                  frequency: frequency || '',
                  duration: duration || '',
                  route: route || '',
                  instructions: instructions || '',
                })
              ),
            }
          : null,
    };
  }, [medicalRecord, medications]);

  const handleCompleteVisit = async () => {
    try {
      await completeMutation.mutateAsync({ appointmentId: id, payload });
      try {
        localStorage.removeItem(getDraftKey(id));
      } catch {
        // Ignore
      }
      setConfirmOpen(false);
      setSnackbar({
        open: true,
        message: 'تم اعتماد الكشف الطبي وحفظ السجل والوصفة بنجاح.',
        severity: 'success',
      });
      setTimeout(() => {
        navigate('/doctor/appointments');
      }, 900);
    } catch (err) {
      setConfirmOpen(false);
      setSnackbar({
        open: true,
        message:
          err?.response?.data?.message ||
          err?.message ||
          'حدث خطأ أثناء إنهاء الكشف الطبي.',
        severity: 'error',
      });
    }
  };

  // --- Loading State ---
  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
        <Skeleton variant="rounded" height={56} sx={{ borderRadius: '14px' }} />
        <Skeleton variant="rounded" height={180} sx={{ borderRadius: '16px' }} />
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '5fr 7fr' }, gap: 3 }}>
          <Skeleton variant="rounded" height={380} sx={{ borderRadius: '16px' }} />
          <Skeleton variant="rounded" height={480} sx={{ borderRadius: '16px' }} />
        </Box>
      </Box>
    );
  }

  // --- Error State ---
  if (isError || !details) {
    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
        <Box>
          <Button
            component={NavLink}
            to="/doctor/appointments"
            variant="text"
            color="primary"
            startIcon={<ArrowForwardIcon />}
          >
            العودة لجدول المواعيد
          </Button>
        </Box>
        <Alert
          severity="error"
          action={
            <Button color="inherit" size="small" startIcon={<RefreshIcon />} onClick={() => refetch()}>
              إعادة المحاولة
            </Button>
          }
          sx={{ borderRadius: '12px' }}
        >
          {error?.message || 'تعذر تحميل تفاصيل الموعد. يرجى التحقق من الاتصال أو صحة معرف الموعد.'}
        </Alert>
      </Box>
    );
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, pb: 4 }}>
      {/* Top Context & Action Bar */}
      <Paper
        elevation={0}
        sx={{
          p: 2,
          borderRadius: '14px',
          border: '1px solid var(--border-subtle, #e4ebe9)',
          bgcolor: '#ffffff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 2,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 1.5 }}>
          <Button
            component={NavLink}
            to="/doctor/appointments"
            variant="text"
            color="primary"
            startIcon={<ArrowForwardIcon />}
            sx={{ fontWeight: 700 ,gap: 1.5}}
          >
            العودة للمواعيد
          </Button>

          <Chip
            label={appointment.statusLabel}
            size="small"
            sx={{
              bgcolor: appointment.statusMeta.bgcolor,
              color: appointment.statusMeta.color,
              border: `1px solid ${appointment.statusMeta.borderColor}`,
              fontWeight: 700,
            }}
          />
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 1.5 }}>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              px: 1.5,
              py: 0.75,
              borderRadius: '10px',
              bgcolor: '#f8fafc',
              border: '1px solid var(--border-subtle, #e4ebe9)',
            }}
          >
            <ScheduleIcon sx={{ fontSize: 18, color: 'primary.main' }} />
            <Typography variant="body2" sx={{ fontWeight: 700 }}>
              {appointment.timeRangeFormatted}
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              | المدة: {appointment.duration}
            </Typography>
          </Box>

          {!isReadOnly && (
            <Button
              variant="contained"
              color="primary"
              startIcon={<AssignmentTurnedInIcon />}
              onClick={handleOpenConfirm}
              disabled={completeMutation.isPending}
              sx={{ fontWeight: 700 ,gap: 1.5}}
            >
              إنهاء واعتماد الكشف الطبي
            </Button>
          )}
        </Box>
      </Paper>

      {/* Read-only banner for completed/closed appointments */}
      {isReadOnly && (
        <Alert severity="info" sx={{ borderRadius: '12px', fontWeight: 600 }}>
          {appointment?.isCompleted
            ? 'هذا الموعد مكتمل — يتم عرض السجل الطبي والوصفة الطبية في وضع القراءة فقط.'
            : 'هذا الموعد مغلق — يتم عرض التفاصيل في وضع القراءة فقط.'}
        </Alert>
      )}

      {/* Patient Profile & Vitals Snapshot */}
      <PatientSummaryCard
        patient={patient}
        appointment={appointment}
        doctorName={doctorName}
      />

      {/* Two-Column Clinical Workspace */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', lg: '5fr 7fr' },
          gap: 3,
          alignItems: 'start',
        }}
      >
        {/* Right Column (Start in RTL): Medical History */}
        <MedicalHistoryPanel
          visits={medicalHistory?.visits || []}
          pageNumber={medicalHistory?.pageNumber || historyPage}
          totalPages={medicalHistory?.totalPages || 0}
          totalCount={medicalHistory?.totalCount || 0}
          isLoading={isHistoryLoading}
          isError={isHistoryError}
          error={historyError}
          hasRequiredIds={Boolean(patientId && doctorId)}
          onPageChange={setHistoryPage}
          onRetry={refetchHistory}
        />

        {/* Left Column (End in RTL): Medical Record & Prescriptions */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          <MedicalRecordForm
            values={medicalRecord}
            errors={fieldErrors}
            onChange={handleRecordChange}
            disabled={isReadOnly}
            doctorName={doctorName}
            lastSavedAt={lastSavedAt}
          />

          <PrescriptionSection
            medications={medications}
            onOpenAddDialog={() => setAddMedOpen(true)}
            onRemoveMedication={handleRemoveMedication}
            disabled={isReadOnly}
          />

          {!isReadOnly && (
            <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
              <Button
                variant="contained"
                color="primary"
                size="large"
                startIcon={<AssignmentTurnedInIcon />}
                onClick={handleOpenConfirm}
                disabled={completeMutation.isPending}
                sx={{ fontWeight: 700, px: 4, gap: 1.5 }}
              >
                إنهاء واعتماد الكشف الطبي
              </Button>
            </Box>
          )}
        </Box>
      </Box>

      {/* Modals */}
      <AddMedicationDialog
        open={addMedOpen}
        onClose={() => setAddMedOpen(false)}
        onAdd={handleAddMedication}
      />

      <CompleteVisitDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleCompleteVisit}
        patientName={patient?.name || ''}
        fileNumber={appointment?.fileNumber || ''}
        medicationsCount={medications.length}
        isSubmitting={completeMutation.isPending}
      />

      {/* Feedback Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          severity={snackbar.severity}
          onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
          sx={{ width: '100%', fontWeight: 600 }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
