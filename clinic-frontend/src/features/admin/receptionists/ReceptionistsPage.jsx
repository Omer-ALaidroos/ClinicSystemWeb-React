/**
 * ReceptionistsPage Component
 * Admin Receptionists Management Page.
 * Displays summary strip, custom table with live search/filters,
 * and handles adding, editing, deactivating, and restoring receptionist accounts.
 */

import { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Alert from '@mui/material/Alert';
import Snackbar from '@mui/material/Snackbar';
import PersonAddIcon from '@mui/icons-material/PersonAdd';

import { ReceptionistsSummaryStrip } from './components/receptionists_summary_strip';
import { ReceptionistsTable } from './components/receptionists_table';
import { AddReceptionistDialog } from './components/add_receptionist_dialog';
import { EditReceptionistDialog } from './components/edit_receptionist_dialog';
import {
  useReceptionists,
  useDeactivateReceptionist,
  useRestoreReceptionist,
} from './hooks/useReceptionists';

export default function ReceptionistsPage() {
  const [openAddModal, setOpenAddModal] = useState(false);
  const [editingReceptionist, setEditingReceptionist] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  // Load receptionists from API
  const { data: receptionistsData, isLoading, isError, error, refetch } = useReceptionists();
  const receptionists = receptionistsData ?? [];

  // Mutations
  const { mutateAsync: deactivateMutation } = useDeactivateReceptionist();
  const { mutateAsync: restoreMutation } = useRestoreReceptionist();

  // Summary counts
  const total = receptionists.length;
  const active = receptionists.filter((r) => r.isActive).length;
  const inactive = receptionists.filter((r) => !r.isActive).length;

  const showSnackbar = (message, severity = 'success') => {
    setSnackbar({ open: true, message, severity });
  };

  const handleCreated = (name) => {
    showSnackbar(`تمت إضافة موظف الاستقبال "${name}" بنجاح`);
  };

  const handleUpdated = (name) => {
    showSnackbar(`تم تحديث بيانات "${name}" بنجاح`);
  };

  const handleDeactivate = async (rec) => {
    if (window.confirm(`هل أنت متأكد من تعطيل حساب "${rec.fullName}"؟`)) {
      try {
        await deactivateMutation(rec.id);
        showSnackbar(`تم تعطيل حساب "${rec.fullName}" بنجاح.`, 'info');
      } catch (err) {
        showSnackbar(err.message || 'تعذر تعطيل الحساب.', 'error');
      }
    }
  };

  const handleRestore = async (rec) => {
    try {
      await restoreMutation(rec.id);
      showSnackbar(`تمت إعادة تفعيل حساب "${rec.fullName}" بنجاح.`);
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
              سجل موظفي الاستقبال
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
            إدارة بيانات موظفي الاستقبال المصرحين وصلاحيات الوصول
          </Typography>
        </Box>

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
          إضافة موظف جديد
        </Button>
      </Box>

      {/* ── Summary Statistics Strip ─────────────────────────────────────── */}
      <ReceptionistsSummaryStrip
        total={total}
        active={active}
        inactive={inactive}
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
          {error?.message || 'تعذّر تحميل قائمة موظفي الاستقبال. يرجى التحقق من اتصال الخادم وإعادة المحاولة.'}
        </Alert>
      )}

      {/* ── Main Receptionists Table ─────────────────────────────────────── */}
      <ReceptionistsTable
        receptionists={receptionists}
        isLoading={isLoading}
        onEdit={(rec) => setEditingReceptionist(rec)}
        onDeactivate={handleDeactivate}
        onRestore={handleRestore}
        onAddNew={() => setOpenAddModal(true)}
      />

      {/* ── Add Receptionist Dialog ──────────────────────────────────────── */}
      <AddReceptionistDialog
        open={openAddModal}
        onClose={() => setOpenAddModal(false)}
        onSuccess={handleCreated}
      />

      {/* ── Edit Receptionist Dialog ─────────────────────────────────────── */}
      <EditReceptionistDialog
        open={Boolean(editingReceptionist)}
        receptionist={editingReceptionist}
        onClose={() => setEditingReceptionist(null)}
        onSuccess={handleUpdated}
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
          sx={{ width: '100%', fontWeight: 700, gap: 1, display: 'flex', alignItems: 'center' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
