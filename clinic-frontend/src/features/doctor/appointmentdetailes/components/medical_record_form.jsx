/**
 * MedicalRecordForm
 * Clinical documentation form for Symptoms, Diagnosis, and Treatment Plan.
 */

import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Chip from '@mui/material/Chip';
import EditNoteIcon from '@mui/icons-material/EditNote';

export function MedicalRecordForm({
  values,
  errors,
  onChange,
  disabled,
  doctorName,
  lastSavedAt,
}) {
  const handleFieldChange = (field) => (event) => {
    onChange(field, event.target.value);
  };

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
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 1.5,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <EditNoteIcon sx={{ color: 'primary.main', fontSize: 24 }} />
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 800, fontSize: '1.05rem', color: 'text.primary' }}>
              توثيق الكشف والتقييم السريري
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              {disabled
                ? 'تم اعتماد السجل الطبي لهذه الزيارة'
                : 'أدخل الأعراض والتشخيص والخطة العلاجية لإتمام الزيارة'}
            </Typography>
          </Box>
        </Box>

        <Chip
          label={
            disabled
              ? 'معتمد ومغلق'
              : lastSavedAt
                ? `حُفظت المسودة (${lastSavedAt})`
                : 'جلسة تحرير نشطة'
          }
          size="small"
          sx={{
            bgcolor: disabled ? '#f0fdf4' : 'var(--surface-container-low, #e5f8f3)',
            color: disabled ? '#16a34a' : 'primary.main',
            fontWeight: 700,
            fontSize: '0.72rem',
          }}
        />
      </Box>

      {/* Field 1: Symptoms */}
      <Box>
        <TextField
          label="الأعراض والشكوى السريرية (Symptoms) *"
          placeholder="اكتب تفاصيل شكوى المريض والأعراض الظاهرة..."
          multiline
          rows={3}
          value={values.symptoms}
          onChange={handleFieldChange('symptoms')}
          error={Boolean(errors?.symptoms)}
          helperText={errors?.symptoms || (doctorName ? `توثيق بواسطة: ${doctorName}` : '')}
          disabled={disabled}
        />
      </Box>

      {/* Field 2: Diagnosis */}
      <Box>
        <TextField
          label="التشخيص الطبي والنتائج السريرية (Diagnosis) *"
          placeholder="أدخل التشخيص الطبي الأولي والتفصيلي والنتائج السريرية..."
          multiline
          rows={3}
          value={values.diagnosis}
          onChange={handleFieldChange('diagnosis')}
          error={Boolean(errors?.diagnosis)}
          helperText={errors?.diagnosis || ''}
          disabled={disabled}
        />
      </Box>

      {/* Field 3: Treatment */}
      <Box>
        <TextField
          label="الخطة العلاجية والتوصيات الطبية (Treatment) *"
          placeholder="أدخل الخطة العلاجية، الفحوصات المطلوبة، وتعليمات المتابعة..."
          multiline
          rows={4}
          value={values.treatment}
          onChange={handleFieldChange('treatment')}
          error={Boolean(errors?.treatment)}
          helperText={errors?.treatment || ''}
          disabled={disabled}
        />
      </Box>
    </Paper>
  );
}
