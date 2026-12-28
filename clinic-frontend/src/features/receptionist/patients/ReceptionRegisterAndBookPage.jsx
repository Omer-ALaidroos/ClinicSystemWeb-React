/**
 * ReceptionRegisterAndBookPage
 * Full receptionist workflow for searching/quick-registering a patient
 * and booking a Scheduled appointment with an available doctor slot.
 */

import { useState } from 'react';
import { useNavigate } from 'react-router';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import PersonAddAlt1Icon from '@mui/icons-material/PersonAddAlt1';

import { PatientSearchSection } from './components/patient_search_section';
import { QuickRegisterDialog } from './components/quick_register_dialog';
import { BookAppointmentSection } from '../appointments/components/book_appointment_section';

export default function ReceptionRegisterAndBookPage() {
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [registerDialogOpen, setRegisterDialogOpen] = useState(false);
  const [registerInitialQuery, setRegisterInitialQuery] = useState('');
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  const showSnackbar = (message, severity = 'success') => {
    setSnackbar({ open: true, message, severity });
  };

  const handleOpenQuickRegister = (initial = '') => {
    setRegisterInitialQuery(initial);
    setRegisterDialogOpen(true);
  };

  const handlePatientRegistered = (createdPatient) => {
    setSelectedPatient(createdPatient);
    if (createdPatient?.phoneNumber) {
      setSearchQuery(createdPatient.phoneNumber);
    }
    showSnackbar(
      `تم تسجيل المريض "${createdPatient?.fullName}" بنجاح. يمكنه تفعيل حسابه لاحقاً من التطبيق عبر رقم الجوال.`
    );
  };

  const handleUseSearchInstead = (queryText) => {
    setSearchQuery(queryText || '');
    showSnackbar('تم تحويلك للبحث لاختيار المريض المسجل مسبقاً.', 'info');
  };

  const handleBooked = ({ patient, date, slot }) => {
    showSnackbar(
      `تم حجز الموعد للمريض "${patient.fullName}" بتاريخ ${date} الساعة ${slot.timeStartLabel} بنجاح.`
    );
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      {/* Page Header */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          justifyContent: 'space-between',
          alignItems: { xs: 'flex-start', sm: 'center' },
          gap: 2,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Box
            sx={{
              width: 44,
              height: 44,
              borderRadius: '12px',
              bgcolor: '#ddf5ee',
              color: '#006952',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <PersonAddAlt1Icon sx={{ fontSize: 26 }} />
          </Box>
          <Box>
            <Typography variant="h5" sx={{ fontWeight: 800, color: 'text.primary' }}>
              تسجيل مريض وحجز موعد
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              البحث عن المريض أو تسجيل ملف جديد سريع ثم اختيار الطبيب والوقت المتاح
            </Typography>
          </Box>
        </Box>

        <Button
          variant="outlined"
          color="primary"
          startIcon={<CalendarMonthIcon />}
          onClick={() => navigate('/receptionist/appointments')}
          sx={{ fontWeight: 700, borderRadius: '10px' }}
        >
          العودة لجدول المواعيد
        </Button>
      </Box>

      {/* Step 1: Search / Quick Register */}
      <PatientSearchSection
        searchQuery={searchQuery}
        onSearchQueryChange={setSearchQuery}
        selectedPatient={selectedPatient}
        onSelectPatient={setSelectedPatient}
        onOpenQuickRegister={handleOpenQuickRegister}
      />

      {/* Step 2 & 3: Select Doctor, Date, Slot & Book */}
      <BookAppointmentSection
        selectedPatient={selectedPatient}
        onClearPatient={() => setSelectedPatient(null)}
        onBooked={handleBooked}
      />

      {/* Quick Register Modal */}
      <QuickRegisterDialog
        open={registerDialogOpen}
        initialQuery={registerInitialQuery}
        onClose={() => setRegisterDialogOpen(false)}
        onRegistered={handlePatientRegistered}
        onUseSearchInstead={handleUseSearchInstead}
      />

      {/* Feedback Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={5000}
        onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
      >
        <Alert
          onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
          severity={snackbar.severity}
          variant="filled"
          sx={{ width: '100%', fontWeight: 700 }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
