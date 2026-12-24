/**
 * DoctorPatientCard
 * Clickable patient card displaying avatar initials, full name, and navigation cue.
 */

import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Avatar from '@mui/material/Avatar';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';

function getInitials(name) {
  if (!name || typeof name !== 'string') return 'م';
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'م';
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return `${parts[0].charAt(0)}${parts[parts.length - 1].charAt(0)}`.toUpperCase();
}

export function DoctorPatientCard({ patient, onSelect }) {
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelect?.(patient);
    }
  };

  return (
    <Paper
      elevation={0}
      role="button"
      tabIndex={0}
      onClick={() => onSelect?.(patient)}
      onKeyDown={handleKeyDown}
      sx={{
        p: 2,
        borderRadius: '14px',
        bgcolor: '#ffffff',
        border: '1px solid var(--border-subtle, #e4ebe9)',
        boxShadow: 'var(--shadow-sm, 0 1px 8px rgba(0,0,0,0.04))',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 2,
        cursor: 'pointer',
        transition: 'all 180ms ease',
        '&:hover': {
          borderColor: 'primary.main',
          boxShadow: '0 4px 16px rgba(0, 105, 82, 0.08)',
          transform: 'translateY(-1px)',
        },
        '&:focus-visible': {
          outline: '2px solid',
          outlineColor: 'primary.main',
          outlineOffset: '2px',
        },
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.75, minWidth: 0 }}>
        <Avatar
          sx={{
            width: 44,
            height: 44,
            bgcolor: 'var(--surface-container-low, #e5f8f3)',
            color: 'primary.main',
            fontWeight: 800,
            fontSize: '0.95rem',
            flexShrink: 0,
          }}
        >
          {getInitials(patient?.name)}
        </Avatar>

        <Box sx={{ minWidth: 0 }}>
          <Typography
            variant="subtitle1"
            sx={{
              fontWeight: 700,
              color: 'text.primary',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {patient?.name || 'مريض غير مسمى'}
          </Typography>
          <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>
            اضغط لعرض ملف المريض
          </Typography>
        </Box>
      </Box>

      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: 32,
          height: 32,
          borderRadius: '8px',
          bgcolor: '#f8fafc',
          color: 'primary.main',
          flexShrink: 0,
        }}
      >
        <ChevronLeftIcon fontSize="small" />
      </Box>
    </Paper>
  );
}
