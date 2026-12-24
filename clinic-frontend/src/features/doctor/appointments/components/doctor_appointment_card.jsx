/**
 * DoctorAppointmentCard
 * Displays a single chronological appointment card with next-patient highlight,
 * patient demographics, status badge, and quick "Start Consultation" action.
 */

import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import PersonIcon from '@mui/icons-material/Person';
import MedicalServicesIcon from '@mui/icons-material/MedicalServices';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { NavLink } from 'react-router';

export function DoctorAppointmentCard({ appointment, isNext, onSelect }) {
  const {
    id,
    patientName,
    fileNumber,
    age,
    sexLabel,
    timeFormatted,
    statusLabel,
    statusMeta,
    isScheduled,
    isCompleted,
  } = appointment;

  return (
    <Paper
      elevation={0}
      onClick={() => onSelect(appointment)}
      sx={{
        p: { xs: 2, sm: 2.5 },
        borderRadius: '14px',
        bgcolor: '#ffffff',
        border: '1px solid',
        borderColor: isNext ? 'primary.main' : 'var(--border-subtle, #e4ebe9)',
        boxShadow: isNext
          ? '0 4px 16px rgba(0, 105, 82, 0.1)'
          : 'var(--shadow-xs, 0 1px 2px rgba(0,0,0,0.04))',
        cursor: 'pointer',
        transition: 'all 0.18s ease',
        display: 'flex',
        flexDirection: { xs: 'column', sm: 'row' },
        alignItems: { xs: 'stretch', sm: 'center' },
        justifyContent: 'space-between',
        gap: 2,
        '&:hover': {
          borderColor: 'primary.main',
          transform: 'translateY(-1px)',
          boxShadow: 'var(--shadow-md, 0 4px 16px rgba(0,0,0,0.06))',
        },
      }}
    >
      {/* Right Section: Time Box + Patient Info */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <Box
          sx={{
            minWidth: 88,
            px: 1.5,
            py: 1.25,
            borderRadius: '12px',
            bgcolor: isScheduled ? 'var(--surface-container-low, #e5f8f3)' : '#f8fafc',
            border: '1px solid',
            borderColor: isScheduled ? '#bbf7d0' : '#e2e8f0',
            textAlign: 'center',
          }}
        >
          <Typography
            sx={{
              fontWeight: 800,
              fontSize: '0.9rem',
              color: isScheduled ? 'primary.main' : 'text.primary',
            }}
          >
            {timeFormatted}
          </Typography>
          <Typography
            sx={{
              fontSize: '0.7rem',
              fontWeight: 700,
              color: isScheduled ? 'primary.dark' : 'text.secondary',
              mt: 0.25,
            }}
          >
            {isNext ? 'المريض التالي' : 'موعد'}
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 ,mr: 3}}>
          <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 1 }}>
            <Typography sx={{ fontWeight: 800, fontSize: '1rem', color: 'text.primary' }}>
              {patientName}
            </Typography>
            <Typography
              component="span"
              sx={{
                fontSize: '0.75rem',
                fontWeight: 700,
                color: 'text.secondary',
                bgcolor: '#f1f5f9',
                px: 1,
                py: 0.25,
                borderRadius: '6px',
                fontFamily: 'monospace',
              }}
            >
              #{fileNumber}
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mt: 0.5, color: 'text.secondary' }}>
            <PersonIcon sx={{ fontSize: 16, color: 'primary.main' }} />
            <Typography variant="body2" sx={{ fontSize: '0.82rem', fontWeight: 500 }}>
              العمر: {age} سنة · {sexLabel}
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* Left Section: Status Chip + Start Consultation Button */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: { xs: 'space-between', sm: 'flex-end' },
          gap: 1.5,
        }}
      >
        <Chip
          icon={isCompleted ? <CheckCircleIcon sx={{ fontSize: '16px !important' }} /> : undefined}
          label={statusLabel}
          size="small"
          sx={{
            bgcolor: statusMeta.bgcolor,
            color: statusMeta.color,
            border: `1px solid ${statusMeta.borderColor}`,
            fontWeight: 700,
            fontSize: '0.76rem',
          }}
        />

        {isScheduled && (
          <Button
            component={NavLink}
            to={`/doctor/appointments/${encodeURIComponent(id)}`}
            variant="contained"
            color="primary"
            size="small"
           
            onClick={(e) => e.stopPropagation()}
            sx={{ fontWeight: 700, px: 2, py: 0.85 }}
          >
            بدء الكشف
          </Button>
        )}

        {isCompleted && (
          <Button
            component={NavLink}
            to={`/doctor/appointments/${encodeURIComponent(id)}`}
            variant="outlined"
            color="primary"
            size="small"
            startIcon={<VisibilityIcon />}
            onClick={(e) => e.stopPropagation()}
            sx={{ fontWeight: 700, px: 2, py: 0.85, gap: 1 }}
          >
            عرض التفاصيل
          </Button>
        )}
      </Box>
    </Paper>
  );
}
