/**
 * DoctorDateNav
 * Date stepper (prev / today / next), native date picker, Arabic full date label, and 7-day chip strip.
 */

import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Chip from '@mui/material/Chip';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import { formatDateKey } from '../api/doctorAppointmentsApi';

const DAYS_ARABIC = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
const MONTHS_ARABIC = [
  'يناير',
  'فبراير',
  'مارس',
  'أبريل',
  'مايو',
  'يونيو',
  'يوليو',
  'أغسطس',
  'سبتمبر',
  'أكتوبر',
  'نوفمبر',
  'ديسمبر',
];

function isSameDay(a, b) {
  return (
    a.getDate() === b.getDate() &&
    a.getMonth() === b.getMonth() &&
    a.getFullYear() === b.getFullYear()
  );
}

function formatArabicFullDate(date) {
  return `${DAYS_ARABIC[date.getDay()]}، ${date.getDate()} ${MONTHS_ARABIC[date.getMonth()]} ${date.getFullYear()}`;
}

export function DoctorDateNav({ selectedDate, onDateChange }) {
  const today = new Date();
  const isCurrentToday = isSameDay(selectedDate, today);

  const navigateDay = (delta) => {
    const next = new Date(selectedDate);
    next.setDate(next.getDate() + delta);
    onDateChange(next);
  };

  const handlePickerChange = (e) => {
    const val = e.target.value;
    if (!val) return;
    const parts = val.split('-');
    if (parts.length === 3) {
      onDateChange(
        new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10))
      );
    }
  };

  // Build 7-day strip (-3 to +3 around selectedDate)
  const stripDays = [];
  for (let offset = -3; offset <= 3; offset += 1) {
    const d = new Date(selectedDate);
    d.setDate(d.getDate() + offset);
    stripDays.push({
      date: d,
      key: formatDateKey(d),
      isSelected: offset === 0,
      isToday: isSameDay(d, today),
    });
  }

  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 2, md: 2.5 },
        borderRadius: '16px',
        bgcolor: '#ffffff',
        border: '1px solid var(--border-subtle, #e4ebe9)',
        boxShadow: 'var(--shadow-sm, 0 1px 8px rgba(0,0,0,0.04))',
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
      }}
    >
      {/* Top Row: Stepper + Date Picker + Arabic Date Title */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          alignItems: { xs: 'flex-start', md: 'center' },
          justifyContent: 'space-between',
          gap: 2,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 1.5 }}>
          <Box
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 0.5,
              bgcolor: '#f8fafc',
              border: '1px solid var(--border-subtle, #e4ebe9)',
              borderRadius: '10px',
              p: 0.5,
            }}
          >
            <IconButton size="small" onClick={() => navigateDay(-1)} title="اليوم السابق">
              <ChevronRightIcon fontSize="small" />
            </IconButton>
            <Button
              size="small"
              variant={isCurrentToday ? 'contained' : 'outlined'}
              color="primary"
              onClick={() => onDateChange(new Date())}
              sx={{ minWidth: 64, py: 0.4, px: 1.5, fontSize: '0.8rem', fontWeight: 700 }}
            >
              اليوم
            </Button>
            <IconButton size="small" onClick={() => navigateDay(1)} title="اليوم التالي">
              <ChevronLeftIcon fontSize="small" />
            </IconButton>
          </Box>

          <Box
            component="input"
            type="date"
            value={formatDateKey(selectedDate)}
            onChange={handlePickerChange}
            title="اختر تاريخاً معيناً"
            sx={{
              border: '1px solid var(--outline-variant, #bccac3)',
              borderRadius: '8px',
              px: 1.25,
              py: 0.75,
              fontFamily: 'inherit',
              fontSize: '0.82rem',
              color: 'text.primary',
              bgcolor: '#ffffff',
              cursor: 'pointer',
            }}
          />
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
          <Typography sx={{ fontWeight: 800, fontSize: '1rem', color: 'text.primary' }}>
            {formatArabicFullDate(selectedDate)}
          </Typography>
          {isCurrentToday && (
            <Chip
              label="اليوم الحالي"
              size="small"
              sx={{
                bgcolor: '#ddf5ee',
                color: '#006952',
                fontWeight: 700,
                fontSize: '0.72rem',
              }}
            />
          )}
        </Box>
      </Box>

      {/* Bottom Row: 7-Day Date Strip */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: 'repeat(7, minmax(84px, 1fr))',
          gap: 1,
          overflowX: 'auto',
          pb: 0.5,
        }}
      >
        {stripDays.map((item) => (
          <Button
            key={item.key}
            onClick={() => onDateChange(item.date)}
            variant="text"
            sx={{
              flexDirection: 'column',
              py: 1,
              px: 1.25,
              borderRadius: '12px',
              border: '1px solid',
              borderColor: item.isSelected ? 'primary.main' : '#e2e8f0',
              bgcolor: item.isSelected ? 'primary.main' : '#ffffff',
              color: item.isSelected ? '#ffffff' : '#475569',
              boxShadow: item.isSelected ? '0 4px 10px rgba(0, 105, 82, 0.22)' : 'none',
              '&:hover': {
                bgcolor: item.isSelected ? 'primary.dark' : '#f8fafc',
                borderColor: item.isSelected ? 'primary.dark' : '#cbd5e1',
              },
            }}
          >
            <Typography
              sx={{
                fontSize: '0.7rem',
                fontWeight: 600,
                opacity: item.isSelected ? 0.95 : 0.75,
                color: 'inherit',
              }}
            >
              {item.isToday ? `${DAYS_ARABIC[item.date.getDay()]} (اليوم)` : DAYS_ARABIC[item.date.getDay()]}
            </Typography>
            <Typography sx={{ fontSize: '0.85rem', fontWeight: 800, color: 'inherit', mt: 0.25 }}>
              {item.date.getDate()} {MONTHS_ARABIC[item.date.getMonth()]}
            </Typography>
          </Button>
        ))}
      </Box>
    </Paper>
  );
}
