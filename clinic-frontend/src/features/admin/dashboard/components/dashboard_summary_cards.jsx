import { Box, Grid, Paper, Typography, Skeleton, Chip, Stack } from '@mui/material';
import PaymentsIcon from '@mui/icons-material/Payments';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import MedicalServicesIcon from '@mui/icons-material/MedicalServices';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import CategoryIcon from '@mui/icons-material/Category';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import { formatCurrency } from '../api/dashboardApi';

function getTodayDateString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function DashboardSummaryCards({
  summary = {},
  dailyRevenueTrend = [],
  appointmentStatusBreakdown = [],
  from = '',
  to = '',
  isLoading = false,
}) {
  const todayStr = getTodayDateString();
  const hasDateFilter = Boolean(from || to);
  const isTodaySelected = from === todayStr && to === todayStr;
  const isPeriodMode = hasDateFilter && !isTodaySelected;

  const periodRevenue = dailyRevenueTrend.reduce(
    (sum, item) => sum + Number(item.revenue ?? 0),
    0
  );

  const statusCounts = appointmentStatusBreakdown.reduce(
    (acc, item) => {
      const count = Number(item.count ?? 0);
      acc.total += count;
      if (item.status === 2) acc.completed += count;
      if (item.status === 3) acc.cancelled += count;
      if (item.status === 4) acc.noShow += count;
      return acc;
    },
    { total: 0, completed: 0, cancelled: 0, noShow: 0 }
  );

  const scopeBadge = isPeriodMode ? 'الفترة' : 'اليوم';

  const primaryCards = [
    {
      title: isPeriodMode ? 'إيرادات الفترة المحددة' : 'إيرادات اليوم',
      badge: scopeBadge,
      value: formatCurrency(isPeriodMode ? periodRevenue : summary.totalRevenueToday),
      sub: isPeriodMode
        ? `اليوم: ${formatCurrency(summary.totalRevenueToday)} · الشهر: ${formatCurrency(summary.totalRevenueThisMonth)}`
        : `هذا الشهر: ${formatCurrency(summary.totalRevenueThisMonth)}`,
      icon: PaymentsIcon,
      color: '#006952',
      bg: '#ddf5ee',
    },
    {
      title: isPeriodMode ? 'مواعيد الفترة المحددة' : 'مواعيد اليوم',
      badge: scopeBadge,
      value: isPeriodMode ? statusCounts.total : (summary.totalAppointmentsToday ?? 0),
      sub: isPeriodMode
        ? `مكتمل: ${statusCounts.completed} · ملغي: ${statusCounts.cancelled} · لم يحضر: ${statusCounts.noShow}`
        : `مكتمل: ${summary.completedAppointmentsToday ?? 0} · ملغي: ${summary.cancelledAppointmentsToday ?? 0} · لم يحضر: ${summary.noShowAppointmentsToday ?? 0}`,
      icon: CalendarMonthIcon,
      color: '#0f9f7f',
      bg: '#e5f8f3',
    },
    {
      title: 'الفواتير غير المدفوعة',
      badge: 'معلق',
      value: summary.unpaidInvoicesCount ?? 0,
      sub: `المبلغ المعلق: ${formatCurrency(summary.unpaidInvoicesAmount)}`,
      icon: ReceiptLongIcon,
      color: '#b45309',
      bg: '#fef3e2',
    },
    {
      title: 'إجمالي الإيرادات التراكمي',
      badge: 'الكل',
      value: formatCurrency(summary.totalRevenueAllTime),
      sub: 'منذ بدء تشغيل النظام',
      icon: AccountBalanceWalletIcon,
      color: '#0284c7',
      bg: '#e0f2fe',
    },
  ];

  const capacityCards = [
    {
      title: 'الأطباء النشطون',
      active: summary.activeDoctorsCount ?? 0,
      total: summary.totalDoctorsCount ?? 0,
      icon: MedicalServicesIcon,
      color: '#006952',
      bg: '#ddf5ee',
    },
    {
      title: 'المرضى المسجلون',
      active: summary.activePatientsCount ?? 0,
      total: summary.totalPatients ?? 0,
      icon: PeopleAltIcon,
      color: '#0f9f7f',
      bg: '#e5f8f3',
    },
    {
      title: 'موظفو الاستقبال',
      active: summary.activeReceptionistsCount ?? 0,
      total: summary.totalReceptionistsCount ?? 0,
      icon: SupportAgentIcon,
      color: '#0284c7',
      bg: '#e0f2fe',
    },
    {
      title: 'التخصصات الطبية',
      active: summary.activeSpecialtiesCount ?? 0,
      total: summary.totalSpecialtiesCount ?? 0,
      icon: CategoryIcon,
      color: '#7c3aed',
      bg: '#ede9fe',
    },
  ];

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      {/* Primary KPI Cards */}
      <Grid container spacing={2.5}>
        {primaryCards.map((stat) => {
          const StatIcon = stat.icon;
          return (
            <Grid key={stat.title} size={{ xs: 12, sm: 6, lg: 3 }}>
              <Paper
                elevation={0}
                sx={{
                  p: 2.5,
                  borderRadius: '16px',
                  bgcolor: '#ffffff',
                  border: '1px solid var(--border-subtle, #e4ebe9)',
                  borderTop: `3px solid ${stat.color}`,
                  boxShadow: '0 2px 10px rgba(0, 40, 30, 0.04)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 1.5,
                  height: '100%',
                  transition: 'transform 0.18s ease, box-shadow 0.18s ease',
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: '0 8px 20px rgba(0, 40, 30, 0.08)',
                  },
                }}
              >
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Box
                    sx={{
                      width: 46,
                      height: 46,
                      borderRadius: '12px',
                      bgcolor: stat.bg,
                      color: stat.color,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <StatIcon sx={{ fontSize: 25 }} />
                  </Box>
                  <Chip
                    label={stat.badge}
                    size="small"
                    sx={{
                      height: 22,
                      fontSize: '0.68rem',
                      fontWeight: 700,
                      bgcolor: stat.bg,
                      color: stat.color,
                    }}
                  />
                </Stack>

                <Box>
                  <Typography sx={{ fontSize: '0.8rem', color: 'text.secondary', fontWeight: 600 }}>
                    {stat.title}
                  </Typography>
                  {isLoading ? (
                    <Skeleton variant="text" width={120} height={36} />
                  ) : (
                    <Typography
                      sx={{
                        fontSize: '1.45rem',
                        fontWeight: 800,
                        color: 'text.primary',
                        lineHeight: 1.25,
                        mt: 0.25,
                      }}
                    >
                      {stat.value}
                    </Typography>
                  )}
                  <Typography sx={{ fontSize: '0.73rem', color: 'text.secondary', mt: 0.5 }}>
                    {isLoading ? <Skeleton variant="text" width={150} /> : stat.sub}
                  </Typography>
                </Box>
              </Paper>
            </Grid>
          );
        })}
      </Grid>

      {/* Clinic Capacity Strip */}
      <Box
        sx={{
          p: { xs: 2, sm: 2.25 },
          borderRadius: '16px',
          background: 'linear-gradient(135deg, #eefaf6 0%, #e5f8f3 100%)',
          border: '1px solid #cce6de',
        }}
      >
        <Grid container spacing={2}>
          {capacityCards.map((item) => {
            const Icon = item.icon;
            return (
              <Grid key={item.title} size={{ xs: 12, sm: 6, lg: 3 }}>
                <Paper
                  elevation={0}
                  sx={{
                    p: 2,
                    borderRadius: '12px',
                    bgcolor: '#ffffff',
                    border: '1px solid #e4ebe9',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 1.5,
                    transition: 'box-shadow 0.18s ease',
                    '&:hover': { boxShadow: '0 4px 12px rgba(0, 40, 30, 0.06)' },
                  }}
                >
                  <Box>
                    <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 700 }}>
                      {item.title}
                    </Typography>
                    {isLoading ? (
                      <Skeleton variant="text" width={80} height={30} />
                    ) : (
                      <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 0.75, mt: 0.25 }}>
                        <Typography variant="h6" sx={{ fontWeight: 800, color: 'text.primary' }}>
                          {item.active}
                        </Typography>
                        <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                          نشط من {item.total}
                        </Typography>
                      </Box>
                    )}
                  </Box>
                  <Box
                    sx={{
                      width: 42,
                      height: 42,
                      borderRadius: '10px',
                      bgcolor: item.bg,
                      color: item.color,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Icon sx={{ fontSize: 22 }} />
                  </Box>
                </Paper>
              </Grid>
            );
          })}
        </Grid>
      </Box>
    </Box>
  );
}
