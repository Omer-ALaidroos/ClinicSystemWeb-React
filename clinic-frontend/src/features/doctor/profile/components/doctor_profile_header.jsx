/**
 * DoctorProfileHeader
 * Read-only header banner displaying the doctor's avatar, full name, specialty, and active status.
 */

import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import MedicalServicesIcon from '@mui/icons-material/MedicalServices';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';

function getInitials(name) {
  const parts = String(name || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return 'د';
  if (parts.length === 1) return parts[0].charAt(0);
  return `${parts[0].charAt(0)}${parts[parts.length - 1].charAt(0)}`;
}

export function DoctorProfileHeader({ profile }) {
  const fullName = profile?.fullName || 'طبيب';
  const specialtyName = profile?.specialtyName || 'غير محدد';
  const isActive = Boolean(profile?.isActive);

  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 2.5, md: 3 },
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
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <Box
          sx={{
            width: 64,
            height: 64,
            borderRadius: '16px',
            bgcolor: 'primary.main',
            color: '#ffffff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 800,
            fontSize: '1.35rem',
            flexShrink: 0,
            boxShadow: '0 4px 12px rgba(0, 105, 82, 0.2)',
          }}
        >
          {getInitials(fullName)}
        </Box>

        <Box>
          <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 1 }}>
            <Typography variant="h5" sx={{ fontWeight: 800, color: 'text.primary' }}>
              {fullName}
            </Typography>
            <Chip
              label={isActive ? 'حساب نشط' : 'حساب غير نشط'}
              size="small"
              icon={<VerifiedUserIcon sx={{ fontSize: 15 }} />}
              sx={{
                bgcolor: isActive ? '#f0fdf4' : '#fef2f2',
                color: isActive ? '#16a34a' : '#dc2626',
                border: `1px solid ${isActive ? '#bbf7d0' : '#fecaca'}`,
                fontWeight: 700,
                fontSize: '0.75rem',
                '& .MuiChip-icon': { color: 'inherit', marginRight: '4px', marginLeft: 0 },
              }}
            />
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mt: 0.75 }}>
            <MedicalServicesIcon sx={{ fontSize: 17, color: 'primary.main' }} />
            <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 600 }}>
              {specialtyName}
            </Typography>
          </Box>
        </Box>
      </Box>

      <Chip
        label="للقراءة فقط"
        size="small"
        sx={{
          bgcolor: 'var(--surface-container-low, #e5f8f3)',
          color: 'primary.main',
          fontWeight: 700,
          fontSize: '0.78rem',
        }}
      />
    </Paper>
  );
}
