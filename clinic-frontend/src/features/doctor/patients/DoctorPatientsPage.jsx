/**
 * DoctorPatientsPage
 * Displays the doctor's distinct patients with debounced search,
 * infinite-scroll pagination, and click-to-navigate to patient details.
 */

import { useState, useMemo, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Skeleton from '@mui/material/Skeleton';
import Alert from '@mui/material/Alert';
import CircularProgress from '@mui/material/CircularProgress';
import RefreshIcon from '@mui/icons-material/Refresh';
import FolderSharedIcon from '@mui/icons-material/FolderShared';
import SearchOffIcon from '@mui/icons-material/SearchOff';

import { useDoctorProfile } from '../appointments/hooks/useDoctorAppointments';
import { useDebouncedValue, useDoctorPatients } from './hooks/useDoctorPatients';
import { DoctorPatientsBanner } from './components/doctor_patients_banner';
import { DoctorPatientsSearch } from './components/doctor_patients_search';
import { DoctorPatientCard } from './components/doctor_patient_card';

const PAGE_SIZE = 12;

export default function DoctorPatientsPage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedSearch = useDebouncedValue(searchQuery, 350);
  const loadMoreRef = useRef(null);

  // Resolve Doctor.Id from /api/doctors/me
  const { data: profile, isLoading: isProfileLoading } = useDoctorProfile();
  const doctorId = profile?.id || null;
  const doctorName = profile?.fullName || '';
  const specialtyName = profile?.specialtyName || '';

  // Paginated infinite query
  const {
    data,
    isLoading: isPatientsLoading,
    isError,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    refetch,
  } = useDoctorPatients(doctorId, debouncedSearch, PAGE_SIZE);

  const patients = useMemo(
    () => data?.pages?.flatMap((page) => page.patients) ?? [],
    [data]
  );

  const totalCount = data?.pages?.[0]?.totalCount ?? 0;
  const isLoading = isProfileLoading || (Boolean(doctorId) && isPatientsLoading);
  const hasSearch = Boolean(debouncedSearch.trim());

  // Infinite scroll observer
  useEffect(() => {
    const sentinel = loadMoreRef.current;
    if (!sentinel || !hasNextPage || isFetchingNextPage) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      },
      { rootMargin: '200px' }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  const handleSelectPatient = (patient) => {
    if (!patient?.patientId) return;
    navigate(`/doctor/patients/${patient.patientId}`);
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      {/* Header Banner */}
      <DoctorPatientsBanner
        totalCount={totalCount}
        doctorName={doctorName}
        specialtyName={specialtyName}
      />

      {/* Search Bar */}
      <DoctorPatientsSearch
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        loadedCount={patients.length}
        totalCount={totalCount}
      />

      {/* Content Area */}
      {isLoading ? (
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)', xl: 'repeat(3, 1fr)' },
            gap: 2,
          }}
        >
          {Array.from({ length: 6 }).map((_, idx) => (
            <Skeleton
              key={idx}
              variant="rounded"
              height={78}
              sx={{ borderRadius: '14px' }}
            />
          ))}
        </Box>
      ) : isError ? (
        <Alert
          severity="error"
          sx={{ borderRadius: '14px', alignItems: 'center' }}
          action={
            <Button
              color="inherit"
              size="small"
              startIcon={<RefreshIcon />}
              onClick={() => refetch()}
              sx={{ fontWeight: 700, gap: 0.5, '& .MuiButton-startIcon': { margin: 0 } }}
            >
              إعادة المحاولة
            </Button>
          }
        >
          {error?.message || 'حدث خطأ أثناء تحميل قائمة المرضى.'}
        </Alert>
      ) : patients.length === 0 ? (
        <Paper
          elevation={0}
          sx={{
            p: 6,
            borderRadius: '16px',
            bgcolor: '#ffffff',
            border: '1px solid var(--border-subtle, #e4ebe9)',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 1.5,
          }}
        >
          {hasSearch ? (
            <>
              <SearchOffIcon sx={{ fontSize: 48, color: '#94a3b8' }} />
              <Typography variant="h6" sx={{ fontWeight: 700, color: 'text.primary' }}>
                لا توجد نتائج مطابقة للبحث
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                لم يتم العثور على مريض يطابق "{debouncedSearch.trim()}"
              </Typography>
              <Button
                variant="outlined"
                size="small"
                onClick={() => setSearchQuery('')}
                sx={{ mt: 1, borderRadius: '10px', fontWeight: 700 }}
              >
                مسح البحث
              </Button>
            </>
          ) : (
            <>
              <FolderSharedIcon sx={{ fontSize: 48, color: '#94a3b8' }} />
              <Typography variant="h6" sx={{ fontWeight: 700, color: 'text.primary' }}>
                لا يوجد مرضى مسجلون حالياً
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                سيظهر هنا المرضى الذين لديهم مواعيد مسجلة معك
              </Typography>
            </>
          )}
        </Paper>
      ) : (
        <>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)', xl: 'repeat(3, 1fr)' },
              gap: 2,
            }}
          >
            {patients.map((patient) => (
              <DoctorPatientCard
                key={patient.patientId}
                patient={patient}
                onSelect={handleSelectPatient}
              />
            ))}
          </Box>

          {/* Infinite Scroll Sentinel & Footer */}
          <Box
            ref={loadMoreRef}
            sx={{
              py: 2,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: 1.5,
            }}
          >
            {isFetchingNextPage ? (
              <>
                <CircularProgress size={22} />
                <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                  جاري تحميل المزيد من المرضى...
                </Typography>
              </>
            ) : hasNextPage ? (
              <Button
                variant="text"
                size="small"
                onClick={() => fetchNextPage()}
                sx={{ fontWeight: 700 }}
              >
                تحميل المزيد
              </Button>
            ) : (
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                تم عرض جميع المرضى ({totalCount})
              </Typography>
            )}
          </Box>
        </>
      )}
    </Box>
  );
}
