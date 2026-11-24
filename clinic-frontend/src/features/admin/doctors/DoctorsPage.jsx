/**
 * DoctorsPage Component
 * Admin Doctors Management Page.
 * Displays summary strip, custom doctors table with live search/filters,
 * and handles adding, editing, deactivating, and restoring doctors.
 */

import { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Alert from '@mui/material/Alert';
import Snackbar from '@mui/material/Snackbar';
import { NavLink } from 'react-router';
import MedicalServicesIcon from '@mui/icons-material/MedicalServices';
import PersonAddIcon from '@mui/icons-material/PersonAdd';

import { DoctorsSummaryStrip } from './components/doctors_summary_strip';
import { DoctorsTable } from './components/doctors_table';
import { AddDoctorDialog } from './components/add_doctor_dialog';
import { EditDoctorDialog } from './components/edit_doctor_dialog';
import { DoctorScheduleDialog } from './components/doctor_schedule_dialog';
import {
  useDoctors,
  useDeactivateDoctor,
  useRestoreDoctor,
} from './hooks/useDoctors';
import { useSpecialties } from '../speciality/hooks/useSpecialties';

export default function DoctorsPage() {
  const [openAddModal, setOpenAddModal] = useState(false);
  const [editingDoctor, setEditingDoctor] = useState(null);
  const [scheduleDoctor, setScheduleDoctor] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  // Load doctors from API
  const { data: doctorsData, isLoading, isError, error, refetch } = useDoctors();
  const doctors = doctorsData ?? [];

  // Load specialties for filters & counts
  const { data: specialtiesData } = useSpecialties();
  const specialties = specialtiesData?.specialties ?? [];

  // Mutations
  const { mutateAsync: deactivateMutation } = useDeactivateDoctor();
  const { mutateAsync: restoreMutation } = useRestoreDoctor();

  // Summary counts
  const totalDoctors = doctors.length;
  const activeDoctors = doctors.filter((d) => d.isActive).length;
  const inactiveDoctors = doctors.filter((d) => !d.isActive).length;

  const showSnackbar = (message, severity = 'success') => {
    setSnackbar({ open: true, message, severity });
  };

  const handleDoctorCreated = (doctorName) => {
    showSnackbar(`تمت إضافة الطبيب "${doctorName}" بنجاح`);
  };

  const handleDoctorUpdated = (doctorName) => {
    showSnackbar(`تم تحديث بيانات الطبيب "${doctorName}" بنجاح`);
  };

  const handleDeactivate = async (doctor) => {
    if (window.confirm(`هل أنت متأكد من تعطيل حساب الطبيب "${doctor.fullName}"؟`)) {
      try {
        await deactivateMutation(doctor.id);
        showSnackbar(`تم تعطيل حساب الطبيب "${doctor.fullName}" بنجاح.`, 'info');
      } catch (err) {
        showSnackbar(err.message || 'تعذر تعطيل الحساب.', 'error');
      }
    }
  };

  const handleRestore = async (doctor) => {
    try {
      await restoreMutation(doctor.id);
      showSnackbar(`تمت إعادة تفعيل حساب الطبيب "${doctor.fullName}" بنجاح.`);
    } catch (err) {
      showSnackbar(err.message || 'تعذر إعادة تفعيل الحساب.', 'error');
    }
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3.5 }}>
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
              سجل الكادر الطبي والأطباء
            </Typography>
            <Box
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 0.75,
                px: 1.25,
                py: 0.25,
                borderRadius: '99px',
                bgcolor: 'var(--surface-container-low, #e5f8f3)',
                color: 'primary.main',
                fontSize: '0.75rem',
                fontWeight: 700,
              }}
            >
              <Box
                sx={{
                  width: 6,
                  height: 6,
                  borderRadius: '50%',
                  bgcolor: '#16a36a',
                }}
              />
              محدّث
            </Box>
          </Box>
          <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
            إدارة بيانات الأطباء المصرحين، توزيع التخصصات السريرية، وأرقام تراخيص المزاولة
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
          <Button
            component={NavLink}
            to="/admin/speciality"
            variant="outlined"
            color="primary"
            startIcon={<MedicalServicesIcon />}
            sx={{
              fontWeight: 700,
              px: 2,
              py: 1,
              borderRadius: '10px',
              gap: 1,
              '& .MuiButton-startIcon': { margin: 0 },
            }}
          >
            التخصصات الطبية ({specialties.length})
          </Button>

          <Button
            variant="contained"
            color="primary"
            onClick={() => setOpenAddModal(true)}
            startIcon={<PersonAddIcon />}
            sx={{
              fontWeight: 700,
              px: 2.5,
              py: 1,
              borderRadius: '10px',
              gap: 1,
              '& .MuiButton-startIcon': { margin: 0 },
            }}
          >
            إضافة طبيب جديد
          </Button>
        </Box>
      </Box>

      {/* ── Summary Statistics Strip ─────────────────────────────────────── */}
      <DoctorsSummaryStrip
        totalDoctors={totalDoctors}
        activeDoctors={activeDoctors}
        inactiveDoctors={inactiveDoctors}
        isLoading={isLoading}
      />

      {/* ── Error State ─────────────────────────────────────────────────── */}
      {isError && (
        <Alert
          severity="error"
          action={
            <Button color="inherit" size="small" onClick={() => refetch()}>
              إعادة المحاولة
            </Button>
          }
        >
          {error?.message || 'تعذّر تحميل قائمة الأطباء. يرجى التحقق من اتصال الخادم وإعادة المحاولة.'}
        </Alert>
      )}

      {/* ── Main Doctors Custom Table ─────────────────────────────────────── */}
      <DoctorsTable
        doctors={doctors}
        specialties={specialties}
        isLoading={isLoading}
        onEdit={(doc) => setEditingDoctor(doc)}
        onDeactivate={handleDeactivate}
        onRestore={handleRestore}
        onAddNew={() => setOpenAddModal(true)}
        onViewSchedule={(doc) => setScheduleDoctor(doc)}
      />

      {/* ── Doctor Schedule Dialog ───────────────────────────────────────── */}
      <DoctorScheduleDialog
        open={Boolean(scheduleDoctor)}
        doctor={scheduleDoctor}
        onClose={() => setScheduleDoctor(null)}
        onShowToast={(msg) => showSnackbar(msg)}
      />

      {/* ── Add Doctor Dialog ────────────────────────────────────────────── */}
      <AddDoctorDialog
        open={openAddModal}
        onClose={() => setOpenAddModal(false)}
        onSuccess={handleDoctorCreated}
      />

      {/* ── Edit Doctor Dialog ───────────────────────────────────────────── */}
      <EditDoctorDialog
        open={Boolean(editingDoctor)}
        doctor={editingDoctor}
        onClose={() => setEditingDoctor(null)}
        onSuccess={handleDoctorUpdated}
      />

      {/* ── Success/Feedback Snackbar ────────────────────────────────────── */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
          severity={snackbar.severity}
          variant="filled"
          sx={{ width: '100%', fontWeight: 700,gap: 1, display: 'flex', alignItems: 'center' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
