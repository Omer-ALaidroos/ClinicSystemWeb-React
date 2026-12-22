/**
 * DoctorFilterBar
 * Status filter tabs (all / scheduled / completed) with counts + live search input.
 */

import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import Typography from '@mui/material/Typography';
import SearchIcon from '@mui/icons-material/Search';

export function DoctorFilterBar({
  statusFilter,
  onStatusFilterChange,
  searchQuery,
  onSearchChange,
  counts,
}) {
  const tabs = [
    { key: 'all', label: 'جميع المواعيد', count: counts?.all ?? 0 },
    { key: 'scheduled', label: 'المجدولة (قيد الانتظار)', count: counts?.scheduled ?? 0 },
    { key: 'completed', label: 'المكتملة', count: counts?.completed ?? 0 },
  ];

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
        flexDirection: { xs: 'column', lg: 'row' },
        alignItems: { xs: 'stretch', lg: 'center' },
        justifyContent: 'space-between',
        gap: 2,
      }}
    >
      {/* Status Tabs */}
      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 0.75,
          p: 0.5,
          bgcolor: '#f1f5f9',
          borderRadius: '12px',
          border: '1px solid #e2e8f0',
        }}
      >
        {tabs.map((tab) => {
          const active = statusFilter === tab.key;
          return (
            <Button
              key={tab.key}
              onClick={() => onStatusFilterChange(tab.key)}
              size="small"
              sx={{
                px: 1.75,
                py: 0.75,
                borderRadius: '8px',
                fontSize: '0.8rem',
                fontWeight: 700,
                bgcolor: active ? 'primary.main' : 'transparent',
                color: active ? '#ffffff' : '#64748b',
                boxShadow: active ? '0 2px 4px rgba(0, 105, 82, 0.2)' : 'none',
                gap: 1,
                '&:hover': {
                  bgcolor: active ? 'primary.dark' : '#ffffff',
                  color: active ? '#ffffff' : '#1e293b',
                },
              }}
            >
              <span>{tab.label}</span>
              <Box
                component="span"
                sx={{
                  px: 0.85,
                  py: 0.15,
                  borderRadius: '9999px',
                  fontSize: '0.7rem',
                  fontWeight: 800,
                  bgcolor: active ? 'rgba(255,255,255,0.22)' : '#e2e8f0',
                  color: active ? '#ffffff' : '#475569',
                }}
              >
                {tab.count}
              </Box>
            </Button>
          );
        })}
      </Box>

      {/* Search + Sort Hint */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1.5,
          flex: { lg: '0 1 420px' },
        }}
      >
        <TextField
          size="small"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="بحث باسم المريض أو رقم الملف..."
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon fontSize="small" sx={{ color: 'text.secondary' }} />
                </InputAdornment>
              ),
            },
          }}
        />
        <Typography
          variant="caption"
          sx={{
            color: 'text.secondary',
            whiteSpace: 'nowrap',
            display: { xs: 'none', sm: 'block' },
            fontWeight: 600,
          }}
        >
          الترتيب: زمني تصاعدي
        </Typography>
      </Box>
    </Paper>
  );
}
