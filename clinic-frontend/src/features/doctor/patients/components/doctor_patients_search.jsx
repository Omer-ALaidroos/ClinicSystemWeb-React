/**
 * DoctorPatientsSearch
 * Search bar for filtering doctor's patients by full name, with result count summary.
 */

import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import SearchIcon from '@mui/icons-material/Search';
import CloseIcon from '@mui/icons-material/Close';

export function DoctorPatientsSearch({
  searchQuery,
  onSearchChange,
  loadedCount = 0,
  totalCount = 0,
}) {
  return (
    <Paper
      elevation={0}
      sx={{
        p: 2,
        borderRadius: '16px',
        bgcolor: '#ffffff',
        border: '1px solid var(--border-subtle, #e4ebe9)',
        boxShadow: 'var(--shadow-sm, 0 1px 8px rgba(0,0,0,0.04))',
        display: 'flex',
        flexDirection: { xs: 'column', sm: 'row' },
        alignItems: { xs: 'stretch', sm: 'center' },
        justifyContent: 'space-between',
        gap: 2,
      }}
    >
      <TextField
        size="small"
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="ابحث باسم المريض..."
        sx={{
          flex: { sm: '0 1 420px' },
          '& .MuiOutlinedInput-root': {
            borderRadius: '10px',
            bgcolor: '#f8fafc',
          },
        }}
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon fontSize="small" sx={{ color: 'text.secondary' }} />
              </InputAdornment>
            ),
            endAdornment: searchQuery ? (
              <InputAdornment position="end">
                <IconButton
                  size="small"
                  aria-label="مسح البحث"
                  onClick={() => onSearchChange('')}
                >
                  <CloseIcon fontSize="small" />
                </IconButton>
              </InputAdornment>
            ) : null,
          },
        }}
      />

      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 600 }}>
          عرض{' '}
          <Box component="span" sx={{ color: 'text.primary', fontWeight: 800 }}>
            {loadedCount}
          </Box>{' '}
          من أصل{' '}
          <Box component="span" sx={{ color: 'primary.main', fontWeight: 800 }}>
            {totalCount}
          </Box>{' '}
          مريض
        </Typography>
      </Box>
    </Paper>
  );
}
