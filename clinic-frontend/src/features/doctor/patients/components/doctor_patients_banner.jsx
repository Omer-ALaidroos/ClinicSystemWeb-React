/**
 * DoctorPatientsBanner
 * Displays the Doctor Patients page title, total patients count chip, and doctor info.
 */

import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';

export function DoctorPatientsBanner({ totalCount = 0, doctorName, specialtyName }) {
  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 2, md: 3 },
        borderRadius: '16px',
        bgcolor: '#ffffff',
        border: '1px solid var(--border-subtle, #e4ebe9)',
        boxShadow: 'var(--shadow-sm, 0 1px 8px rgba(0,0,0,0.04))',
        display: 'flex',
        flexDirection: { xs: 'column', sm: 'row' },
        alignItems: { xs: 'flex-start', sm: 'center' },
        justifyContent: 'space-between',
        gap: 2,
      }}
    >
      <Box>
        <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 1.5 }}>
          <Typography variant="h5" sx={{ fontWeight: 800, color: 'text.primary' }}>
            ملفات المرضى
          </Typography>
          <Chip
            label={`${totalCount} مريض`}
            size="small"
            sx={{
              bgcolor: 'var(--surface-container-low, #e5f8f3)',
              color: 'primary.main',
              fontWeight: 700,
              fontSize: '0.78rem',
            }}
          />
        </Box>
        <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.75 }}>
          {doctorName ? `${doctorName}${specialtyName ? ` · ${specialtyName}` : ''} — ` : ''}
          استعراض والبحث في قائمة المرضى المسجلين لديك والوصول السريع إلى ملفاتهم الطبية
        </Typography>
      </Box>
    </Paper>
  );
}
