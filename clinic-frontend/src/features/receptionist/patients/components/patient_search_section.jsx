/**
 * PatientSearchSection Component
 * Step 1 of Reception Flow: Search patients by phone or name to prevent duplicates,
 * select an existing patient, or open QuickRegisterDialog when not found.
 */

import { useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Alert from '@mui/material/Alert';
import Skeleton from '@mui/material/Skeleton';
import InputAdornment from '@mui/material/InputAdornment';
import SearchIcon from '@mui/icons-material/Search';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import PhoneIcon from '@mui/icons-material/Phone';
import PersonIcon from '@mui/icons-material/Person';
import ClearIcon from '@mui/icons-material/Clear';
import IconButton from '@mui/material/IconButton';

import { useSearchPatients } from '../hooks/useReceptionPatients';

export function PatientSearchSection({
  searchQuery,
  onSearchQueryChange,
  selectedPatient,
  onSelectPatient,
  onOpenQuickRegister,
}) {
  const [debouncedQuery, setDebouncedQuery] = useState(searchQuery);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchQuery);
    }, 350);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const trimmed = debouncedQuery.trim();
  const {
    data: patients = [],
    isLoading,
    isError,
    error,
  } = useSearchPatients(debouncedQuery, true);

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
        gap: 2,
      }}
    >
      {/* Section Header */}
      <Box
        sx={{
          display: 'flex',
          alignItems: { xs: 'flex-start', sm: 'center' },
          justifyContent: 'space-between',
          flexDirection: { xs: 'column', sm: 'row' },
          gap: 1.5,
        }}
      >
        <Box>
          <Typography variant="h6" sx={{ fontWeight: 800, fontSize: '1.05rem', color: 'text.primary' }}>
            1. البحث عن المريض أو تسجيل مريض جديد
          </Typography>
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            ابحث أولاً برقم الجوال أو الاسم لتجنب تكرار الملفات الطبية
          </Typography>
        </Box>

        <Button
          variant="outlined"
          color="primary"
          startIcon={<PersonAddIcon />}
          onClick={() => onOpenQuickRegister?.(searchQuery)}
          sx={{ fontWeight: 700, borderRadius: '10px', flexShrink: 0 ,gap: 1}}
        >
          تسجيل مريض جديد
        </Button>
      </Box>

      {/* Search Input */}
      <TextField
        value={searchQuery}
        onChange={(e) => onSearchQueryChange(e.target.value)}
        placeholder="ابحث برقم الجوال (مثال: 777123456) أو اسم المريض..."
        fullWidth
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon sx={{ color: 'primary.main' }} />
            </InputAdornment>
          ),
          endAdornment: searchQuery ? (
            <InputAdornment position="end">
              <IconButton size="small" onClick={() => onSearchQueryChange('')}>
                <ClearIcon fontSize="small" />
              </IconButton>
            </InputAdornment>
          ) : null,
        }}
      />

      {/* Search States */}
      {trimmed.length > 0 && trimmed.length < 2 && (
        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
          أدخل حرفين أو رقمين على الأقل لبدء البحث...
        </Typography>
      )}

      {isError && (
        <Alert severity="error" sx={{ borderRadius: '10px' }}>
          {error?.message || 'تعذر البحث عن المرضى.'}
        </Alert>
      )}

      {isLoading && trimmed.length >= 2 && (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          {[1, 2].map((i) => (
            <Skeleton key={i} variant="rounded" height={68} sx={{ borderRadius: '12px' }} />
          ))}
        </Box>
      )}

      {!isLoading && !isError && trimmed.length >= 2 && patients.length === 0 && (
        <Box
          sx={{
            p: 3,
            borderRadius: '12px',
            bgcolor: '#f8fafc',
            border: '1px dashed #cbd5e1',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 1.25,
          }}
        >
          <Typography variant="body2" sx={{ fontWeight: 700, color: 'text.primary' }}>
            لم يتم العثور على مريض مطابق للبحث &quot;{trimmed}&quot;
          </Typography>
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            يمكنك تسجيله الآن كملف مريض جديد بدون كلمة مرور وحجز موعده مباشرة.
          </Typography>
          <Button
            variant="contained"
            color="primary"
            startIcon={<PersonAddIcon />}
            onClick={() => onOpenQuickRegister?.(trimmed)}
            sx={{ fontWeight: 700, mt: 0.5 ,gap: 1}}
          >
            تسجيل مريض جديد بهذه البيانات
          </Button>
        </Box>
      )}

      {!isLoading && patients.length > 0 && (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
          {patients.map((patient) => {
            const isSelected = selectedPatient?.id === patient.id;
            return (
              <Box
                key={patient.id}
                onClick={() => onSelectPatient?.(patient)}
                sx={{
                  p: 2,
                  borderRadius: '12px',
                  border: isSelected ? '2px solid #006952' : '1px solid var(--border-subtle, #e4ebe9)',
                  bgcolor: isSelected ? '#ecfdf5' : '#ffffff',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: { xs: 'flex-start', sm: 'center' },
                  justifyContent: 'space-between',
                  flexDirection: { xs: 'column', sm: 'row' },
                  gap: 1.5,
                  transition: 'all 150ms ease',
                  '&:hover': {
                    borderColor: '#006952',
                    bgcolor: isSelected ? '#ecfdf5' : '#f8fafc',
                  },
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <Box
                    sx={{
                      width: 40,
                      height: 40,
                      borderRadius: '10px',
                      bgcolor: isSelected ? '#006952' : '#e5f8f3',
                      color: isSelected ? '#ffffff' : '#006952',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    {isSelected ? <CheckCircleIcon /> : <PersonIcon />}
                  </Box>
                  <Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
                      <Typography sx={{ fontWeight: 700, fontSize: '0.95rem', color: 'text.primary' }}>
                        {patient.fullName}
                      </Typography>
                      <Chip
                        label={patient.genderLabel}
                        size="small"
                        sx={{ fontSize: '0.7rem', fontWeight: 700, bgcolor: '#f1f5f9' }}
                      />
                      {patient.requiresActivation && (
                        <Chip
                          label="بانتظار تفعيل التطبيق"
                          size="small"
                          sx={{
                            fontSize: '0.7rem',
                            fontWeight: 700,
                            bgcolor: '#fef3c7',
                            color: '#b45309',
                          }}
                        />
                      )}
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 0.5, color: 'text.secondary', fontSize: '0.8rem' }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <PhoneIcon sx={{ fontSize: 14 }} />
                        <span dir="ltr">{patient.phoneNumber || '—'}</span>
                      </Box>
                      {patient.dateOfBirth && (
                        <span>تاريخ الميلاد: {String(patient.dateOfBirth).slice(0, 10)}</span>
                      )}
                    </Box>
                  </Box>
                </Box>

                <Button
                  variant={isSelected ? 'contained' : 'outlined'}
                  color="primary"
                  size="small"
                  sx={{ fontWeight: 700, borderRadius: '8px', flexShrink: 0 }}
                >
                  {isSelected ? 'تم الاختيار' : 'اختيار المريض'}
                </Button>
              </Box>
            );
          })}
        </Box>
      )}
    </Paper>
  );
}
