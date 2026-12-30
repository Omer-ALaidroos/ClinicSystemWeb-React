import {
  Box,
  Typography,
  Button,
  IconButton,
  TextField,
  Chip,
  Tooltip,
  Stack,
  LinearProgress,
} from '@mui/material';
import { NavLink } from 'react-router';
import RefreshIcon from '@mui/icons-material/Refresh';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import DateRangeIcon from '@mui/icons-material/DateRange';
import { formatDashboardDate } from '../api/dashboardApi';

function toInputDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getPresetRange(presetKey) {
  const end = new Date();
  const start = new Date();
  if (presetKey === 'month') {
    start.setDate(1);
  } else {
    start.setDate(end.getDate() - Number(presetKey));
  }
  return { from: toInputDate(start), to: toInputDate(end) };
}

const PRESETS = [
  { key: '0', label: 'اليوم' },
  { key: '7', label: 'آخر 7 أيام' },
  { key: '30', label: 'آخر 30 يوماً' },
  { key: 'month', label: 'هذا الشهر' },
];

export function DashboardHeader({
  from,
  to,
  period,
  onDateChange,
  onRefresh,
  isFetching = false,
}) {
  const activePreset =
    PRESETS.find((preset) => {
      const range = getPresetRange(preset.key);
      return range.from === from && range.to === to;
    })?.key ?? null;

  const periodLabel =
    period?.from || period?.to
      ? `${formatDashboardDate(period.from)} — ${formatDashboardDate(period.to)}`
      : 'الفترة الافتراضية';

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      {/* Top Row: Title & Actions */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          justifyContent: 'space-between',
          alignItems: { xs: 'flex-start', md: 'center' },
          gap: 2,
        }}
      >
        <Box>
          <Stack direction="row" spacing={1.25} alignItems="center" flexWrap="wrap" useFlexGap>
            <Typography variant="h5" sx={{ fontWeight: 800, color: 'text.primary' }}>
              لوحة القيادة والمؤشرات الطبية
            </Typography>
            <Chip
              icon={<DateRangeIcon sx={{ fontSize: 16 }} />}
              label={periodLabel}
              size="small"
              sx={{
                bgcolor: 'var(--surface-container-low, #e5f8f3)',
                color: 'primary.main',
                border: '1px solid #c4ded7',
                fontWeight: 700,
                fontSize: '0.75rem',
              }}
            />
          </Stack>
          <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
            متابعة فورية لإيرادات المستوصف، المواعيد السريرية، أداء الأطباء، والفواتير المعلقة
          </Typography>
        </Box>

        <Stack direction="row" spacing={1.25} alignItems="center">
          <Tooltip title="تحديث البيانات">
            <span>
              <IconButton
                onClick={onRefresh}
                disabled={isFetching}
                sx={{
                  border: '1px solid var(--border-subtle, #e4ebe9)',
                  bgcolor: '#ffffff',
                  borderRadius: '12px',
                  transition: 'all 0.2s ease',
                  '&:hover': { bgcolor: '#e5f8f3', borderColor: '#0f9f7f' },
                }}
              >
                <RefreshIcon
                  sx={{
                    fontSize: 20,
                    color: 'primary.main',
                    animation: isFetching ? 'spin 1s linear infinite' : 'none',
                    '@keyframes spin': {
                      '0%': { transform: 'rotate(0deg)' },
                      '100%': { transform: 'rotate(360deg)' },
                    },
                  }}
                />
              </IconButton>
            </span>
          </Tooltip>

          <Button
            component={NavLink}
            to="/admin/doctors"
            variant="contained"
            color="primary"
            startIcon={<PersonAddIcon />}
            sx={{
              fontWeight: 700,
              borderRadius: '12px',
              px: 2.25,
              boxShadow: '0 4px 12px rgba(0, 105, 82, 0.22)',
            }}
          >
            إدارة الأطباء
          </Button>
        </Stack>
      </Box>

      {/* Filter Bar */}
      <Box
        sx={{
          position: 'relative',
          overflow: 'hidden',
          p: 2,
          borderRadius: '16px',
          bgcolor: '#ffffff',
          border: '1px solid var(--border-subtle, #e4ebe9)',
          boxShadow: '0 2px 10px rgba(0, 40, 30, 0.03)',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 2,
        }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            flexWrap: 'nowrap',
            gap: 1.5,
            width: { xs: '100%', sm: 'auto' },
          }}
        >
          <TextField
            label="من تاريخ"
            type="date"
            size="small"
            value={from}
            onChange={(e) => onDateChange({ from: e.target.value, to })}
            slotProps={{ inputLabel: { shrink: true } }}
            sx={{ flex: { xs: 1, sm: '0 0 auto' }, minWidth: { xs: 0, sm: 155 } }}
          />
          <TextField
            label="إلى تاريخ"
            type="date"
            size="small"
            value={to}
            onChange={(e) => onDateChange({ from, to: e.target.value })}
            slotProps={{ inputLabel: { shrink: true } }}
            sx={{ flex: { xs: 1, sm: '0 0 auto' }, minWidth: { xs: 0, sm: 155 } }}
          />
        </Box>

        <Box
          sx={{
            p: 0.5,
            borderRadius: '12px',
            bgcolor: '#f3f7f6',
            border: '1px solid #e4ebe9',
            display: 'flex',
            flexWrap: 'wrap',
            gap: 0.5,
          }}
        >
          {PRESETS.map((preset) => {
            const isActive = activePreset === preset.key;
            return (
              <Button
                key={preset.key}
                size="small"
                variant={isActive ? 'contained' : 'text'}
                color="primary"
                onClick={() => onDateChange(getPresetRange(preset.key))}
                sx={{
                  borderRadius: '9px',
                  fontWeight: 700,
                  px: 1.75,
                  py: 0.6,
                  minWidth: 'auto',
                  transition: 'all 0.18s ease',
                  ...(isActive
                    ? {
                        bgcolor: '#006952',
                        color: '#ffffff',
                        boxShadow: '0 2px 8px rgba(0, 105, 82, 0.28)',
                        '&:hover': { bgcolor: '#005643' },
                      }
                    : {
                        color: 'text.secondary',
                        '&:hover': { bgcolor: '#e5f8f3', color: '#006952' },
                      }),
                }}
              >
                {preset.label}
              </Button>
            );
          })}
        </Box>

        {isFetching && (
          <LinearProgress
            sx={{
              position: 'absolute',
              left: 0,
              right: 0,
              bottom: 0,
              height: 3,
              bgcolor: '#e5f8f3',
              '& .MuiLinearProgress-bar': { bgcolor: '#0f9f7f' },
            }}
          />
        )}
      </Box>
    </Box>
  );
}
