/**
 * DoctorSummaryBanner
 * Displays the doctor schedule title, scheduled count pill, and 4 quick summary stat cards.
 */

import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';

export function DoctorSummaryBanner({ stats, doctorName, specialtyName }) {
  const { total = 0, scheduled = 0, completed = 0, clinicHours = '08:00 - 14:00' } = stats || {};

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
        flexDirection: { xs: 'column', lg: 'row' },
        alignItems: { xs: 'stretch', lg: 'center' },
        justifyContent: 'space-between',
        gap: 2.5,
      }}
    >
      <Box>
        <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 1.5 }}>
          <Typography variant="h5" sx={{ fontWeight: 800, color: 'text.primary' }}>
            جدول مواعيد العيادة
          </Typography>
          <Chip
            label={`${total} مواعيد مجدولة`}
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
          متابعة وإدارة كشوفات واستشارات المرضى ليومك السريري مع فتح السجلات الطبية مباشرة
        </Typography>
      </Box>

      {/* 4 Summary Stat Cards */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: 'repeat(4, 1fr)' },
          gap: 1.25,
          bgcolor: '#f8fafc',
          p: 1,
          borderRadius: '14px',
          border: '1px solid var(--border-subtle, #e4ebe9)',
          minWidth: { lg: 440 },
        }}
      >
        <StatBox label="إجمالي اليوم" value={total} color="#0f172a" />
        <StatBox label="قيد الانتظار" value={scheduled} color="#2563eb" />
        <StatBox label="مكتمل" value={completed} color="#16a34a" />
        <StatBox label="ساعات العيادة" value={clinicHours} color="#006952" compact />
      </Box>
    </Paper>
  );
}

function StatBox({ label, value, color, compact = false }) {
  return (
    <Box
      sx={{
        bgcolor: '#ffffff',
        px: 1.5,
        py: 1,
        borderRadius: '10px',
        border: '1px solid #f1f5f9',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
      }}
    >
      <Typography sx={{ fontSize: '0.72rem', fontWeight: 600, color: '#64748b', mb: 0.25 }}>
        {label}
      </Typography>
      <Typography
        sx={{
          fontSize: compact ? '0.85rem' : '1.2rem',
          fontWeight: 800,
          color,
          lineHeight: 1.25,
          direction: 'ltr',
        }}
      >
        {value}
      </Typography>
    </Box>
  );
}
