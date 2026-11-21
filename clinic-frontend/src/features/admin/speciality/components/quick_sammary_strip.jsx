import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Skeleton from '@mui/material/Skeleton';

export function QuickSummaryStrip({
  totalSpecialties = 0,
  activeSpecialties = 0,
  totalDoctors = 0,
  isLoading = false,
}) {
  return (
    <Paper
      elevation={0}
      sx={{
        p: 2.5,
        borderRadius: '16px',
        bgcolor: 'var(--surface-container-low, #e5f8f3)',
        border: '1px solid var(--border-subtle, #e4ebe9)',
        display: 'flex',
        flexWrap: 'wrap',
        gap: { xs: 2, md: 4 },
      }}
    >
      <Box>
        <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
          إجمالي التخصصات
        </Typography>
        {isLoading ? (
          <Skeleton variant="text" width={80} height={32} />
        ) : (
          <Typography variant="h6" sx={{ fontWeight: 800, color: 'primary.main' }}>
            {totalSpecialties} تخصصات
          </Typography>
        )}
      </Box>

      <Box sx={{ borderRight: '1px solid var(--border-subtle, #e4ebe9)', pr: { xs: 2, md: 4 } }}>
        <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
          التخصصات النشطة
        </Typography>
        {isLoading ? (
          <Skeleton variant="text" width={60} height={32} />
        ) : (
          <Typography variant="h6" sx={{ fontWeight: 800, color: '#16a36a' }}>
            {activeSpecialties} نشط
          </Typography>
        )}
      </Box>

      <Box sx={{ borderRight: '1px solid var(--border-subtle, #e4ebe9)', pr: { xs: 2, md: 4 } }}>
        <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
          إجمالي الأطباء الموزعين
        </Typography>
        {isLoading ? (
          <Skeleton variant="text" width={70} height={32} />
        ) : (
          <Typography variant="h6" sx={{ fontWeight: 800, color: 'text.primary' }}>
            {totalDoctors} طبيب
          </Typography>
        )}
      </Box>
    </Paper>
  );
}