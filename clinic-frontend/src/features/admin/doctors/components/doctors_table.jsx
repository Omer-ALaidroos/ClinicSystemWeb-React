/**
 * DoctorsTable Component
 * Custom data table for doctors with search, status filtering, specialty filtering,
 * skeleton loading states, empty state, pagination, and action menus.
 * Designed from the StitchMCP modern clinical portal layout.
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
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import Avatar from '@mui/material/Avatar';
import SearchIcon from '@mui/icons-material/Search';
import EditIcon from '@mui/icons-material/Edit';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import VerifiedIcon from '@mui/icons-material/Verified';
import BlockIcon from '@mui/icons-material/Block';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlined';
import GroupsIcon from '@mui/icons-material/Groups';
import FilterListIcon from '@mui/icons-material/FilterList';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import AddIcon from '@mui/icons-material/Add';
import MedicalServicesIcon from '@mui/icons-material/MedicalServices';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';

function getDoctorInitials(name) {
  if (!name) return 'ط';
  const clean = name.replace(/^د[\.\s]+/, '').trim();
  const parts = clean.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0]}.${parts[parts.length - 1][0]}`;
  }
  return parts[0]?.[0] || 'ط';
}

const PAGE_SIZE = 7;

export function DoctorsTable({
  doctors = [],
  specialties = [],
  isLoading = false,
  onEdit,
  onDeactivate,
  onRestore,
  onAddNew,
  onViewSchedule,
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL'); // 'ALL', 'ACTIVE', 'INACTIVE'
  const [selectedSpecialty, setSelectedSpecialty] = useState('ALL');
  const [currentPage, setCurrentPage] = useState(1);

  // Action Menu State
  const [menuAnchor, setMenuAnchor] = useState(null);
  const [selectedDoctorForMenu, setSelectedDoctorForMenu] = useState(null);

  const handleOpenMenu = (event, doctor) => {
    setMenuAnchor(event.currentTarget);
    setSelectedDoctorForMenu(doctor);
  };

  const handleCloseMenu = () => {
    setMenuAnchor(null);
    setSelectedDoctorForMenu(null);
  };

  // Status counts (from full list)
  const totalCount = doctors.length;
  const activeCount = doctors.filter((d) => d.isActive).length;
  const inactiveCount = doctors.filter((d) => !d.isActive).length;

  // Filtered doctors
  const filteredDoctors = useMemo(() => {
    return doctors.filter((doc) => {
      // Status filter
      if (statusFilter === 'ACTIVE' && !doc.isActive) return false;
      if (statusFilter === 'INACTIVE' && doc.isActive) return false;

      // Specialty filter
      if (selectedSpecialty !== 'ALL' && doc.specialtyId !== selectedSpecialty) {
        return false;
      }

      // Search term filter
      if (searchTerm.trim()) {
        const query = searchTerm.trim().toLowerCase();
        const nameMatch = (doc.fullName || '').toLowerCase().includes(query);
        const emailMatch = (doc.email || '').toLowerCase().includes(query);
        const licenseMatch = (doc.licenseNumber || '').toLowerCase().includes(query);
        const specMatch = (doc.specialtyName || '').toLowerCase().includes(query);
        if (!nameMatch && !emailMatch && !licenseMatch && !specMatch) {
          return false;
        }
      }

      return true;
    });
  }, [doctors, statusFilter, selectedSpecialty, searchTerm]);

  // Pagination calculation
  const totalPages = Math.max(1, Math.ceil(filteredDoctors.length / PAGE_SIZE));
  const validPage = Math.min(currentPage, totalPages);
  const startIndex = (validPage - 1) * PAGE_SIZE;
  const paginatedDoctors = filteredDoctors.slice(startIndex, startIndex + PAGE_SIZE);

  const handleResetFilters = () => {
    setSearchTerm('');
    setStatusFilter('ALL');
    setSelectedSpecialty('ALL');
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
        {/* Search Input Field */}
        <Box sx={{ flex: 1, maxWidth: { lg: 460 } }}>
          <TextField
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            placeholder="البحث بالاسم، البريد، أو رقم ترخيص الهيئة..."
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

        {/* Filters Group */}
        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: 1.5,
          }}
        >
          {/* Status Segment Tabs */}
          <Box
            sx={{
              display: 'inline-flex',
              p: 0.5,
              borderRadius: '10px',
              bgcolor: 'var(--surface-container-low, #e5f8f3)',
            }}
          >
            <Button
              size="small"
              onClick={() => {
                setStatusFilter('ALL');
                setCurrentPage(1);
              }}
              sx={{
                borderRadius: '8px',
                px: 1.5,
                py: 0.5,
                fontWeight: 700,
                fontSize: '0.8rem',
                bgcolor: statusFilter === 'ALL' ? '#ffffff' : 'transparent',
                color: statusFilter === 'ALL' ? 'primary.main' : 'text.secondary',
                boxShadow: statusFilter === 'ALL' ? '0 1px 4px rgba(0,0,0,0.06)' : 'none',
                '&:hover': {
                  bgcolor: statusFilter === 'ALL' ? '#ffffff' : 'rgba(0,0,0,0.03)',
                },
              }}
            >
              الكل ({totalCount})
            </Button>

            <Button
              size="small"
              onClick={() => {
                setStatusFilter('ACTIVE');
                setCurrentPage(1);
              }}
              sx={{
                borderRadius: '8px',
                px: 1.5,
                py: 0.5,
                fontWeight: 700,
                fontSize: '0.8rem',
                bgcolor: statusFilter === 'ACTIVE' ? '#ffffff' : 'transparent',
                color: statusFilter === 'ACTIVE' ? '#006952' : 'text.secondary',
                boxShadow: statusFilter === 'ACTIVE' ? '0 1px 4px rgba(0,0,0,0.06)' : 'none',
                '&:hover': {
                  bgcolor: statusFilter === 'ACTIVE' ? '#ffffff' : 'rgba(0,0,0,0.03)',
                },
              }}
            >
              نشط ({activeCount})
            </Button>

            <Button
              size="small"
              onClick={() => {
                setStatusFilter('INACTIVE');
                setCurrentPage(1);
              }}
              sx={{
                borderRadius: '8px',
                px: 1.5,
                py: 0.5,
                fontWeight: 700,
                fontSize: '0.8rem',
                bgcolor: statusFilter === 'INACTIVE' ? '#ffffff' : 'transparent',
                color: statusFilter === 'INACTIVE' ? '#d97706' : 'text.secondary',
                boxShadow: statusFilter === 'INACTIVE' ? '0 1px 4px rgba(0,0,0,0.06)' : 'none',
                '&:hover': {
                  bgcolor: statusFilter === 'INACTIVE' ? '#ffffff' : 'rgba(0,0,0,0.03)',
                },
              }}
            >
              معطّل ({inactiveCount})
            </Button>
          </Box>

          {/* Specialty Dropdown */}
          <FormControl size="small" sx={{ minWidth: 170 }}>
            <Select
              value={selectedSpecialty}
              onChange={(e) => {
                setSelectedSpecialty(e.target.value);
                setCurrentPage(1);
              }}
              displayEmpty
              renderValue={(val) => {
                if (val === 'ALL') {
                  return (
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                      <FilterListIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
                      <span>كافة التخصصات</span>
                    </Box>
                  );
                }
                const found = specialties.find((s) => s.id === val);
                return found?.name || 'تخصص محدد';
              }}
              sx={{
                borderRadius: '10px',
                bgcolor: 'var(--surface-container-low, #f7faf9)',
                fontSize: '0.825rem',
                fontWeight: 600,
              }}
            >
              <MenuItem value="ALL" sx={{ fontWeight: 600, fontSize: '0.85rem' }}>
                كافة التخصصات
              </MenuItem>
              {specialties.map((spec) => (
                <MenuItem key={spec.id} value={spec.id} sx={{ fontSize: '0.85rem' }}>
                  {spec.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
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
        <Table sx={{ minWidth: 850 }}>
          <TableHead sx={{ bgcolor: 'var(--surface-container-low, #e5f8f3)' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 800, color: 'text.primary', py: 2 }}>
                الطبيب
              </TableCell>
              <TableCell sx={{ fontWeight: 800, color: 'text.primary', py: 2 }}>
                التخصص السريري
              </TableCell>
              <TableCell sx={{ fontWeight: 800, color: 'text.primary', py: 2 }}>
                البريد المهني
              </TableCell>
              <TableCell sx={{ fontWeight: 800, color: 'text.primary', py: 2 }}>
                رقم الترخيص الصحي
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
              Array.from({ length: 6 }).map((_, i) => (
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
                  <TableCell><Skeleton variant="rounded" width={120} height={28} sx={{ borderRadius: '8px' }} /></TableCell>
                  <TableCell><Skeleton variant="text" width={150} /></TableCell>
                  <TableCell><Skeleton variant="rounded" width={100} height={24} sx={{ borderRadius: '6px' }} /></TableCell>
                  <TableCell align="center"><Skeleton variant="rounded" width={70} height={24} sx={{ mx: 'auto', borderRadius: '99px' }} /></TableCell>
                  <TableCell align="left"><Skeleton variant="rounded" width={60} height={30} sx={{ ml: 'auto', borderRadius: '8px' }} /></TableCell>
                </TableRow>
              ))}

            {/* Doctor Rows */}
            {!isLoading &&
              paginatedDoctors.map((doc) => {
                const initials = getDoctorInitials(doc.fullName);
                return (
                  <TableRow
                    key={doc.id}
                    hover
                    sx={{
                      '&:hover': { bgcolor: 'rgba(229, 248, 243, 0.35)' },
                      transition: 'background-color 150ms ease',
                    }}
                  >
                    {/* Doctor Info */}
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Avatar
                          sx={{
                            width: 42,
                            height: 42,
                            borderRadius: '10px',
                            bgcolor: doc.isActive ? 'rgba(0, 105, 82, 0.1)' : '#f3f4f6',
                            color: doc.isActive ? 'primary.main' : 'text.secondary',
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
                            {doc.fullName}
                          </Typography>
                          {doc.phoneNumber && (
                            <Typography
                              variant="caption"
                              sx={{
                                color: 'text.secondary',
                                direction: 'ltr',
                                display: 'inline-block',
                                mt: 0.25,
                              }}
                            >
                              {doc.phoneNumber}
                            </Typography>
                          )}
                        </Box>
                      </Box>
                    </TableCell>

                    {/* Specialty */}
                    <TableCell>
                      <Chip
                        icon={<MedicalServicesIcon sx={{ fontSize: '15px !important', color: '#006952 !important' }} />}
                        label={doc.specialtyName || 'عام'}
                        size="small"
                        sx={{
                          fontWeight: 600,
                          fontSize: '0.785rem',
                          bgcolor: 'var(--surface-container-low, #e5f8f3)',
                          color: 'text.primary',
                          borderRadius: '8px',
                          border: '1px solid rgba(0, 105, 82, 0.15)',
                        }}
                      />
                    </TableCell>

                    {/* Email */}
                    <TableCell>
                      <Typography
                        variant="body2"
                        sx={{
                          fontFamily: 'monospace',
                          fontSize: '0.8rem',
                          color: 'text.secondary',
                          direction: 'ltr',
                          textAlign: 'right',
                        }}
                      >
                        {doc.email}
                      </Typography>
                    </TableCell>

                    {/* Medical License */}
                    <TableCell>
                      <Box
                        sx={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 0.5,
                          px: 1,
                          py: 0.4,
                          borderRadius: '6px',
                          bgcolor: 'var(--surface-container-low, #f4fbf8)',
                          border: '1px solid var(--border-subtle, #e4ebe9)',
                        }}
                      >
                        <VerifiedIcon sx={{ fontSize: 15, color: '#006952' }} />
                        <Typography
                          variant="caption"
                          sx={{
                            fontWeight: 700,
                            fontFamily: 'monospace',
                            color: 'text.primary',
                            letterSpacing: '0.02em',
                          }}
                        >
                          {doc.licenseNumber || '—'}
                        </Typography>
                      </Box>
                    </TableCell>

                    {/* Active Status */}
                    <TableCell align="center">
                      <Chip
                        label={doc.isActive ? 'نشط' : 'معطّل'}
                        size="small"
                        sx={{
                          fontWeight: 700,
                          fontSize: '0.75rem',
                          bgcolor: doc.isActive ? '#ddf5ee' : '#fef3e2',
                          color: doc.isActive ? '#006952' : '#d97706',
                          borderRadius: '99px',
                          px: 0.5,
                        }}
                      />
                    </TableCell>

                    {/* Action Buttons */}
                    <TableCell align="left">
                      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 1 }}>
                        <Button
                          size="small"
                          variant="outlined"
                          color="primary"
                          startIcon={<CalendarMonthIcon sx={{ fontSize: 16 }} />}
                          onClick={() => onViewSchedule?.(doc)}
                          sx={{
                            fontWeight: 700,
                            fontSize: '0.785rem',
                            borderRadius: '8px',
                            py: 0.35,
                            px: 1.25,
                            gap: 0.5,
                            '& .MuiButton-startIcon': { margin: 0 },
                          }}
                        >
                          الجدول
                        </Button>

                        <Button
                          size="small"
                          variant="text"
                          color="primary"
                          startIcon={<EditIcon sx={{ fontSize: 16 }} />}
                          onClick={() => onEdit?.(doc)}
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
                          onClick={(e) => handleOpenMenu(e, doc)}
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
            {!isLoading && filteredDoctors.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} sx={{ py: 8 }}>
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
                      لا يوجد أطباء مسجّلين
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2.5, lineHeight: 1.6 }}>
                      لم يتم العثور على أطباء يطابقون معايير البحث المحددة. يمكنك تعديل البحث أو إضافة كادر طبي جديد.
                    </Typography>
                    <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1.5 }}>
                      {(searchTerm || statusFilter !== 'ALL' || selectedSpecialty !== 'ALL') && (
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
                        إضافة طبيب جديد
                      </Button>
                    </Box>
                  </Box>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>

        {/* ── Table Pagination Footer ──────────────────────────────────────── */}
        {!isLoading && filteredDoctors.length > 0 && (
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
                {filteredDoctors.length === 0 ? 0 : startIndex + 1} -{' '}
                {Math.min(startIndex + PAGE_SIZE, filteredDoctors.length)}
              </Box>{' '}
              من أصل{' '}
              <Box component="span" sx={{ fontWeight: 700, color: 'text.primary' }}>
                {filteredDoctors.length}
              </Box>{' '}
              طبيب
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
            const doc = selectedDoctorForMenu;
            handleCloseMenu();
            onViewSchedule?.(doc);
          }}
          sx={{ gap: 1 }}
        >
          <ListItemIcon sx={{ minWidth: 'auto !important', color: 'primary.main' }}>
            <CalendarMonthIcon sx={{ fontSize: 18 }} />
          </ListItemIcon>
          <ListItemText primaryTypographyProps={{ fontSize: '0.85rem', fontWeight: 600 }}>
            جدول المواعيد
          </ListItemText>
        </MenuItem>

        <MenuItem
          onClick={() => {
            const doc = selectedDoctorForMenu;
            handleCloseMenu();
            onEdit?.(doc);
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

        {selectedDoctorForMenu?.isActive ? (
          <MenuItem
            onClick={() => {
              const doc = selectedDoctorForMenu;
              handleCloseMenu();
              onDeactivate?.(doc);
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
              const doc = selectedDoctorForMenu;
              handleCloseMenu();
              onRestore?.(doc);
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

export default DoctorsTable;
