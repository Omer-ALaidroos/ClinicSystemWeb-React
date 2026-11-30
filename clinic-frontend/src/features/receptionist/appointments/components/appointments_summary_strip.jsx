/**
 * AppointmentsSummaryStrip Component
 * Quick statistics for daily reception desk: Total, Paid, Unpaid, and Completed.
 */

import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Skeleton from '@mui/material/Skeleton';
import Grid from '@mui/material/Grid';
import EventAvailableIcon from '@mui/icons-material/EventAvailable';
import PaidIcon from '@mui/icons-material/Paid';
import PendingActionsIcon from '@mui/icons-material/PendingActions';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

export function AppointmentsSummaryStrip({
  total = 0,
  paidCount = 0,
  unpaidCount = 0,
  completedCount = 0,
  isLoading = false,
}) {
  const cards = [
    {
      title: 'إجمالي مواعيد اليوم',
      count: total,
      unit: 'موعد مسجل',
      desc: 'كافة الحجوزات لليوم المحدد',
      icon: EventAvailableIcon,
      color: 'primary.main',
      bgcolor: 'var(--surface-container-low, #e5f8f3)',
    },
    {
      title: 'الرسوم المحصلة',
      count: paidCount,
      unit: 'موعد مسدد',
      desc: 'تم استلام الرسوم وإصدار سند القبض',
      icon: PaidIcon,
      color: '#047857',
      bgcolor: '#ecfdf5',
    },
    {
      title: 'بانتظار السداد والتحصيل',
      count: unpaidCount,
      unit: 'حاجة لتحصيل',
      desc: 'مراجعون بحاجة لدفع رسوم الكشف',
      icon: PendingActionsIcon,
      color: '#b45309',
      bgcolor: '#fffbeb',
    },
    {
      title: 'المواعيد المكتملة',
      count: completedCount,
      unit: 'كشف منجز',
      desc: 'أتموا الفحص الطبي بالعيادة',
      icon: CheckCircleIcon,
      color: '#0284c7',
      bgcolor: '#f0f9ff',
    },
  ];

  return (
    <Box
      sx={{
        p: { xs: 2, sm: 2.5 },
        borderRadius: '16px',
        bgcolor: 'var(--surface-container-low, #e5f8f3)',
        border: '1px solid var(--border-subtle, #c4ded7)',
      }}
    >
      <Grid container spacing={2}>
        {cards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <Grid key={idx} size={{ xs: 12, sm: 6, lg: 3 }}>
              <Paper
                elevation={0}
                sx={{
                  p: 2.5,
                  borderRadius: '14px',
                  bgcolor: '#ffffff',
                  border: '1px solid var(--border-subtle, #e4ebe9)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  height: '100%',
                  boxShadow: '0 1px 4px rgba(0,0,0,0.02)',
                }}
              >
                <Box>
                  <Typography
                    variant="caption"
                    sx={{ color: 'text.secondary', fontWeight: 600, display: 'block', mb: 0.5 }}
                  >
                    {card.title}
                  </Typography>
                  {isLoading ? (
                    <Skeleton variant="text" width={80} height={36} />
                  ) : (
                    <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1 }}>
                      <Typography variant="h5" sx={{ fontWeight: 800, color: 'text.primary' }}>
                        {card.count}
                      </Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.secondary' }}>
                        {card.unit}
                      </Typography>
                    </Box>
                  )}
                  <Typography variant="caption" sx={{ color: 'text.secondary', mt: 0.5, display: 'block' }}>
                    {card.desc}
                  </Typography>
                </Box>

                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    borderRadius: '12px',
                    bgcolor: card.bgcolor,
                    color: card.color,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Icon sx={{ fontSize: 26 }} />
                </Box>
              </Paper>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
}
