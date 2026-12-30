import {
  Box,
  Grid,
  Paper,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Skeleton,
  Stack,
  Button,
} from '@mui/material';
import { NavLink } from 'react-router';
import {
  APPOINTMENT_STATUS_META,
  PAYMENT_STATUS_META,
  formatCurrency,
  formatDashboardDate,
  formatDashboardTime,
} from '../api/dashboardApi';

function SectionEmpty({ message }) {
  return (
    <Box
      sx={{
        py: 4.5,
        textAlign: 'center',
        color: 'text.secondary',
        bgcolor: '#f8faf9',
        borderRadius: 2.5,
        border: '1px dashed #d5e2de',
      }}
    >
      <Typography variant="body2">{message}</Typography>
    </Box>
  );
}

function StatusChip({ value, map, fallbackPrefix = 'حالة' }) {
  const meta = map[value] ?? {
    label: `${fallbackPrefix} ${value ?? ''}`.trim(),
    color: '#475569',
    bg: '#f1f5f9',
  };
  return (
    <Chip
      label={meta.label}
      size="small"
      sx={{
        bgcolor: meta.bg,
        color: meta.color,
        fontWeight: 700,
        fontSize: '0.72rem',
        height: 24,
      }}
    />
  );
}

export function DashboardOperationsSection({
  todayAppointments = [],
  pendingInvoices = [],
  upcomingScheduleExceptions = [],
  isLoading = false,
}) {
  return (
    <Stack spacing={2.5}>
      {/* Today's Appointments */}
      <Paper
        elevation={0}
        sx={{
          p: 3,
          borderRadius: '16px',
          bgcolor: '#ffffff',
          border: '1px solid var(--border-subtle, #e4ebe9)',
          boxShadow: '0 2px 10px rgba(0, 40, 30, 0.03)',
        }}
      >
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
          <Box>
            <Stack direction="row" spacing={1} alignItems="center">
              <Typography variant="h6" sx={{ fontWeight: 700, color: 'text.primary' }}>
                مواعيد اليوم
              </Typography>
              {!isLoading && (
                <Chip
                  label={todayAppointments.length}
                  size="small"
                  sx={{ bgcolor: '#e5f8f3', color: '#006952', fontWeight: 800, height: 22 }}
                />
              )}
            </Stack>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              أحدث المواعيد المجدولة لهذا اليوم وحالة كل منها
            </Typography>
          </Box>
          <Button
            component={NavLink}
            to="/admin/appointments"
            size="small"
            variant="outlined"
            sx={{ borderRadius: 2.5, fontWeight: 700 }}
          >
            عرض الكل
          </Button>
        </Stack>

        {isLoading ? (
          <Skeleton variant="rounded" height={160} sx={{ borderRadius: 2 }} />
        ) : todayAppointments.length === 0 ? (
          <SectionEmpty message="لا توجد مواعيد مسجلة لليوم." />
        ) : (
          <TableContainer sx={{ border: '1px solid #edf2f0', borderRadius: 2.5 }}>
            <Table size="small">
              <TableHead>
                <TableRow sx={{ bgcolor: '#f3f7f6' }}>
                  <TableCell sx={{ fontWeight: 700, py: 1.5 }}>المريض</TableCell>
                  <TableCell sx={{ fontWeight: 700, py: 1.5 }}>الطبيب</TableCell>
                  <TableCell sx={{ fontWeight: 700, py: 1.5 }}>التخصص</TableCell>
                  <TableCell sx={{ fontWeight: 700, py: 1.5 }}>الوقت</TableCell>
                  <TableCell sx={{ fontWeight: 700, py: 1.5 }}>الحالة</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {todayAppointments.map((appt, idx) => (
                  <TableRow
                    key={appt.id ?? appt.appointmentId ?? idx}
                    hover
                    sx={{ '&:last-child td': { borderBottom: 0 } }}
                  >
                    <TableCell sx={{ fontWeight: 700, py: 1.35 }}>
                      {appt.patientName ?? '—'}
                    </TableCell>
                    <TableCell>{appt.doctorName ?? '—'}</TableCell>
                    <TableCell>{appt.specialtyName ?? '—'}</TableCell>
                    <TableCell sx={{ whiteSpace: 'nowrap', fontWeight: 600 }}>
                      {formatDashboardTime(appt.startTime ?? appt.appointmentTime)}
                    </TableCell>
                    <TableCell>
                      <StatusChip value={appt.status} map={APPOINTMENT_STATUS_META} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Paper>

      {/* Pending Invoices & Upcoming Schedule Exceptions */}
      <Grid container spacing={2.5}>
        <Grid size={{ xs: 12, lg: 6 }}>
          <Paper
            elevation={0}
            sx={{
              p: 3,
              borderRadius: '16px',
              bgcolor: '#ffffff',
              border: '1px solid var(--border-subtle, #e4ebe9)',
              boxShadow: '0 2px 10px rgba(0, 40, 30, 0.03)',
              height: '100%',
            }}
          >
            <Box sx={{ mb: 2 }}>
              <Stack direction="row" spacing={1} alignItems="center">
                <Typography variant="h6" sx={{ fontWeight: 700, color: 'text.primary' }}>
                  الفواتير المعلقة
                </Typography>
                {!isLoading && (
                  <Chip
                    label={pendingInvoices.length}
                    size="small"
                    sx={{ bgcolor: '#fef3e2', color: '#b45309', fontWeight: 800, height: 22 }}
                  />
                )}
              </Stack>
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                فواتير بانتظار السداد أو فشلت عملية دفعها
              </Typography>
            </Box>

            {isLoading ? (
              <Skeleton variant="rounded" height={140} sx={{ borderRadius: 2 }} />
            ) : pendingInvoices.length === 0 ? (
              <SectionEmpty message="لا توجد فواتير معلقة حالياً." />
            ) : (
              <Stack spacing={1.25}>
                {pendingInvoices.map((inv, idx) => (
                  <Box
                    key={inv.invoiceId ?? inv.id ?? idx}
                    sx={{
                      p: 1.75,
                      borderRadius: 2.5,
                      border: '1px solid #edf2f0',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 1.5,
                      transition: 'background-color 0.15s ease, border-color 0.15s ease',
                      '&:hover': { bgcolor: '#fffbf5', borderColor: '#fde6c4' },
                    }}
                  >
                    <Box sx={{ minWidth: 0 }}>
                      <Typography variant="body2" noWrap sx={{ fontWeight: 700 }}>
                        {inv.patientName ?? `فاتورة #${inv.invoiceId ?? inv.id ?? idx + 1}`}
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                        {[
                          inv.doctorName,
                          inv.appointmentDate ? formatDashboardDate(inv.appointmentDate) : null,
                        ]
                          .filter(Boolean)
                          .join(' · ') || '—'}
                      </Typography>
                    </Box>
                    <Stack direction="row" spacing={1} alignItems="center" sx={{ flexShrink: 0 }}>
                      <Typography variant="body2" sx={{ fontWeight: 800, color: '#b45309' }}>
                        {formatCurrency(inv.amount ?? inv.totalAmount)}
                      </Typography>
                      <StatusChip
                        value={inv.paymentStatus ?? inv.status ?? 0}
                        map={PAYMENT_STATUS_META}
                        fallbackPrefix="دفع"
                      />
                    </Stack>
                  </Box>
                ))}
              </Stack>
            )}
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, lg: 6 }}>
          <Paper
            elevation={0}
            sx={{
              p: 3,
              borderRadius: '16px',
              bgcolor: '#ffffff',
              border: '1px solid var(--border-subtle, #e4ebe9)',
              boxShadow: '0 2px 10px rgba(0, 40, 30, 0.03)',
              height: '100%',
            }}
          >
            <Box sx={{ mb: 2 }}>
              <Stack direction="row" spacing={1} alignItems="center">
                <Typography variant="h6" sx={{ fontWeight: 700, color: 'text.primary' }}>
                  استثناءات الجداول القادمة
                </Typography>
                {!isLoading && (
                  <Chip
                    label={upcomingScheduleExceptions.length}
                    size="small"
                    sx={{ bgcolor: '#fef3e2', color: '#b45309', fontWeight: 800, height: 22 }}
                  />
                )}
              </Stack>
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                إجازات الأطباء والتعديلات الاستثنائية على أوقات الدوام
              </Typography>
            </Box>

            {isLoading ? (
              <Skeleton variant="rounded" height={140} sx={{ borderRadius: 2 }} />
            ) : upcomingScheduleExceptions.length === 0 ? (
              <SectionEmpty message="لا توجد استثناءات جداول قادمة." />
            ) : (
              <Stack spacing={1.25}>
                {upcomingScheduleExceptions.map((ex, idx) => (
                  <Box
                    key={ex.id ?? idx}
                    sx={{
                      p: 1.75,
                      borderRadius: 2.5,
                      bgcolor: '#fef9f2',
                      border: '1px solid #fde6c4',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 1.5,
                      transition: 'transform 0.15s ease',
                      '&:hover': { transform: 'translateX(-2px)' },
                    }}
                  >
                    <Box sx={{ minWidth: 0 }}>
                      <Typography variant="body2" noWrap sx={{ fontWeight: 700 }}>
                        {ex.doctorName ?? 'طبيب'}
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                        {ex.reason || 'تعديل استثنائي على الجدول'}
                      </Typography>
                    </Box>
                    <Box sx={{ textAlign: 'left', flexShrink: 0 }}>
                      <Typography variant="caption" sx={{ fontWeight: 700, color: '#b45309', display: 'block' }}>
                        {formatDashboardDate(ex.exceptionDate ?? ex.date)}
                      </Typography>
                      <Chip
                        label={ex.isAvailable ? 'دوام معدل' : 'غير متاح'}
                        size="small"
                        sx={{
                          mt: 0.25,
                          height: 20,
                          fontSize: '0.68rem',
                          fontWeight: 700,
                          bgcolor: ex.isAvailable ? '#e0f2fe' : '#ffdad6',
                          color: ex.isAvailable ? '#0284c7' : '#ba1a1a',
                        }}
                      />
                    </Box>
                  </Box>
                ))}
              </Stack>
            )}
          </Paper>
        </Grid>
      </Grid>
    </Stack>
  );
}
