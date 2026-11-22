/**
 * SpecialityPage Component
 * Admin Medical Specialties Management
 * Fetches specialties from the API via useSpecialties hook (React Query).
 * Handles loading skeletons, error state, empty state, and add/edit dialogs with feedback.
 */

import { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import Skeleton from '@mui/material/Skeleton';
import Alert from '@mui/material/Alert';
import Snackbar from '@mui/material/Snackbar';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import MedicalServicesIcon from '@mui/icons-material/MedicalServices';

import { SpecialityCard } from './components/speciality_card';
import { QuickSummaryStrip } from './components/quick_sammary_strip';
import { AddSpecialtyDialog } from './components/add_specialty_dialog';
import { EditSpecialtyDialog } from './components/edit_specialty_dialog';
import { useSpecialties } from './hooks/useSpecialties';

// ---------------------------------------------------------------------------
// Loading Skeleton — matches the SpecialityCard layout
// ---------------------------------------------------------------------------
function SpecialityCardSkeleton() {
  return (
    <Grid size={{ xs: 12, md: 6, lg: 4 }}>
      <Box
        sx={{
          p: 3,
          borderRadius: '16px',
          border: '1px solid var(--border-subtle, #e4ebe9)',
          bgcolor: '#ffffff',
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
          <Skeleton variant="rounded" width={48} height={48} sx={{ borderRadius: '12px' }} />
          <Skeleton variant="rounded" width={80} height={24} sx={{ borderRadius: '99px' }} />
        </Box>
        <Skeleton variant="text" sx={{ fontSize: '1.05rem', mb: 0.5 }} width="70%" />
        <Skeleton variant="text" sx={{ fontSize: '0.825rem' }} />
        <Skeleton variant="text" sx={{ fontSize: '0.825rem' }} width="80%" />
        <Box sx={{ pt: 2, mt: 1, borderTop: '1px solid var(--border-subtle, #e4ebe9)', display: 'flex', justifyContent: 'space-between' }}>
          <Skeleton variant="text" width={100} />
          <Skeleton variant="text" width={48} />
        </Box>
      </Box>
    </Grid>
  );
}

// ---------------------------------------------------------------------------
// Page Component
// ---------------------------------------------------------------------------
export default function SpecialityPage() {
  const [openAddModal, setOpenAddModal] = useState(false);
  const [editingSpecialty, setEditingSpecialty] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '' });

  const { data, isLoading, isError, error, refetch } = useSpecialties();

  // Derived values from the API response
  const specialties       = data?.specialties       ?? [];
  const totalSpecialties  = data?.totalSpecialties  ?? 0;
  const activeSpecialties = data?.activeSpecialties ?? 0;
  const totalDoctors      = data?.totalDoctors      ?? 0;

  const handleSpecialtyCreated = (specialtyName) => {
    setSnackbar({
      open: true,
      message: `تمت إضافة التخصص "${specialtyName}" بنجاح!`,
    });
  };

  const handleSpecialtyUpdated = (specialtyName) => {
    setSnackbar({
      open: true,
      message: `تم تعديل بيانات التخصص "${specialtyName}" بنجاح!`,
    });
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
          <Typography variant="h5" sx={{ fontWeight: 800, color: 'text.primary' }}>
            التخصصات والأقسام الطبية
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
            إدارة التخصصات السريرية المعتمدة في المستوصف وتوزيع الأطباء عليها
          </Typography>
        </Box>

        <Button
          variant="contained"
          color="primary"
          onClick={() => setOpenAddModal(true)}
          startIcon={<AddCircleIcon />}
          sx={{
            fontWeight: 700,
            px: 2.5,
            py: 1,
            gap: 1,
            '& .MuiButton-startIcon': { margin: 0 },
          }}
        >
          إضافة تخصص
        </Button>
      </Box>

      {/* ── Quick Summary Strip ──────────────────────────────────────────── */}
      <QuickSummaryStrip
        totalSpecialties={totalSpecialties}
        activeSpecialties={activeSpecialties}
        totalDoctors={totalDoctors}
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
          {error?.message || 'تعذّر تحميل التخصصات. يرجى إعادة المحاولة.'}
        </Alert>
      )}

      {/* ── Specialties Grid ─────────────────────────────────────────────── */}
      <Grid container spacing={2.5}>

        {/* Loading skeletons */}
        {isLoading &&
          Array.from({ length: 6 }).map((_, i) => (
            <SpecialityCardSkeleton key={i} />
          ))
        }

        {/* Populated cards */}
        {!isLoading && specialties.map((specialty) => (
          <SpecialityCard
            key={specialty.id}
            speciality={specialty}
            Icon={MedicalServicesIcon}
            onEdit={(spec) => setEditingSpecialty(spec)}
          />
        ))}

        {/* Empty state */}
        {!isLoading && !isError && specialties.length === 0 && (
          <Grid size={12}>
            <Box sx={{ textAlign: 'center', py: 8, color: 'text.secondary' }}>
              <MedicalServicesIcon sx={{ fontSize: 48, opacity: 0.3, mb: 1 }} />
              <Typography variant="body1" sx={{ fontWeight: 600 }}>
                لا توجد تخصصات مسجّلة حتى الآن
              </Typography>
              <Typography variant="body2" sx={{ mt: 0.5 }}>
                ابدأ بإضافة أول تخصص طبي للعيادة
              </Typography>
            </Box>
          </Grid>
        )}

      </Grid>

      {/* ── Add Specialty Dialog ─────────────────────────────────────────── */}
      <AddSpecialtyDialog
        open={openAddModal}
        onClose={() => setOpenAddModal(false)}
        onSuccess={handleSpecialtyCreated}
      />

      {/* ── Edit Specialty Dialog ────────────────────────────────────────── */}
      <EditSpecialtyDialog
        open={Boolean(editingSpecialty)}
        specialty={editingSpecialty}
        onClose={() => setEditingSpecialty(null)}
        onSuccess={handleSpecialtyUpdated}
      />

      {/* ── Success Feedback Snackbar ───────────────────────────────────── */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
          severity="success"
          variant="filled"
          sx={{ width: '100%', fontWeight: 700 }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>

    </Box>
  );
}
