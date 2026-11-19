/**
 * ErrorBanner — Animated error alert banner for login errors.
 */

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Collapse from '@mui/material/Collapse';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutlineOutlined';

export default function ErrorBanner({ message, visible }) {
  return (
    <Collapse in={visible}>
      <Box
        role="alert"
        aria-live="polite"
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1.5,
          px: 2,
          py: 1.5,
          borderRadius: '12px',
          bgcolor: '#ffdad6',
          color: '#93000a',
          fontSize: '0.875rem',
          fontWeight: 500,
          mb: 2,
          border: '1px solid rgba(186, 26, 26, 0.25)',
          animation: visible ? 'bannerFadeIn 0.2s ease-in-out' : 'none',
          '@keyframes bannerFadeIn': {
            from: { opacity: 0, transform: 'translateY(-4px)' },
            to: { opacity: 1, transform: 'translateY(0)' },
          },
        }}
      >
        <ErrorOutlineIcon
          sx={{ fontSize: 20, color: '#ba1a1a', flexShrink: 0 }}
        />
        <Typography sx={{ fontSize: '0.875rem', fontWeight: 500, color: 'inherit' }}>
          {message}
        </Typography>
      </Box>
    </Collapse>
  );
}
