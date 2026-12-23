/**
 * MedicalHistoryPanel
 * Read-only paginated Electronic Health Record panel showing previous visits
 * (date, symptoms, diagnosis) with nested medications per visit.
 */

import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import Skeleton from '@mui/material/Skeleton';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Pagination from '@mui/material/Pagination';
import ClinicalNotesIcon from '@mui/icons-material/DescriptionOutlined';
import MedicationIcon from '@mui/icons-material/Medication';
import EventRepeatIcon from '@mui/icons-material/EventRepeat';
import EventBusyIcon from '@mui/icons-material/EventBusy';
import RefreshIcon from '@mui/icons-material/Refresh';

export function MedicalHistoryPanel({
  visits = [],
  pageNumber = 1,
  totalPages = 0,
  totalCount = 0,
  isLoading = false,
  isError = false,
  error = null,
  hasRequiredIds = true,
  onPageChange,
  onRetry,
}) {
  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 2, sm: 3 },
        borderRadius: '16px',
        border: '1px solid var(--border-subtle, #e4ebe9)',
        bgcolor: '#ffffff',
        display: 'flex',
        flexDirection: 'column',
        gap: 2.5,
        height: 'fit-content',
      }}
    >
      {/* Header */}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <ClinicalNotesIcon sx={{ color: 'primary.main', fontSize: 22 }} />
          <Typography variant="h6" sx={{ fontWeight: 800, fontSize: '1.05rem', color: 'text.primary' }}>
            السجل والتاريخ المرضي
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          {totalCount > 0 && (
            <Chip
              label={`${totalCount} زيارة`}
              size="small"
              sx={{
                bgcolor: 'var(--surface-container-low, #e5f8f3)',
                color: 'primary.main',
                fontWeight: 700,
                fontSize: '0.72rem',
              }}
            />
          )}
          <Chip
            label="للقراءة فقط"
            size="small"
            sx={{ bgcolor: '#f1f5f9', color: 'text.secondary', fontWeight: 700, fontSize: '0.72rem' }}
          />
        </Box>
      </Box>

      {/* Section Title */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, color: 'text.secondary' }}>
        <EventRepeatIcon sx={{ fontSize: 16, color: 'primary.main' }} />
        <Typography variant="caption" sx={{ fontWeight: 700 }}>
          الزيارات والوصفات السابقة (الأحدث أولاً)
        </Typography>
      </Box>

      {/* Missing IDs Fallback */}
      {!hasRequiredIds && !isLoading && (
        <Box
          sx={{
            p: 2.5,
            borderRadius: '12px',
            bgcolor: '#f8fafc',
            border: '1px dashed #cbd5e1',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 1,
            color: 'text.secondary',
          }}
        >
          <EventBusyIcon sx={{ fontSize: 18, color: '#94a3b8' }} />
          <Typography variant="caption" sx={{ fontWeight: 600 }}>
            تعذر تحديد معرف المريض أو الطبيب لعرض السجل المرضي
          </Typography>
        </Box>
      )}

      {/* Loading State */}
      {hasRequiredIds && isLoading && (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
          <Skeleton variant="rounded" height={108} sx={{ borderRadius: '12px' }} />
          <Skeleton variant="rounded" height={108} sx={{ borderRadius: '12px' }} />
        </Box>
      )}

      {/* Error State */}
      {hasRequiredIds && isError && !isLoading && (
        <Alert
          severity="error"
          action={
            onRetry && (
              <Button color="inherit" size="small" startIcon={<RefreshIcon />} onClick={onRetry}>
                إعادة المحاولة
              </Button>
            )
          }
          sx={{ borderRadius: '12px' }}
        >
          {error?.message || 'تعذر تحميل السجل المرضي للمريض.'}
        </Alert>
      )}

      {/* Empty State */}
      {hasRequiredIds && !isLoading && !isError && visits.length === 0 && (
        <Box
          sx={{
            p: 2.5,
            borderRadius: '12px',
            bgcolor: '#f8fafc',
            border: '1px dashed #cbd5e1',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 1,
            color: 'text.secondary',
          }}
        >
          <EventBusyIcon sx={{ fontSize: 18, color: '#94a3b8' }} />
          <Typography variant="caption" sx={{ fontWeight: 600 }}>
            لا توجد زيارات سابقة مسجلة في ملف المريض
          </Typography>
        </Box>
      )}

      {/* Visits Timeline */}
      {hasRequiredIds && !isLoading && !isError && visits.length > 0 && (
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: 2,
            pr: 2,
            borderRight: '2px solid #e2e8f0',
          }}
        >
          {visits.map((visit, idx) => (
            <Box
              key={`${visit.date}-${idx}`}
              sx={{
                position: 'relative',
                p: 1.75,
                borderRadius: '12px',
                bgcolor: '#f8fafc',
                border: '1px solid #edf2f7',
              }}
            >
              {/* Timeline Dot */}
              <Box
                sx={{
                  position: 'absolute',
                  right: -23,
                  top: 16,
                  width: 10,
                  height: 10,
                  borderRadius: '50%',
                  bgcolor: idx === 0 && pageNumber === 1 ? 'primary.main' : '#94a3b8',
                  border: '2px solid #ffffff',
                }}
              />

              {/* Visit Date */}
              <Typography
                variant="caption"
                sx={{ color: 'primary.main', fontWeight: 700, display: 'block', mb: 0.5 }}
              >
                {visit.date || 'تاريخ غير محدد'}
              </Typography>

              {/* Diagnosis */}
              <Typography variant="body2" sx={{ fontWeight: 800, color: 'text.primary' }}>
                التشخيص: {visit.diagnosis || '—'}
              </Typography>

              {/* Symptoms */}
              {visit.symptoms && (
                <Typography
                  variant="caption"
                  sx={{ color: 'text.secondary', lineHeight: 1.6, display: 'block', mt: 0.5 }}
                >
                  <Box component="span" sx={{ fontWeight: 700, color: 'text.primary' }}>
                    الأعراض:{' '}
                  </Box>
                  {visit.symptoms}
                </Typography>
              )}

              {/* Nested Medications */}
              {visit.medications?.length > 0 && (
                <Box sx={{ mt: 1.25, pt: 1.25, borderTop: '1px dashed #cbd5e1', display: 'flex', flexDirection: 'column', gap: 0.75 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: 'text.secondary' }}>
                    <MedicationIcon sx={{ fontSize: 14, color: 'primary.main' }} />
                    <Typography variant="caption" sx={{ fontWeight: 700 }}>
                      الأدوية الموصوفة ({visit.medications.length})
                    </Typography>
                  </Box>

                  {visit.medications.map((med, medIdx) => (
                    <Box
                      key={`${med.name}-${medIdx}`}
                      sx={{
                        p: 1,
                        borderRadius: '8px',
                        bgcolor: '#ffffff',
                        border: '1px solid #e2e8f0',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 1,
                      }}
                    >
                      <Box>
                        <Typography variant="caption" sx={{ fontWeight: 800, color: 'text.primary', display: 'block' }}>
                          {med.name}
                        </Typography>
                        {(med.dosage || med.frequency) && (
                          <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.7rem' }}>
                            {[med.dosage, med.frequency].filter(Boolean).join(' · ')}
                          </Typography>
                        )}
                      </Box>
                      {med.status && (
                        <Chip
                          label={med.status}
                          size="small"
                          sx={{
                            bgcolor: 'var(--surface-container-low, #e5f8f3)',
                            color: 'primary.main',
                            fontWeight: 700,
                            fontSize: '0.68rem',
                            height: 22,
                          }}
                        />
                      )}
                    </Box>
                  ))}
                </Box>
              )}
            </Box>
          ))}
        </Box>
      )}

      {/* Pagination */}
      {hasRequiredIds && !isLoading && !isError && totalPages > 1 && (
        <Box sx={{ display: 'flex', justifyContent: 'center', pt: 0.5 }}>
          <Pagination
            count={totalPages}
            page={pageNumber}
            onChange={(_, page) => onPageChange?.(page)}
            color="primary"
            size="small"
            shape="rounded"
          />
        </Box>
      )}
    </Paper>
  );
}
