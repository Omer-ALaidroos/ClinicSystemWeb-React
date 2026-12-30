import { useState } from 'react';
import {
  Box,
  Grid,
  Paper,
  Typography,
  LinearProgress,
  Skeleton,
  Tooltip,
  Chip,
  Button,
  Stack,
} from '@mui/material';
import {
  APPOINTMENT_STATUS_META,
  PAYMENT_METHOD_META,
  formatCurrency,
  formatDashboardDate,
} from '../api/dashboardApi';

function formatShortDate(dateStr) {
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit' });
}

function buildSmoothPath(points) {
  if (points.length === 0) return '';
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;
  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 1; i < points.length; i += 1) {
    const prev = points[i - 1];
    const curr = points[i];
    const cpX = (prev.x + curr.x) / 2;
    d += ` C ${cpX} ${prev.y}, ${cpX} ${curr.y}, ${curr.x} ${curr.y}`;
  }
  return d;
}

function RevenueAreaChart({ data, maxRevenue }) {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const width = 560;
  const height = 210;
  const padTop = 20;
  const padBottom = 32;
  const padLeft = 52;
  const padRight = 18;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const points = data.map((point, idx) => {
    const revenue = Number(point.revenue ?? 0);
    const x =
      data.length === 1
        ? padLeft + plotW / 2
        : padLeft + (idx / (data.length - 1)) * plotW;
    const y = padTop + plotH - (revenue / maxRevenue) * plotH;
    return { ...point, revenue, x, y };
  });

  const linePath = buildSmoothPath(points);
  const baselineY = padTop + plotH;
  const areaPath =
    points.length > 1
      ? `${linePath} L ${points[points.length - 1].x} ${baselineY} L ${points[0].x} ${baselineY} Z`
      : '';

  const yTicks = [0, 0.5, 1].map((ratio) => ({
    value: Math.round(maxRevenue * ratio),
    y: padTop + plotH - ratio * plotH,
  }));

  const labelStep = Math.max(1, Math.ceil(points.length / 7));

  return (
    <Box sx={{ width: '100%', direction: 'ltr' }}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        style={{ width: '100%', height: 'auto', display: 'block', overflow: 'visible' }}
      >
        <defs>
          <linearGradient id="revenueAreaFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f9f7f" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#0f9f7f" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {/* Horizontal gridlines & Y-axis labels */}
        {yTicks.map((tick) => (
          <g key={tick.value}>
            <line
              x1={padLeft}
              x2={width - padRight}
              y1={tick.y}
              y2={tick.y}
              stroke="#e4ebe9"
              strokeDasharray="4 4"
            />
            <text
              x={padLeft - 8}
              y={tick.y + 4}
              textAnchor="end"
              fontSize="10.5"
              fill="#64748b"
              fontWeight="600"
            >
              {tick.value.toLocaleString('en-US')}
            </text>
          </g>
        ))}

        {/* Area & Smooth Curve */}
        {areaPath && <path d={areaPath} fill="url(#revenueAreaFill)" />}
        {points.length > 1 && (
          <path
            d={linePath}
            fill="none"
            stroke="#006952"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}

        {/* Active vertical guide */}
        {hoveredIdx !== null && points[hoveredIdx] && (
          <line
            x1={points[hoveredIdx].x}
            x2={points[hoveredIdx].x}
            y1={padTop}
            y2={baselineY}
            stroke="#0f9f7f"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
        )}

        {/* X-axis labels */}
        {points.map((point, idx) => {
          const showLabel = idx % labelStep === 0 || idx === points.length - 1;
          if (!showLabel) return null;
          return (
            <text
              key={`lbl-${point.date}`}
              x={point.x}
              y={height - 10}
              textAnchor="middle"
              fontSize="10"
              fill="#64748b"
              fontWeight="600"
            >
              {formatShortDate(point.date)}
            </text>
          );
        })}

        {/* Interactive data points */}
        {points.map((point, idx) => {
          const isHovered = hoveredIdx === idx;
          return (
            <Tooltip
              key={point.date}
              arrow
              placement="top"
              title={`${formatDashboardDate(point.date)} — ${formatCurrency(point.revenue)} (${point.appointmentsCount ?? 0} موعد)`}
            >
              <g
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                style={{ cursor: 'pointer' }}
              >
                <circle cx={point.x} cy={point.y} r="14" fill="transparent" />
                {isHovered && (
                  <circle cx={point.x} cy={point.y} r="9" fill="#0f9f7f" fillOpacity="0.2" />
                )}
                <circle
                  cx={point.x}
                  cy={point.y}
                  r={isHovered ? 5.5 : 4}
                  fill="#ffffff"
                  stroke="#006952"
                  strokeWidth="2.5"
                />
              </g>
            </Tooltip>
          );
        })}
      </svg>
    </Box>
  );
}

function RevenueBarsChart({ data, maxRevenue }) {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'flex-end',
        gap: 1.25,
        height: 210,
        pt: 3,
        pb: 1,
        px: 1,
        overflowX: 'auto',
      }}
    >
      {data.map((point) => {
        const revenue = Number(point.revenue ?? 0);
        const heightPct = Math.max(8, Math.round((revenue / maxRevenue) * 100));

        return (
          <Tooltip
            key={point.date}
            arrow
            title={`${formatDashboardDate(point.date)} — ${formatCurrency(revenue)} (${point.appointmentsCount ?? 0} موعد)`}
          >
            <Box
              sx={{
                flex: '1 0 38px',
                maxWidth: 64,
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'flex-end',
                gap: 0.6,
              }}
            >
              <Typography variant="caption" sx={{ fontWeight: 700, color: '#006952', fontSize: '0.68rem' }}>
                {revenue.toLocaleString('en-US')}
              </Typography>
              <Box
                sx={{
                  width: '100%',
                  height: `${heightPct}%`,
                  minHeight: 10,
                  borderRadius: '8px 8px 3px 3px',
                  background: 'linear-gradient(180deg, #14b895 0%, #006952 100%)',
                  transition: 'transform 0.18s ease, filter 0.18s ease',
                  '&:hover': { transform: 'scaleY(1.03)', filter: 'brightness(1.08)' },
                }}
              />
              <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.68rem', whiteSpace: 'nowrap' }}>
                {formatShortDate(point.date)}
              </Typography>
            </Box>
          </Tooltip>
        );
      })}
    </Box>
  );
}

export function DashboardChartsSection({
  dailyRevenueTrend = [],
  appointmentStatusBreakdown = [],
  revenueByPaymentMethod = [],
  isLoading = false,
}) {
  const [chartType, setChartType] = useState('area');

  const revenues = dailyRevenueTrend.map((d) => Number(d.revenue ?? 0));
  const maxRevenue = Math.max(...revenues, 1);
  const totalTrendRevenue = revenues.reduce((sum, val) => sum + val, 0);
  const avgRevenue =
    dailyRevenueTrend.length > 0 ? totalTrendRevenue / dailyRevenueTrend.length : 0;

  const totalPaymentRevenue = revenueByPaymentMethod.reduce(
    (sum, item) => sum + Number(item.totalAmount ?? 0),
    0
  );

  return (
    <Grid container spacing={2.5}>
      {/* Daily Revenue Trend */}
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
            display: 'flex',
            flexDirection: 'column',
            gap: 2,
          }}
        >
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 1.5, flexWrap: 'wrap' }}>
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 700, color: 'text.primary' }}>
                اتجاه الإيرادات اليومية
              </Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                مقارنة الإيرادات وعدد المواعيد خلال الفترة المحددة
              </Typography>
            </Box>

            <Box
              sx={{
                p: 0.4,
                borderRadius: '10px',
                bgcolor: '#f3f7f6',
                border: '1px solid #e4ebe9',
                display: 'flex',
                gap: 0.4,
              }}
            >
              {[
                { key: 'area', label: 'منحنى' },
                { key: 'bar', label: 'أعمدة' },
              ].map((opt) => {
                const active = chartType === opt.key;
                return (
                  <Button
                    key={opt.key}
                    size="small"
                    onClick={() => setChartType(opt.key)}
                    sx={{
                      minWidth: 56,
                      py: 0.35,
                      px: 1.25,
                      fontSize: '0.74rem',
                      fontWeight: 700,
                      borderRadius: '7px',
                      bgcolor: active ? '#006952' : 'transparent',
                      color: active ? '#ffffff' : 'text.secondary',
                      '&:hover': {
                        bgcolor: active ? '#005643' : '#e5f8f3',
                      },
                    }}
                  >
                    {opt.label}
                  </Button>
                );
              })}
            </Box>
          </Box>

          {isLoading ? (
            <Skeleton variant="rounded" height={220} sx={{ borderRadius: '12px' }} />
          ) : dailyRevenueTrend.length === 0 ? (
            <Box
              sx={{
                py: 7,
                textAlign: 'center',
                color: 'text.secondary',
                bgcolor: '#f8faf9',
                borderRadius: '12px',
                border: '1px dashed #d5e2de',
              }}
            >
              لا توجد بيانات إيرادات يومية خلال هذه الفترة.
            </Box>
          ) : (
            <>
              <Box
                sx={{
                  p: 1.5,
                  borderRadius: '12px',
                  bgcolor: '#fbfdfc',
                  border: '1px solid #edf2f0',
                  flex: 1,
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                {chartType === 'area' ? (
                  <RevenueAreaChart data={dailyRevenueTrend} maxRevenue={maxRevenue} />
                ) : (
                  <RevenueBarsChart data={dailyRevenueTrend} maxRevenue={maxRevenue} />
                )}
              </Box>

              {/* Quick trend summary strip */}
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: 1.25,
                }}
              >
                {[
                  { label: 'الإجمالي', value: formatCurrency(totalTrendRevenue), color: '#006952' },
                  { label: 'المتوسط اليومي', value: formatCurrency(avgRevenue), color: '#0284c7' },
                  { label: 'أعلى يوم', value: formatCurrency(Math.max(...revenues, 0)), color: '#6d28d9' },
                ].map((stat) => (
                  <Box
                    key={stat.label}
                    sx={{
                      p: 1.25,
                      borderRadius: '10px',
                      bgcolor: '#f8faf9',
                      border: '1px solid #edf2f0',
                      textAlign: 'center',
                    }}
                  >
                    <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600, display: 'block' }}>
                      {stat.label}
                    </Typography>
                    <Typography sx={{ fontSize: '0.82rem', fontWeight: 800, color: stat.color, mt: 0.25 }}>
                      {stat.value}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </>
          )}
        </Paper>
      </Grid>

      {/* Appointment Status Breakdown & Payment Method */}
      <Grid size={{ xs: 12, lg: 6 }}>
        <Stack spacing={2.5} sx={{ height: '100%' }}>
          <Paper
            elevation={0}
            sx={{
              p: 3,
              borderRadius: '16px',
              bgcolor: '#ffffff',
              border: '1px solid var(--border-subtle, #e4ebe9)',
              boxShadow: '0 2px 10px rgba(0, 40, 30, 0.03)',
              flex: 1,
            }}
          >
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2, color: 'text.primary' }}>
              توزيع حالات المواعيد
            </Typography>

            {isLoading ? (
              <Stack spacing={1.5}>
                <Skeleton variant="rounded" height={24} />
                <Skeleton variant="rounded" height={24} />
                <Skeleton variant="rounded" height={24} />
              </Stack>
            ) : appointmentStatusBreakdown.length === 0 ? (
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                لا توجد بيانات مواعيد لهذه الفترة.
              </Typography>
            ) : (
              <Stack spacing={1.75}>
                {appointmentStatusBreakdown.map((item) => {
                  const meta = APPOINTMENT_STATUS_META[item.status] ?? {
                    label: `حالة ${item.status}`,
                    color: '#006952',
                    bg: '#ddf5ee',
                  };
                  const pct = Number(item.percentage ?? 0);

                  return (
                    <Box key={item.status}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 1.5, mb: 0.6 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                          <Chip
                            label={meta.label}
                            size="small"
                            sx={{
                              bgcolor: meta.bg,
                              color: meta.color,
                              fontWeight: 700,
                              fontSize: '0.72rem',
                              height: 22,
                            }}
                          />
                          <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                            {item.count ?? 0} موعد
                          </Typography>
                        </Box>
                        <Typography variant="caption" sx={{ fontWeight: 800, color: 'text.primary' }}>
                          {pct.toFixed(1)}%
                        </Typography>
                      </Box>
                      <LinearProgress
                        variant="determinate"
                        value={Math.min(100, Math.max(0, pct))}
                        sx={{
                          height: 8,
                          borderRadius: 4,
                          bgcolor: '#eef3f1',
                          '& .MuiLinearProgress-bar': {
                            bgcolor: meta.color,
                            borderRadius: 4,
                          },
                        }}
                      />
                    </Box>
                  );
                })}
              </Stack>
            )}
          </Paper>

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
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2, color: 'text.primary' }}>
              الإيرادات حسب وسيلة الدفع
            </Typography>

            {isLoading ? (
              <Skeleton variant="rounded" height={68} />
            ) : revenueByPaymentMethod.length === 0 ? (
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                لا توجد مدفوعات مسجلة خلال هذه الفترة.
              </Typography>
            ) : (
              <Grid container spacing={1.5}>
                {revenueByPaymentMethod.map((item) => {
                  const meta = PAYMENT_METHOD_META[item.paymentMethod] ?? {
                    label: `وسيلة ${item.paymentMethod}`,
                    color: '#006952',
                    bg: '#ddf5ee',
                  };
                  const amount = Number(item.totalAmount ?? 0);
                  const share =
                    totalPaymentRevenue > 0
                      ? ((amount / totalPaymentRevenue) * 100).toFixed(1)
                      : '0.0';

                  return (
                    <Grid key={item.paymentMethod} size={{ xs: 12, sm: 6 }}>
                      <Box
                        sx={{
                          p: 2,
                          borderRadius: '12px',
                          bgcolor: meta.bg,
                          border: `1px solid ${meta.color}26`,
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: 1,
                        }}
                      >
                        <Box>
                          <Typography sx={{ fontWeight: 700, fontSize: '0.85rem', color: meta.color }}>
                            {meta.label}
                          </Typography>
                          <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                            {item.count ?? 0} عملية ({share}%)
                          </Typography>
                        </Box>
                        <Typography sx={{ fontWeight: 800, fontSize: '0.95rem', color: 'text.primary' }}>
                          {formatCurrency(amount)}
                        </Typography>
                      </Box>
                    </Grid>
                  );
                })}
              </Grid>
            )}
          </Paper>
        </Stack>
      </Grid>
    </Grid>
  );
}
