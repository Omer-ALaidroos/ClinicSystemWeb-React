import { Box, Grid, Paper, Typography, Skeleton, Chip, LinearProgress } from '@mui/material';
import { formatCurrency } from '../api/dashboardApi';

function RankingEmpty({ text }) {
  return (
    <Box
      sx={{
        py: 5,
        textAlign: 'center',
        color: 'text.secondary',
        bgcolor: '#f8faf9',
        borderRadius: 2.5,
        border: '1px dashed #d5e2de',
      }}
    >
      <Typography variant="body2">{text}</Typography>
    </Box>
  );
}

function RankingSkeleton() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
      {[1, 2, 3].map((row) => (
        <Skeleton key={row} variant="rounded" height={64} sx={{ borderRadius: 2.5 }} />
      ))}
    </Box>
  );
}

function getRankBadgeStyle(idx, primaryColor, primaryBg) {
  if (idx === 0) {
    return { bgcolor: primaryBg, color: primaryColor, border: `1px solid ${primaryColor}33` };
  }
  if (idx === 1) {
    return { bgcolor: '#fef3e2', color: '#b45309', border: '1px solid #f5c97a' };
  }
  if (idx === 2) {
    return { bgcolor: '#ede9fe', color: '#6d28d9', border: '1px solid #d5c8fb' };
  }
  return { bgcolor: '#f1f5f4', color: 'text.secondary', border: '1px solid #e4ebe9' };
}

function RankBadge({ index, primaryColor, primaryBg }) {
  return (
    <Box
      sx={{
        width: 34,
        height: 34,
        borderRadius: '10px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: 800,
        fontSize: '0.8rem',
        flexShrink: 0,
        ...getRankBadgeStyle(index, primaryColor, primaryBg),
      }}
    >
      #{index + 1}
    </Box>
  );
}

export function DashboardRankingsSection({
  topSpecialties = [],
  topDoctors = [],
  isLoading = false,
}) {
  const maxSpecialtyRevenue = Math.max(
    ...topSpecialties.map((item) => Number(item.totalRevenue ?? item.revenue ?? 0)),
    1
  );

  const maxDoctorRevenue = Math.max(
    ...topDoctors.map((item) => Number(item.totalRevenue ?? item.revenue ?? 0)),
    1
  );

  return (
    <Grid container spacing={2.5}>
      {/* Top Specialties */}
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
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 1.5, mb: 2.25 }}>
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 700, color: 'text.primary' }}>
                أعلى التخصصات أداءً
              </Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                مرتبة حسب الإيرادات وعدد المواعيد خلال الفترة المحددة
              </Typography>
            </Box>
            {!isLoading && topSpecialties.length > 0 && (
              <Chip
                label={`${topSpecialties.length} تخصص`}
                size="small"
                sx={{ bgcolor: '#ddf5ee', color: '#006952', fontWeight: 700, height: 24, flexShrink: 0 }}
              />
            )}
          </Box>

          {isLoading ? (
            <RankingSkeleton />
          ) : topSpecialties.length === 0 ? (
            <RankingEmpty text="لا توجد بيانات تخصصات خلال هذه الفترة." />
          ) : (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
              {topSpecialties.map((spec, idx) => {
                const name = spec.specialtyName ?? spec.name ?? `تخصص ${idx + 1}`;
                const count = spec.appointmentsCount ?? spec.count ?? 0;
                const revenue = Number(spec.totalRevenue ?? spec.revenue ?? 0);
                const pct = Math.min(100, Math.round((revenue / maxSpecialtyRevenue) * 100));

                return (
                  <Box
                    key={spec.specialtyId ?? spec.id ?? name}
                    sx={{
                      p: 1.75,
                      borderRadius: '12px',
                      border: '1px solid #edf2f0',
                      bgcolor: '#ffffff',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 1.1,
                      transition: 'background-color 0.15s ease, border-color 0.15s ease',
                      '&:hover': { bgcolor: '#f7fbf9', borderColor: '#cce6de' },
                    }}
                  >
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 1.5 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, minWidth: 0 }}>
                        <RankBadge index={idx} primaryColor="#006952" primaryBg="#ddf5ee" />
                        <Box sx={{ minWidth: 0 }}>
                          <Typography variant="body2" noWrap sx={{ fontWeight: 700, color: 'text.primary' }}>
                            {name}
                          </Typography>
                          <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                            {count} موعد خلال الفترة
                          </Typography>
                        </Box>
                      </Box>
                      <Typography variant="body2" sx={{ fontWeight: 800, color: '#006952', flexShrink: 0 }}>
                        {formatCurrency(revenue)}
                      </Typography>
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={pct}
                      sx={{
                        height: 6,
                        borderRadius: 3,
                        bgcolor: '#eef3f1',
                        '& .MuiLinearProgress-bar': { bgcolor: '#0f9f7f', borderRadius: 3 },
                      }}
                    />
                  </Box>
                );
              })}
            </Box>
          )}
        </Paper>
      </Grid>

      {/* Top Doctors */}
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
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 1.5, mb: 2.25 }}>
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 700, color: 'text.primary' }}>
                أفضل الأطباء أداءً
              </Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                الأطباء الأعلى إيراداً ونشاطاً في المواعيد
              </Typography>
            </Box>
            {!isLoading && topDoctors.length > 0 && (
              <Chip
                label={`${topDoctors.length} طبيب`}
                size="small"
                sx={{ bgcolor: '#e0f2fe', color: '#0284c7', fontWeight: 700, height: 24, flexShrink: 0 }}
              />
            )}
          </Box>

          {isLoading ? (
            <RankingSkeleton />
          ) : topDoctors.length === 0 ? (
            <RankingEmpty text="لا توجد بيانات أطباء خلال هذه الفترة." />
          ) : (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
              {topDoctors.map((doc, idx) => {
                const name = doc.doctorName ?? doc.fullName ?? doc.name ?? `طبيب ${idx + 1}`;
                const specialty = doc.specialtyName ?? '';
                const count = doc.appointmentsCount ?? doc.completedAppointmentsCount ?? 0;
                const revenue = Number(doc.totalRevenue ?? doc.revenue ?? 0);
                const pct = Math.min(100, Math.round((revenue / maxDoctorRevenue) * 100));

                return (
                  <Box
                    key={doc.doctorId ?? doc.id ?? name}
                    sx={{
                      p: 1.75,
                      borderRadius: '12px',
                      border: '1px solid #edf2f0',
                      bgcolor: '#ffffff',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 1.1,
                      transition: 'background-color 0.15s ease, border-color 0.15s ease',
                      '&:hover': { bgcolor: '#f5fafe', borderColor: '#bae6fd' },
                    }}
                  >
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 1.5 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, minWidth: 0 }}>
                        <RankBadge index={idx} primaryColor="#0284c7" primaryBg="#e0f2fe" />
                        <Box sx={{ minWidth: 0 }}>
                          <Typography variant="body2" noWrap sx={{ fontWeight: 700, color: 'text.primary' }}>
                            {name}
                          </Typography>
                          {(specialty || count > 0) && (
                            <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600, display: 'block', lineHeight: 1.3 }}>
                              {[specialty, `${count} موعد`].filter(Boolean).join(' · ')}
                            </Typography>
                          )}
                        </Box>
                      </Box>
                      <Typography variant="body2" sx={{ fontWeight: 800, color: '#0284c7', flexShrink: 0 }}>
                        {formatCurrency(revenue)}
                      </Typography>
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={pct}
                      sx={{
                        height: 6,
                        borderRadius: 3,
                        bgcolor: '#eef3f1',
                        '& .MuiLinearProgress-bar': { bgcolor: '#0284c7', borderRadius: 3 },
                      }}
                    />
                  </Box>
                );
              })}
            </Box>
          )}
        </Paper>
      </Grid>
    </Grid>
  );
}
