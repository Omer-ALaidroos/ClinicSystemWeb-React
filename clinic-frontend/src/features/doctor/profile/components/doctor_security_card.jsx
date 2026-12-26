/**
 * DoctorSecurityCard
 * Dedicated security section for managing the doctor's account password.
 */

import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import LockResetIcon from '@mui/icons-material/LockReset';
import SecurityIcon from '@mui/icons-material/Security';

export function DoctorSecurityCard({ onOpenChangePassword }) {
  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 2.5, md: 3 },
        borderRadius: '16px',
        bgcolor: '#ffffff',
        border: '1px solid var(--border-subtle, #e4ebe9)',
        boxShadow: 'var(--shadow-sm, 0 1px 8px rgba(0,0,0,0.04))',
        display: 'flex',
        flexDirection: { xs: 'column', sm: 'row' },
        alignItems: { xs: 'flex-start', sm: 'center' },
        justifyContent: 'space-between',
        gap: 2,
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <Box
          sx={{
            width: 48,
            height: 48,
            borderRadius: '14px',
            bgcolor: 'var(--surface-container-low, #e5f8f3)',
            color: 'primary.main',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <SecurityIcon sx={{ fontSize: 24 }} />
        </Box>

        <Box>
          <Typography variant="subtitle1" sx={{ fontWeight: 800, color: 'text.primary' }}>
            الأمان وكلمة المرور
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.25 }}>
            حافظ على أمان حسابك الطبي عبر تحديث كلمة المرور الخاصة بك بشكل دوري
          </Typography>
        </Box>
      </Box>

      <Button
        variant="contained"
        disableElevation
        startIcon={<LockResetIcon />}
        onClick={onOpenChangePassword}
        sx={{
          borderRadius: '12px',
          px: 2.5,
          py: 1,
          fontWeight: 700,
          flexShrink: 0,
          alignSelf: { xs: 'stretch', sm: 'center' },
          gap: 0.75,
          '& .MuiButton-startIcon': { margin: 0 },
        }}
      >
        تغيير كلمة المرور
      </Button>
    </Paper>
  );
}
