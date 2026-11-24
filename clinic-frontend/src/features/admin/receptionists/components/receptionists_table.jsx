/**
 * ReceptionistsTable Component
 * Custom data table for receptionists with search, status filtering,
 * skeleton loading states, empty state, pagination, and action menus.
 */

import { useState, useMemo } from 'react';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Chip from '@mui/material/Chip';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Skeleton from '@mui/material/Skeleton';
import Avatar from '@mui/material/Avatar';
import SearchIcon from '@mui/icons-material/Search';
import EditIcon from '@mui/icons-material/Edit';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import BlockIcon from '@mui/icons-material/Block';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlined';
import GroupsIcon from '@mui/icons-material/Groups';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import AddIcon from '@mui/icons-material/Add';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';

function getInitials(name) {
  if (!name) return 'م';
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[parts.length - 1][0]}`;
  }
  return parts[0]?.[0] || 'م';
}

const PAGE_SIZE = 7;

export function ReceptionistsTable({
  receptionists = [],
  isLoading = false,
  onEdit,
  onDeactivate,
  onRestore,
  onAddNew,
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [currentPage, setCurrentPage] = useState(1);

  // Action Menu State
  const [menuAnchor, setMenuAnchor] = useState(null);
  const [selectedForMenu, setSelectedForMenu] = useState(null);

  const handleOpenMenu = (event, rec) => {
    setMenuAnchor(event.currentTarget);
    setSelectedForMenu(rec);
  };

  const handleCloseMenu = () => {
    setMenuAnchor(null);
    setSelectedForMenu(null);
  };

  // Status counts (from full list)
  const totalCount = receptionists.length;
  const activeCount = receptionists.filter((r) => r.isActive).length;
  const inactiveCount = receptionists.filter((r) => !r.isActive).length;

  // Filtered receptionists
  const filtered = useMemo(() => {
    return receptionists.filter((rec) => {
      if (statusFilter === 'ACTIVE' && !rec.isActive) return false;
      if (statusFilter === 'INACTIVE' && rec.isActive) return false;

      if (searchTerm.trim()) {
        const q = searchTerm.trim().toLowerCase();
        const nameMatch = (rec.fullName || '').toLowerCase().includes(q);
        const emailMatch = (rec.email || '').toLowerCase().includes(q);
        const phoneMatch = (rec.phoneNumber || '').toLowerCase().includes(q);
        if (!nameMatch && !emailMatch && !phoneMatch) return false;
      }

      return true;
    });
  }, [receptionists, statusFilter, searchTerm]);

  // Pagination
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const validPage = Math.min(currentPage, totalPages);
  const startIndex = (validPage - 1) * PAGE_SIZE;
  const paginated = filtered.slice(startIndex, startIndex + PAGE_SIZE);

  const handleResetFilters = () => {
    setSearchTerm('');
    setStatusFilter('ALL');
    setCurrentPage(1);
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      {/* ── Search & Filter Toolbar ───────────────────────────────────────── */}
      <Paper
        elevation={0}
        sx={{
          p: { xs: 1.5, sm: 2 },
          borderRadius: '16px',
          bgcolor: '#ffffff',
          border: '1px solid var(--border-subtle, #e4ebe9)',
          display: 'flex',
          flexDirection: { xs: 'column', lg: 'row' },
          alignItems: { xs: 'stretch', lg: 'center' },
          justifyContent: 'space-between',
          gap: 2,
        }}
      >
        {/* Search Input */}
        <Box sx={{ flex: 1, maxWidth: { lg: 420 } }}>
          <TextField
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            placeholder="البحث بالاسم أو البريد الإلكتروني أو رقم الهاتف..."
            size="small"
            fullWidth
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ color: 'text.secondary', fontSize: 20 }} />
                  </InputAdornment>
                ),
              },
            }}
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: '12px',
                bgcolor: 'var(--surface-container-low, #f7faf9)',
              },
            }}
          />
        </Box>

        {/* Status Segment Tabs */}
        <Box
          sx={{
            display: 'inline-flex',
            p: 0.5,
            borderRadius: '10px',
            bgcolor: 'var(--surface-container-low, #e5f8f3)',
          }}
        >
          {[
            { key: 'ALL', label: `الكل (${totalCount})` },
            { key: 'ACTIVE', label: `نشط (${activeCount})`, color: '#006952' },
            { key: 'INACTIVE', label: `معطّل (${inactiveCount})`, color: '#d97706' },
          ].map(({ key, label, color }) => (
            <Button
              key={key}
              size="small"
              onClick={() => {
                setStatusFilter(key);
                setCurrentPage(1);
              }}
              sx={{
                borderRadius: '8px',
                px: 1.5,
                py: 0.5,
                fontWeight: 700,
                fontSize: '0.8rem',
                bgcolor: statusFilter === key ? '#ffffff' : 'transparent',
                color: statusFilter === key ? (color || 'primary.main') : 'text.secondary',
                boxShadow: statusFilter === key ? '0 1px 4px rgba(0,0,0,0.06)' : 'none',
                '&:hover': {
                  bgcolor: statusFilter === key ? '#ffffff' : 'rgba(0,0,0,0.03)',
                },
              }}
            >
              {label}
            </Button>
          ))}
        </Box>
      </Paper>

      {/* ── Table Container ──────────────────────────────────────────────── */}
      <TableContainer
        component={Paper}
        elevation={0}
        sx={{
          borderRadius: '16px',
          border: '1px solid var(--border-subtle, #e4ebe9)',
          bgcolor: '#ffffff',
          overflow: 'hidden',
          boxShadow: '0 2px 10px rgba(0,0,0,0.02)',
        }}
      >
        <Table sx={{ minWidth: 700 }}>
          <TableHead sx={{ bgcolor: 'var(--surface-container-low, #e5f8f3)' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 800, color: 'text.primary', py: 2 }}>
                موظف الاستقبال
              </TableCell>
              <TableCell sx={{ fontWeight: 800, color: 'text.primary', py: 2 }}>
                البريد الإلكتروني
              </TableCell>
              <TableCell sx={{ fontWeight: 800, color: 'text.primary', py: 2 }}>
                رقم الهاتف
              </TableCell>
              <TableCell align="center" sx={{ fontWeight: 800, color: 'text.primary', py: 2 }}>
                الحالة
              </TableCell>
              <TableCell align="left" sx={{ fontWeight: 800, color: 'text.primary', py: 2 }}>
                الإجراءات
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {/* Loading Skeletons */}
            {isLoading &&
              Array.from({ length: 5 }).map((_, i) => (
                <TableRow key={i}>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <Skeleton variant="rounded" width={40} height={40} sx={{ borderRadius: '10px' }} />
                      <Box>
                        <Skeleton variant="text" width={140} height={24} />
                        <Skeleton variant="text" width={90} height={18} />
                      </Box>
                    </Box>
                  </TableCell>
                  <TableCell><Skeleton variant="text" width={160} /></TableCell>
                  <TableCell><Skeleton variant="text" width={110} /></TableCell>
                  <TableCell align="center"><Skeleton variant="rounded" width={70} height={24} sx={{ mx: 'auto', borderRadius: '99px' }} /></TableCell>
                  <TableCell align="left"><Skeleton variant="rounded" width={60} height={30} sx={{ ml: 'auto', borderRadius: '8px' }} /></TableCell>
                </TableRow>
              ))}

            {/* Receptionist Rows */}
            {!isLoading &&
              paginated.map((rec) => {
                const initials = getInitials(rec.fullName);
                return (
                  <TableRow
                    key={rec.id}
                    hover
                    sx={{
                      '&:hover': { bgcolor: 'rgba(229, 248, 243, 0.35)' },
                      transition: 'background-color 150ms ease',
                    }}
                  >
                    {/* Name & Avatar */}
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Avatar
                          sx={{
                            width: 42,
                            height: 42,
                            borderRadius: '10px',
                            bgcolor: rec.isActive ? 'rgba(0, 105, 82, 0.1)' : '#f3f4f6',
                            color: rec.isActive ? 'primary.main' : 'text.secondary',
                            fontWeight: 800,
                            fontSize: '0.9rem',
                          }}
                        >
                          {initials}
                        </Avatar>
                        <Box sx={{ minWidth: 0 }}>
                          <Typography
                            sx={{
                              fontWeight: 800,
                              fontSize: '0.925rem',
                              color: 'text.primary',
                              lineHeight: 1.3,
                            }}
                          >
                            {rec.fullName}
                          </Typography>
                          <Typography
                            variant="caption"
                            sx={{ color: 'text.secondary', display: 'block', mt: 0.15 }}
                          >
                            موظف استقبال
                          </Typography>
                        </Box>
                      </Box>
                    </TableCell>

                    {/* Email */}
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                        <EmailIcon sx={{ fontSize: 15, color: 'text.disabled' }} />
                        <Typography
                          variant="body2"
                          sx={{
                            fontFamily: 'monospace',
                            fontSize: '0.8rem',
                            color: 'text.secondary',
                            direction: 'ltr',
                          }}
                        >
                          {rec.email}
                        </Typography>
                      </Box>
                    </TableCell>

                    {/* Phone */}
                    <TableCell>
                      {rec.phoneNumber ? (
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                          <PhoneIcon sx={{ fontSize: 15, color: 'text.disabled' }} />
                          <Typography
                            variant="body2"
                            sx={{
                              fontFamily: 'monospace',
                              fontSize: '0.8rem',
                              color: 'text.secondary',
                              direction: 'ltr',
                            }}
                          >
                            {rec.phoneNumber}
                          </Typography>
                        </Box>
                      ) : (
                        <Typography variant="caption" sx={{ color: 'text.disabled' }}>—</Typography>
                      )}
                    </TableCell>

                    {/* Status */}
                    <TableCell align="center">
                      <Chip
                        label={rec.isActive ? 'نشط' : 'معطّل'}
                        size="small"
                        sx={{
                          fontWeight: 700,
                          fontSize: '0.75rem',
                          bgcolor: rec.isActive ? '#ddf5ee' : '#fef3e2',
                          color: rec.isActive ? '#006952' : '#d97706',
                          borderRadius: '99px',
                          px: 0.5,
                        }}
                      />
                    </TableCell>

                    {/* Actions */}
                    <TableCell align="left">
                      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 1 }}>
                        <Button
                          size="small"
                          variant="text"
                          color="primary"
                          startIcon={<EditIcon sx={{ fontSize: 16 }} />}
                          onClick={() => onEdit?.(rec)}
                          sx={{
                            fontWeight: 700,
                            fontSize: '0.8rem',
                            gap: 0.5,
                            '& .MuiButton-startIcon': { margin: 0 },
                          }}
                        >
                          تعديل
                        </Button>

                        <IconButton
                          size="small"
                          onClick={(e) => handleOpenMenu(e, rec)}
                          sx={{ color: 'text.secondary' }}
                          aria-label="خيارات إضافية"
                        >
                          <MoreVertIcon sx={{ fontSize: 18 }} />
                        </IconButton>
                      </Box>
                    </TableCell>
                  </TableRow>
                );
              })}

            {/* Empty State */}
            {!isLoading && filtered.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} sx={{ py: 8 }}>
                  <Box sx={{ textAlign: 'center', color: 'text.secondary', maxWidth: 420, mx: 'auto' }}>
                    <Box
                      sx={{
                        width: 64,
                        height: 64,
                        borderRadius: '50%',
                        bgcolor: 'var(--surface-container-low, #e5f8f3)',
                        color: 'primary.main',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        mx: 'auto',
                        mb: 2,
                      }}
                    >
                      <GroupsIcon sx={{ fontSize: 34 }} />
                    </Box>
                    <Typography variant="h6" sx={{ fontWeight: 800, color: 'text.primary', mb: 0.5 }}>
                      لا يوجد موظفو استقبال مسجّلون
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2.5, lineHeight: 1.6 }}>
                      لم يتم العثور على موظفين يطابقون معايير البحث. يمكنك تعديل البحث أو إضافة موظف جديد.
                    </Typography>
                    <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1.5 }}>
                      {(searchTerm || statusFilter !== 'ALL') && (
                        <Button
                          variant="outlined"
                          size="small"
                          color="secondary"
                          onClick={handleResetFilters}
                          sx={{ fontWeight: 700 }}
                        >
                          إعادة ضبط الفلاتر
                        </Button>
                      )}
                      <Button
                        variant="contained"
                        size="small"
                        color="primary"
                        startIcon={<AddIcon />}
                        onClick={onAddNew}
                        sx={{ fontWeight: 700, gap: 0.75, '& .MuiButton-startIcon': { margin: 0 } }}
                      >
                        إضافة موظف جديد
                      </Button>
                    </Box>
                  </Box>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>

        {/* ── Pagination Footer ──────────────────────────────────────────────── */}
        {!isLoading && filtered.length > 0 && (
          <Box
            sx={{
              px: 3,
              py: 2,
              borderTop: '1px solid var(--border-subtle, #e4ebe9)',
              bgcolor: 'var(--surface-container-low, #f9fbfb)',
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 2,
            }}
          >
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              عرض{' '}
              <Box component="span" sx={{ fontWeight: 700, color: 'text.primary' }}>
                {filtered.length === 0 ? 0 : startIndex + 1} -{' '}
                {Math.min(startIndex + PAGE_SIZE, filtered.length)}
              </Box>{' '}
              من أصل{' '}
              <Box component="span" sx={{ fontWeight: 700, color: 'text.primary' }}>
                {filtered.length}
              </Box>{' '}
              موظف
            </Typography>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <IconButton
                size="small"
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={validPage <= 1}
                aria-label="الصفحة السابقة"
              >
                <ChevronRightIcon />
              </IconButton>

              {Array.from({ length: totalPages }).map((_, idx) => {
                const pageNum = idx + 1;
                const isSelected = pageNum === validPage;
                return (
                  <Button
                    key={pageNum}
                    size="small"
                    onClick={() => setCurrentPage(pageNum)}
                    variant={isSelected ? 'contained' : 'outlined'}
                    color={isSelected ? 'primary' : 'inherit'}
                    sx={{
                      minWidth: 32,
                      height: 32,
                      p: 0,
                      fontWeight: 700,
                      borderRadius: '8px',
                      ...(isSelected
                        ? {}
                        : { borderColor: 'var(--border-subtle, #e4ebe9)', color: 'text.primary' }),
                    }}
                  >
                    {pageNum}
                  </Button>
                );
              })}

              <IconButton
                size="small"
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={validPage >= totalPages}
                aria-label="الصفحة التالية"
              >
                <ChevronLeftIcon />
              </IconButton>
            </Box>
          </Box>
        )}
      </TableContainer>

      {/* ── More Actions Context Menu ─────────────────────────────────────── */}
      <Menu
        anchorEl={menuAnchor}
        open={Boolean(menuAnchor)}
        onClose={handleCloseMenu}
        PaperProps={{
          sx: {
            borderRadius: '12px',
            boxShadow: '0 4px 16px rgba(0,0,0,0.08)',
            minWidth: 160,
            direction: 'rtl',
          },
        }}
      >
        <MenuItem
          onClick={() => {
            const rec = selectedForMenu;
            handleCloseMenu();
            onEdit?.(rec);
          }}
          sx={{ gap: 1 }}
        >
          <ListItemIcon sx={{ minWidth: 'auto !important' }}>
            <EditIcon sx={{ fontSize: 18 }} />
          </ListItemIcon>
          <ListItemText primaryTypographyProps={{ fontSize: '0.85rem', fontWeight: 600 }}>
            تعديل البيانات
          </ListItemText>
        </MenuItem>

        {selectedForMenu?.isActive ? (
          <MenuItem
            onClick={() => {
              const rec = selectedForMenu;
              handleCloseMenu();
              onDeactivate?.(rec);
            }}
            sx={{ gap: 1, color: '#ba1a1a' }}
          >
            <ListItemIcon sx={{ minWidth: 'auto !important', color: 'inherit' }}>
              <BlockIcon sx={{ fontSize: 18 }} />
            </ListItemIcon>
            <ListItemText primaryTypographyProps={{ fontSize: '0.85rem', fontWeight: 600 }}>
              تعطيل الحساب
            </ListItemText>
          </MenuItem>
        ) : (
          <MenuItem
            onClick={() => {
              const rec = selectedForMenu;
              handleCloseMenu();
              onRestore?.(rec);
            }}
            sx={{ gap: 1, color: '#006952' }}
          >
            <ListItemIcon sx={{ minWidth: 'auto !important', color: 'inherit' }}>
              <CheckCircleOutlineIcon sx={{ fontSize: 18 }} />
            </ListItemIcon>
            <ListItemText primaryTypographyProps={{ fontSize: '0.85rem', fontWeight: 600 }}>
              إعادة تفعيل الحساب
            </ListItemText>
          </MenuItem>
        )}
      </Menu>
    </Box>
  );
}

export default ReceptionistsTable;
