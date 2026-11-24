/**
 * DoctorsSummaryStrip Component
 * Shows key indicators for total, active, and inactive doctors.
 * Designed with the Hayat Clinic mint theme and rounded card aesthetics.
 */

import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Skeleton from '@mui/material/Skeleton';
import Grid from '@mui/material/Grid';
import GroupsIcon from '@mui/icons-material/Groups';
import MedicalServicesIcon from '@mui/icons-material/MedicalServices';
import HourglassTopIcon from '@mui/icons-material/HourglassTop';

export function DoctorsSummaryStrip({
  totalDoctors = 0,
  activeDoctors = 0,
  inactiveDoctors = 0,
  isLoading = false,
}) {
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
        {/* Card 1: Total Doctors */}
        <Grid size={{ xs: 12, md: 4 }}>
          <Paper
            elevation={0}
            sx={{
              p: 2.5,
              borderRadius: '12px',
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
                إجمالي الكادر الطبي
              </Typography>
              {isLoading ? (
                <Skeleton variant="text" width={110} height={36} />
              ) : (
                <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1 }}>
                  <Typography variant="h5" sx={{ fontWeight: 800, color: 'text.primary' }}>
                    {totalDoctors}
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.secondary' }}>
                    طبيب مسجل
                  </Typography>
                </Box>
              )}
              <Typography variant="caption" sx={{ color: 'text.secondary', mt: 0.5, display: 'block' }}>
                في كافة العيادات والأقسام التخصصية
              </Typography>
            </Box>

            <Box
              sx={{
                width: 52,
                height: 52,
                borderRadius: '12px',
                bgcolor: 'var(--surface-container-low, #e5f8f3)',
                color: 'primary.main',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <GroupsIcon sx={{ fontSize: 28 }} />
            </Box>
          </Paper>
        </Grid>

        {/* Card 2: Active Doctors */}
        <Grid size={{ xs: 12, md: 4 }}>
          <Paper
            elevation={0}
            sx={{
              p: 2.5,
              borderRadius: '12px',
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
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                  الأطباء المناوبين والنشطين
                </Typography>
                <Box
                  sx={{
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    bgcolor: '#16a36a',
                    boxShadow: '0 0 0 3px rgba(22, 163, 106, 0.2)',
                  }}
                />
              </Box>
              {isLoading ? (
                <Skeleton variant="text" width={110} height={36} />
              ) : (
                <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1 }}>
                  <Typography variant="h5" sx={{ fontWeight: 800, color: '#006952' }}>
                    {activeDoctors}
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600, color: '#006952' }}>
                    طبيب نشط
                  </Typography>
                </Box>
              )}
              <Typography variant="caption" sx={{ color: 'text.secondary', mt: 0.5, display: 'block' }}>
                متاحون لاستقبال الحجوزات اليوم
              </Typography>
            </Box>

            <Box
              sx={{
                width: 52,
                height: 52,
                borderRadius: '12px',
                bgcolor: '#ddf5ee',
                color: '#006952',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <MedicalServicesIcon sx={{ fontSize: 26 }} />
            </Box>
          </Paper>
        </Grid>

        {/* Card 3: Inactive / On Leave Doctors */}
        <Grid size={{ xs: 12, md: 4 }}>
          <Paper
            elevation={0}
            sx={{
              p: 2.5,
              borderRadius: '12px',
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
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                  الأطباء في إجازة / معطّلين
                </Typography>
                <Box
                  sx={{
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    bgcolor: '#d97706',
                    boxShadow: '0 0 0 3px rgba(217, 119, 6, 0.2)',
                  }}
                />
              </Box>
              {isLoading ? (
                <Skeleton variant="text" width={110} height={36} />
              ) : (
                <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1 }}>
                  <Typography variant="h5" sx={{ fontWeight: 800, color: '#d97706' }}>
                    {inactiveDoctors}
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600, color: '#d97706' }}>
                    أطباء غير متاحين
                  </Typography>
                </Box>
              )}
              <Typography variant="caption" sx={{ color: 'text.secondary', mt: 0.5, display: 'block' }}>
                إجازات دورية أو حسابات موقوفة
              </Typography>
            </Box>

            <Box
              sx={{
                width: 52,
                height: 52,
                borderRadius: '12px',
                bgcolor: '#fef3e2',
                color: '#d97706',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <HourglassTopIcon sx={{ fontSize: 26 }} />
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}

export default DoctorsSummaryStrip;
