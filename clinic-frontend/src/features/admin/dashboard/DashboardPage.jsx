import { useState } from 'react';
import { Box, Alert, Button } from '@mui/material';
import { useAdminDashboard } from './hooks/useAdminDashboard';
import { DashboardHeader } from './components/dashboard_header';
import { DashboardSummaryCards } from './components/dashboard_summary_cards';
import { DashboardChartsSection } from './components/dashboard_charts_section';
import { DashboardRankingsSection } from './components/dashboard_rankings_section';
import { DashboardOperationsSection } from './components/dashboard_operations_section';

export default function AdminDashboardPage() {
  const [dateRange, setDateRange] = useState({ from: '', to: '' });

  const {
    data,
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = useAdminDashboard(dateRange);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <DashboardHeader
        from={dateRange.from}
        to={dateRange.to}
        period={data?.period}
        onDateChange={setDateRange}
        onRefresh={refetch}
        isFetching={isFetching}
      />

      {isError && (
        <Alert
          severity="error"
          sx={{ borderRadius: '14px' }}
          action={
            <Button color="inherit" size="small" onClick={() => refetch()}>
              إعادة المحاولة
            </Button>
          }
        >
          {error?.message || 'تعذر تحميل بيانات لوحة التحكم. يرجى المحاولة مرة أخرى.'}
        </Alert>
      )}

      <DashboardSummaryCards
        summary={data?.summary}
        dailyRevenueTrend={data?.dailyRevenueTrend}
        appointmentStatusBreakdown={data?.appointmentStatusBreakdown}
        from={dateRange.from}
        to={dateRange.to}
        isLoading={isLoading}
      />

      <DashboardChartsSection
        dailyRevenueTrend={data?.dailyRevenueTrend}
        appointmentStatusBreakdown={data?.appointmentStatusBreakdown}
        revenueByPaymentMethod={data?.revenueByPaymentMethod}
        isLoading={isLoading}
      />

      <DashboardRankingsSection
        topSpecialties={data?.topSpecialties}
        topDoctors={data?.topDoctors}
        isLoading={isLoading}
      />

      <DashboardOperationsSection
        todayAppointments={data?.todayAppointments}
        pendingInvoices={data?.pendingInvoices}
        upcomingScheduleExceptions={data?.upcomingScheduleExceptions}
        isLoading={isLoading}
      />
    </Box>
  );
}
