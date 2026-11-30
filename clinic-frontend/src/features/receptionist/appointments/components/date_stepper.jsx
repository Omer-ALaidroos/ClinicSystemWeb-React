/**
 * DateStepper Component
 * Date navigation stepper with Prev/Next day, Today reset button, and Arabic formatted title.
 */

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';

function formatArabicDate(date) {
  if (!date) return '';
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  return new Intl.DateTimeFormat('ar-SA', options).format(date);
}

function isSameDay(d1, d2) {
  return (
    d1.getFullYear() === d2.getFullYear() &&
    d1.getMonth() === d2.getMonth() &&
    d1.getDate() === d2.getDate()
  );
}

export function DateStepper({ selectedDate, onDateChange }) {
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);

  let dateBadgeLabel = null;
  if (isSameDay(selectedDate, today)) {
    dateBadgeLabel = 'اليوم الحالي';
  } else if (isSameDay(selectedDate, tomorrow)) {
    dateBadgeLabel = 'غداً';
  } else if (isSameDay(selectedDate, yesterday)) {
    dateBadgeLabel = 'أمس';
  }

  const handleDelta = (delta) => {
    const next = new Date(selectedDate);
    next.setDate(next.getDate() + delta);
    onDateChange(next);
  };

  const handleResetToday = () => {
    onDateChange(new Date());
  };

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: { xs: 'column', md: 'row' },
        justifyContent: 'space-between',
        alignItems: { xs: 'flex-start', md: 'center' },
        gap: 2,
        pb: 2.5,
        borderBottom: '1px solid var(--border-subtle, #e4ebe9)',
      }}
    >
      {/* Title & Info */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <Box
          sx={{
            width: 44,
            height: 44,
            borderRadius: '12px',
            bgcolor: 'var(--surface-container-low, #e5f8f3)',
            color: 'primary.main',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <CalendarTodayIcon sx={{ fontSize: 22 }} />
        </Box>

        <Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexWrap: 'wrap' }}>
            <Typography variant="h6" sx={{ fontWeight: 800, color: 'text.primary' }}>
              {formatArabicDate(selectedDate)}
            </Typography>
            {dateBadgeLabel && (
              <Chip
                label={dateBadgeLabel}
                size="small"
                sx={{
                  bgcolor: '#ddf5ee',
                  color: '#006952',
                  fontWeight: 700,
                  fontSize: '0.75rem',
                }}
              />
            )}
          </Box>
          <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mt: 0.5 }}>
            عرض مواعيد الحجوزات، الأطباء المعالجين وحالة التحصيل المالي للمكتب
          </Typography>
        </Box>
      </Box>

      {/* Stepper Controls */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1,
          bgcolor: 'var(--surface-container-low, #f0fdf9)',
          p: 0.75,
          borderRadius: '12px',
          border: '1px solid var(--border-subtle, #c4ded7)',
        }}
      >
        <Button
          size="small"
          variant="text"
          onClick={() => handleDelta(-1)}
          startIcon={<ChevronRightIcon />}
          sx={{ fontWeight: 700, color: 'text.primary' }}
        >
          اليوم السابق
        </Button>

        <Button
          size="small"
          variant="contained"
          color="primary"
          onClick={handleResetToday}
          sx={{
            fontWeight: 800,
            borderRadius: '8px',
            px: 2,
            boxShadow: 'none',
          }}
        >
          اليوم
        </Button>

        <Button
          size="small"
          variant="text"
          onClick={() => handleDelta(1)}
          endIcon={<ChevronLeftIcon />}
          sx={{ fontWeight: 700, color: 'text.primary' }}
        >
          اليوم التالي
        </Button>
      </Box>
    </Box>
  );
}
