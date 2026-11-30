/**
 * AppointmentCard Component
 * Displays appointment with time box, patient details, badges, and action buttons.
 * Faithfully mirrors the Stitch Prototype UI.
 */

import { useState } from 'react';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import PaymentsIcon from '@mui/icons-material/Payments';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import HowToRegIcon from '@mui/icons-material/HowToReg';
import CancelIcon from '@mui/icons-material/Cancel';
import PersonOffIcon from '@mui/icons-material/PersonOff';
import VisibilityIcon from '@mui/icons-material/Visibility';

export function AppointmentCard({
  appointment,
  onPay,
  onViewReceipt,
  onViewDetails,
  onConfirmArrival,
  onCancel,
  onMarkNoShow,
}) {
  const [anchorEl, setAnchorEl] = useState(null);
  const openMenu = Boolean(anchorEl);

  const handleOpenMenu = (e) => {
    e.stopPropagation();
    setAnchorEl(e.currentTarget);
  };

  const handleCloseMenu = () => {
    setAnchorEl(null);
  };

  const isPaid = appointment.isPaid;
  const isCompleted = appointment.isCompleted;
  const isCancelled = appointment.isCancelled;
  const isNoShow = appointment.isNoShow;

  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 2, sm: 2.5 },
        borderRadius: '16px',
        bgcolor: '#ffffff',
        border: '1px solid var(--border-subtle, #e4ebe9)',
        boxShadow: '0 2px 8px rgba(0,0,0,0.02)',
        display: 'flex',
        flexDirection: { xs: 'column', md: 'row' },
        justifyContent: 'space-between',
        alignItems: { xs: 'flex-start', md: 'center' },
        gap: 2.5,
        transition: 'all 0.2s ease',
        '&:hover': {
          borderColor: 'primary.main',
          boxShadow: '0 4px 16px rgba(0, 105, 82, 0.06)',
        },
      }}
    >
      {/* Left / Main Section: Time + Details */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2.5, flex: 1 }}>
        {/* Time Box */}
        <Box
          sx={{
            width: { xs: 70, sm: 84 },
            height: { xs: 70, sm: 84 },
            borderRadius: '14px',
            bgcolor: !isPaid && appointment.isScheduled ? '#e5f8f3' : '#f8fafc',
            border: '1px solid',
            borderColor: !isPaid && appointment.isScheduled ? 'primary.main' : '#e2e8f0',
            color: !isPaid && appointment.isScheduled ? 'primary.main' : '#475569',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            textAlign: 'center',
            p: 0.5,
          }}
        >
          <Typography sx={{ fontWeight: 800, fontSize: { xs: '0.9rem', sm: '1.05rem' }, lineHeight: 1.2 }}>
            {appointment.timeStart}
          </Typography>
          <Typography sx={{ fontSize: '0.75rem', color: 'text.secondary', mt: 0.25 }}>
            {appointment.timeEnd}
          </Typography>
        </Box>

        {/* Patient and Doctor Details */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.75 }}>
          {/* Patient name and File number */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexWrap: 'wrap' }}>
            <Typography
              variant="subtitle1"
              onClick={() => onViewDetails(appointment)}
              sx={{
                fontWeight: 800,
                color: 'text.primary',
                cursor: 'pointer',
                '&:hover': { color: 'primary.main', textDecoration: 'underline' },
              }}
            >
              {appointment.patientName}
            </Typography>
            <Chip
              label={`#${appointment.fileNo}`}
              size="small"
              sx={{
                height: 22,
                fontSize: '0.75rem',
                fontWeight: 700,
                bgcolor: '#f1f5f9',
                color: '#475569',
              }}
            />
          </Box>

          {/* Doctor & Specialty info */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap', fontSize: '0.825rem' }}>
            <Typography variant="body2" sx={{ fontWeight: 700, color: 'text.primary' }}>
              {appointment.doctorName}
            </Typography>
            <Typography sx={{ color: '#94a3b8' }}>•</Typography>
            <Typography variant="body2" sx={{ fontWeight: 700, color: 'primary.main' }}>
              {appointment.specialtyName}
            </Typography>
            <Typography sx={{ color: '#94a3b8' }}>•</Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              {appointment.visitType}
            </Typography>
          </Box>

          {/* Badges Row */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap', mt: 0.5 }}>
            {/* Appointment Status */}
            <Chip
              label={appointment.statusText}
              size="small"
              sx={{
                fontWeight: 700,
                fontSize: '0.75rem',
                bgcolor: isCompleted
                  ? '#ddf5ee'
                  : isCancelled
                  ? '#fee2e2'
                  : isNoShow
                  ? '#f3f4f6'
                  : '#e0f2fe',
                color: isCompleted
                  ? '#006952'
                  : isCancelled
                  ? '#dc2626'
                  : isNoShow
                  ? '#6b7280'
                  : '#0284c7',
              }}
            />

            {/* Payment Status */}
            <Chip
              icon={
                isPaid ? (
                  <CheckCircleIcon sx={{ fontSize: '14px !important', color: '#047857 !important' }} />
                ) : (
                  <WarningAmberIcon sx={{ fontSize: '14px !important', color: '#b45309 !important' }} />
                )
              }
              label={isPaid ? 'تم السداد ' : 'غير مسدد '}
              size="small"
              sx={{
                fontWeight: 700,
                fontSize: '0.75rem',
                bgcolor: isPaid ? '#ecfdf5' : '#fffbeb',
                color: isPaid ? '#047857' : '#b45309',
                border: '1px solid',
                borderColor: isPaid ? '#a7f3d0' : '#fde68a',
              }}
            />
          </Box>
        </Box>
      </Box>

      {/* Right Action Area */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1.5,
          alignSelf: { xs: 'stretch', md: 'center' },
          justifyContent: { xs: 'space-between', md: 'flex-end' },
        }}
      >
        {/* Main Action Button */}
        {isPaid ? (
          <Button
            variant="outlined"
            color="primary"
            onClick={() => onViewReceipt(appointment)}
            startIcon={<ReceiptLongIcon />}
            sx={{
              fontWeight: 700,
              borderRadius: '10px',
              px: 2.5,
              py: 1,
              gap: 1,
              bgcolor: 'var(--surface-container-low, #f0fdf9)',
              borderColor: 'var(--border-subtle, #c4ded7)',
              '&:hover': {
                bgcolor: '#e5f8f3',
              },
            }}
          >
            عرض إيصال التحصيل ({appointment.amount }ر.ي )
          </Button>
        ) : (
          <Button
            variant="contained"
            color="primary"
            onClick={() => onPay(appointment)}
            startIcon={<PaymentsIcon  />}
            disabled={isCancelled || isNoShow}
            sx={{
              fontWeight: 800,
              borderRadius: '10px',
              px: 2.5,
              py: 1,
              boxShadow: 'none',
              gap:2,
              bgcolor: 'primary.main',
              '&:hover': {
                bgcolor: 'primary.dark',
              },
            }}
          >
            تحصيل الرسوم ({appointment.amount} ر.ي)
          </Button>
        )}

        {/* More Options Menu */}
        <IconButton
          size="small"
          onClick={handleOpenMenu}
          sx={{
            border: '1px solid #e2e8f0',
            borderRadius: '10px',
            p: 1,
          }}
        >
          <MoreVertIcon fontSize="small" />
        </IconButton>

        <Menu
          anchorEl={anchorEl}
          open={openMenu}
          onClose={handleCloseMenu}
          transformOrigin={{ horizontal: 'right', vertical: 'top' }}
          anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
          PaperProps={{
            sx: {
              borderRadius: '12px',
              minWidth: 190,
              boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)',
            },
          }}
        >
          <MenuItem
            onClick={() => {
              handleCloseMenu();
              onViewDetails(appointment);
            }}
          >
            <ListItemIcon>
              <VisibilityIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText primary="تفاصيل الموعد" />
          </MenuItem>

          {!isCompleted && !isCancelled && (
            <MenuItem
              onClick={() => {
                handleCloseMenu();
                onConfirmArrival(appointment);
              }}
            >
              <ListItemIcon>
                <HowToRegIcon fontSize="small" color="primary" />
              </ListItemIcon>
              <ListItemText primary="تسجيل وصول (تأكيد)" />
            </MenuItem>
          )}

          {!isCompleted && !isCancelled && (
            <MenuItem
              onClick={() => {
                handleCloseMenu();
                onMarkNoShow(appointment);
              }}
            >
              <ListItemIcon>
                <PersonOffIcon fontSize="small" sx={{ color: '#f59e0b' }} />
              </ListItemIcon>
              <ListItemText primary="تسجيل عدم حضور" />
            </MenuItem>
          )}

          {!isCompleted && !isCancelled && (
            <MenuItem
              onClick={() => {
                handleCloseMenu();
                onCancel(appointment);
              }}
              sx={{ color: '#ef4444' }}
            >
              <ListItemIcon>
                <CancelIcon fontSize="small" sx={{ color: '#ef4444' }} />
              </ListItemIcon>
              <ListItemText primary="إلغاء الموعد" />
            </MenuItem>
          )}
        </Menu>
      </Box>
    </Paper>
  );
}
