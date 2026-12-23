/**
 * PrescriptionSection
 * Displays the list of prescribed medications for the current visit
 * with add/remove controls.
 */

import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import DeleteIcon from '@mui/icons-material/Delete';
import MedicationIcon from '@mui/icons-material/Medication';
import LocalPharmacyIcon from '@mui/icons-material/LocalPharmacy';

export function PrescriptionSection({
  medications,
  onOpenAddDialog,
  onRemoveMedication,
  disabled,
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
      }}
    >
      {/* Header */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 1.5,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Box
            sx={{
              width: 40,
              height: 40,
              borderRadius: '10px',
              bgcolor: 'var(--surface-container-low, #e5f8f3)',
              color: 'primary.main',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <LocalPharmacyIcon />
          </Box>
          <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Typography variant="h6" sx={{ fontWeight: 800, fontSize: '1.05rem', color: 'text.primary' }}>
                الوصفة الطبية والعلاج الدوائي
              </Typography>
              <Chip
                label="اختياري"
                size="small"
                sx={{ bgcolor: '#f1f5f9', color: 'text.secondary', fontWeight: 700, fontSize: '0.7rem' }}
              />
            </Box>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              إضافة الأدوية الموصوفة للمريض مع الجرعات وتعليمات الاستخدام
            </Typography>
          </Box>
        </Box>

        {!disabled && (
          <Button
            variant="outlined"
            color="primary"
            startIcon={<AddCircleIcon />}
            onClick={onOpenAddDialog}
            sx={{ fontWeight: 700, gap: 1.5 }}
          >
            إضافة دواء جديد
          </Button>
        )}
      </Box>

      {/* Medication Cards */}
      {medications.length === 0 ? (
        <Box
          sx={{
            p: 3,
            borderRadius: '12px',
            bgcolor: '#f8fafc',
            border: '1px dashed #cbd5e1',
            textAlign: 'center',
            color: 'text.secondary',
          }}
        >
          <Typography variant="body2" sx={{ fontWeight: 600 }}>
            لم يتم إضافة أدوية للوصفة الطبية بعد
          </Typography>
          {!disabled && (
            <Typography variant="caption" sx={{ display: 'block', mt: 0.5 }}>
              يمكنك النقر على &quot;إضافة دواء جديد&quot; لإدراج أدوية، أو اعتماد الكشف بدون وصفة دوائية.
            </Typography>
          )}
        </Box>
      ) : (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
          {medications.map((med, index) => (
            <Box
              key={`${med.medicineName}-${index}`}
              sx={{
                p: 2,
                borderRadius: '12px',
                bgcolor: '#f8fafc',
                border: '1px solid var(--border-subtle, #e4ebe9)',
                display: 'flex',
                alignItems: 'flex-start',
                justifyContent: 'space-between',
                gap: 1.5,
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    borderRadius: '10px',
                    bgcolor: '#ffffff',
                    border: '1px solid var(--border-subtle, #e4ebe9)',
                    color: 'primary.main',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <MedicationIcon />
                </Box>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 1 }}>
                    <Typography sx={{ fontWeight: 800, fontSize: '0.95rem', color: 'text.primary' }}>
                      {med.medicineName}
                    </Typography>
                    {med.dosage && (
                      <Chip
                        label={med.dosage}
                        size="small"
                        sx={{
                          bgcolor: 'var(--surface-container-low, #e5f8f3)',
                          color: 'primary.main',
                          border: '1px solid #bbf7d0',
                          fontWeight: 700,
                          fontSize: '0.72rem',
                        }}
                      />
                    )}
                    {med.route && (
                      <Chip
                        label={med.route}
                        size="small"
                        sx={{ bgcolor: '#e2e8f0', color: '#475569', fontWeight: 600, fontSize: '0.72rem' }}
                      />
                    )}
                  </Box>

                  {(med.frequency || med.duration) && (
                    <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                      {med.frequency ? `التكرار: ${med.frequency}` : ''}
                      {med.frequency && med.duration ? ' · ' : ''}
                      {med.duration ? `المدة: ${med.duration}` : ''}
                    </Typography>
                  )}

                  {med.instructions && (
                    <Typography variant="body2" sx={{ fontSize: '0.82rem', color: 'text.primary', mt: 0.25 }}>
                      <Box component="span" sx={{ fontWeight: 700 }}>
                        التعليمات:{' '}
                      </Box>
                      {med.instructions}
                    </Typography>
                  )}

                  {med.notes && (
                    <Typography variant="caption" sx={{ color: '#b45309', fontWeight: 600 }}>
                      ملاحظات الصيدلي: {med.notes}
                    </Typography>
                  )}
                </Box>
              </Box>

              {!disabled && (
                <IconButton
                  color="error"
                  size="small"
                  onClick={() => onRemoveMedication(index)}
                  aria-label="حذف الدواء"
                >
                  <DeleteIcon fontSize="small" />
                </IconButton>
              )}
            </Box>
          ))}
        </Box>
      )}
    </Paper>
  );
}
