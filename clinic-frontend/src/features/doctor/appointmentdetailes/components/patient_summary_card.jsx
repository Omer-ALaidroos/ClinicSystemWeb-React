/**
 * PatientSummaryCard
 * Displays patient identity, demographics/vitals chips, and allergy alert banner.
 */

import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import FemaleIcon from '@mui/icons-material/Female';
import MaleIcon from '@mui/icons-material/Male';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';

export function PatientSummaryCard({ patient, appointment, doctorName }) {
  const name = patient?.name || 'مريض غير محدد';
  const initial = name.trim().charAt(0) || 'م';
  const ageGenderText =
    patient?.age !== null && patient?.age !== undefined
      ? `${patient.age} سنة · ${patient.genderLabel}`
      : patient?.genderLabel || 'غير محدد';

  const infoChips = [
    { label: 'العمر والجنس', value: ageGenderText },
    { label: 'رقم الجوال', value: patient?.phone || 'غير مسجل', ltr: true },
    {
      label: 'فصيلة الدم',
      value: patient?.bloodGroup || 'غير محدد',
      highlight: patient?.bloodGroup && patient.bloodGroup !== 'غير محدد',
    },
    { label: 'الطبيب المعالج', value: doctorName || 'غير محدد' },
  ];

  const allergyText = patient?.allergies || 'لا توجد موانع دوائية حادة مسجلة';

  return (
    <Paper
      elevation={0}
      sx={{
        position: 'relative',
        overflow: 'hidden',
        borderRadius: '16px',
        border: '1px solid var(--border-subtle, #e4ebe9)',
        bgcolor: '#ffffff',
        boxShadow: 'var(--shadow-xs, 0 1px 2px rgba(0,0,0,0.04))',
      }}
    >
      {/* Top accent bar */}
      <Box sx={{ height: 4, bgcolor: 'primary.main', width: '100%' }} />

      <Box sx={{ p: { xs: 2, sm: 3 }, display: 'flex', flexDirection: 'column', gap: 2.5 }}>
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', lg: 'row' },
            alignItems: { xs: 'stretch', lg: 'center' },
            justifyContent: 'space-between',
            gap: 2.5,
          }}
        >
          {/* Patient Identity */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Box
              sx={{
                position: 'relative',
                width: 56,
                height: 56,
                borderRadius: '14px',
                bgcolor: 'var(--surface-container-low, #e5f8f3)',
                border: '1px solid #bbf7d0',
                color: 'primary.main',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 800,
                fontSize: '1.4rem',
                flexShrink: 0,
              }}
            >
              {initial}
              <Box
                sx={{
                  position: 'absolute',
                  bottom: -4,
                  left: -4,
                  width: 22,
                  height: 22,
                  borderRadius: '50%',
                  bgcolor: '#ffffff',
                  border: '1px solid var(--border-subtle, #e4ebe9)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
                }}
              >
                {patient?.isFemale ? (
                  <FemaleIcon sx={{ fontSize: 14, color: 'primary.main' }} />
                ) : (
                  <MaleIcon sx={{ fontSize: 14, color: 'primary.main' }} />
                )}
              </Box>
            </Box>

            <Box>
              <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 1 }}>
                <Typography variant="h5" sx={{ fontWeight: 800, color: 'text.primary' }}>
                  {name}
                </Typography>
                <Chip
                  label={`#${appointment?.fileNumber || 'P-0000'}`}
                  size="small"
                  sx={{
                    fontFamily: 'monospace',
                    fontWeight: 700,
                    bgcolor: '#f1f5f9',
                    color: 'text.secondary',
                  }}
                />
              </Box>
              <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.25 }}>
                نوع الموعد: {appointment?.visitType || 'كشف سريري'}
              </Typography>
            </Box>
          </Box>

          {/* 4-Grid Vital Chips */}
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: 'repeat(4, 1fr)' },
              gap: 1.5,
              flex: { lg: '0 1 auto' },
            }}
          >
            {infoChips.map((chip) => (
              <Box
                key={chip.label}
                sx={{
                  p: 1.25,
                  px: 1.75,
                  borderRadius: '12px',
                  bgcolor: '#f8fafc',
                  border: '1px solid var(--border-subtle, #e4ebe9)',
                  minWidth: 120,
                }}
              >
                <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mb: 0.25 }}>
                  {chip.label}
                </Typography>
                <Typography
                  sx={{
                    fontWeight: 700,
                    fontSize: '0.88rem',
                    color: chip.highlight ? 'primary.main' : 'text.primary',
                    direction: chip.ltr ? 'ltr' : 'inherit',
                    textAlign: chip.ltr ? 'right' : 'inherit',
                  }}
                >
                  {chip.value}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>

        {/* Allergy Alert Banner */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 1.5,
            px: 2,
            py: 1.25,
            borderRadius: '12px',
            bgcolor: patient?.allergies ? '#fef2f2' : '#f8fafc',
            border: '1px solid',
            borderColor: patient?.allergies ? '#fecaca' : '#e2e8f0',
            color: patient?.allergies ? '#991b1b' : 'text.secondary',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <WarningAmberIcon
              sx={{
                fontSize: 20,
                color: patient?.allergies ? '#dc2626' : '#64748b',
              }}
            />
            <Typography variant="body2" sx={{ fontWeight: 700 }}>
              تنبيه الحساسية الدوائية:
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 500 }}>
              {allergyText}
            </Typography>
          </Box>
          <Chip
            label="مُسجل ومُوثق"
            size="small"
            sx={{
              fontWeight: 700,
              fontSize: '0.72rem',
              bgcolor: patient?.allergies ? '#fee2e2' : '#e2e8f0',
              color: patient?.allergies ? '#991b1b' : '#475569',
            }}
          />
        </Box>
      </Box>
    </Paper>
  );
}
