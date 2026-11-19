/**
 * SpecialityPage Component
 * Admin Medical Specialties Management
 * Displays available specialties using hardcoded data matching the clinic system schema,
 * with an Add Specialty Dialog / Modal.
 */

import { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Grid from '@mui/material/Grid';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import TextField from '@mui/material/TextField';
import IconButton from '@mui/material/IconButton';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import MedicalServicesIcon from '@mui/icons-material/MedicalServices';
import CloseIcon from '@mui/icons-material/Close';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import MonitorHeartIcon from '@mui/icons-material/MonitorHeart';
import HealingIcon from '@mui/icons-material/Healing';
import ChildCareIcon from '@mui/icons-material/ChildCare';
import AccessibleIcon from '@mui/icons-material/Accessible';
import VisibilityIcon from '@mui/icons-material/Visibility';
import FaceIcon from '@mui/icons-material/Face';

const SPECIALTY_ICONS = {
  cardiology: MonitorHeartIcon,
  gastrology: HealingIcon,
  child_care: ChildCareIcon,
  orthopedics: AccessibleIcon,
  visibility: VisibilityIcon,
  dermatology: FaceIcon,
  medical_services: MedicalServicesIcon,
};

// Hardcoded specialties based on HTML/ASP.NET backend schema
const INITIAL_SPECIALTIES = [
  {
    id: 'sp-1',
    name: 'طب وجراحة القلب والأوعية الدموية',
    description: 'تشخيص وعلاج أمراض الشرايين التاجية، اعتلال عضلة القلب، ارتفاع ضغط الدم، وتخطيط صدى القلب (ECHO).',
    doctorsCount: 3,
    icon: 'cardiology',
    isActive: true,
  },
  {
    id: 'sp-2',
    name: 'طب الباطنية والجهاز الهضمي',
    description: 'متابعة الأمراض المزمنة مثل السكري، اضطرابات الجهاز الهضمي، الكبد، والرعاية الوقائية السريرية الشاملة.',
    doctorsCount: 4,
    icon: 'gastrology',
    isActive: true,
  },
  {
    id: 'sp-3',
    name: 'طب الأطفال وحديثي الولادة',
    description: 'متابعة مراحل النمو والتطور الحركي للرضع، التطعيمات الإلزامية، علاج الالتهابات والحساسية لدى الأطفال.',
    doctorsCount: 2,
    icon: 'child_care',
    isActive: true,
  },
  {
    id: 'sp-4',
    name: 'جراحة العظام والمفاصل',
    description: 'علاج إصابات الملاعب، خشونة المفاصل والعمود الفقري، الكسور وإعادة التأهيل الحركي.',
    doctorsCount: 2,
    icon: 'orthopedics',
    isActive: true,
  },
  {
    id: 'sp-5',
    name: 'طب وجراحة العيون',
    description: 'فحص قاع العين، قياس ضغط العين، تصحيح عيوب الإبصار ومتابعة مضاعفات السكري على الشبكية.',
    doctorsCount: 1,
    icon: 'visibility',
    isActive: true,
  },
  {
    id: 'sp-6',
    name: 'الأمراض الجلدية والليزر',
    description: 'علاج الأمراض الجلدية المزمنة، الإكزيما والصدفية، وإجراءات الليزر العلاجي والتجميلي المعتمد.',
    doctorsCount: 2,
    icon: 'dermatology',
    isActive: false,
  },
];

export default function SpecialityPage() {
  const [specialties, setSpecialties] = useState(INITIAL_SPECIALTIES);
  const [openModal, setOpenModal] = useState(false);
  const [formData, setFormData] = useState({ name: '', description: '' });

  const handleOpenModal = () => {
    setFormData({ name: '', description: '' });
    setOpenModal(true);
  };

  const handleCloseModal = () => {
    setOpenModal(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) return;

    const newSpecialty = {
      id: `sp-${Date.now()}`,
      name: formData.name.trim(),
      description: formData.description.trim() || 'لا يوجد وصف تفصيلي مسجل.',
      doctorsCount: 0,
      icon: 'medical_services',
      isActive: true,
    };

    setSpecialties((prev) => [newSpecialty, ...prev]);
    handleCloseModal();
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3.5 }}>
      {/* Page Header */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          justifyContent: 'space-between',
          alignItems: { xs: 'flex-start', sm: 'center' },
          gap: 2,
        }}
      >
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 800, color: 'text.primary' }}>
            التخصصات والأقسام الطبية
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
            إدارة التخصصات السريرية المعتمدة في المستوصف وتوزيع الأطباء عليها
          </Typography>
        </Box>

        <Button
          variant="contained"
          color="primary"
          onClick={handleOpenModal}
          startIcon={<AddCircleIcon />}
          sx={{ fontWeight: 700, px: 2.5, py: 1 }}
        >
          إضافة تخصص طبي جديد
        </Button>
      </Box>

      {/* Quick Summary Strip */}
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
          <Typography variant="h6" sx={{ fontWeight: 800, color: 'primary.main' }}>
            {specialties.length} تخصصات
          </Typography>
        </Box>

        <Box sx={{ borderRight: '1px solid var(--border-subtle, #e4ebe9)', pr: { xs: 2, md: 4 } }}>
          <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
            التخصصات النشطة
          </Typography>
          <Typography variant="h6" sx={{ fontWeight: 800, color: '#16a36a' }}>
            {specialties.filter((s) => s.isActive).length} نشط
          </Typography>
        </Box>

        <Box sx={{ borderRight: '1px solid var(--border-subtle, #e4ebe9)', pr: { xs: 2, md: 4 } }}>
          <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
            إجمالي الأطباء الموزعين
          </Typography>
          <Typography variant="h6" sx={{ fontWeight: 800, color: 'text.primary' }}>
            {specialties.reduce((acc, curr) => acc + curr.doctorsCount, 0)} طبيب
          </Typography>
        </Box>
      </Paper>

      {/* Specialties Cards Grid */}
      <Grid container spacing={2.5}>
        {specialties.map((specialty) => {
          const SpecIcon = SPECIALTY_ICONS[specialty.icon] || MedicalServicesIcon;
          return (
            <Grid key={specialty.id} size={{ xs: 12, md: 6, lg: 4 }}>
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  borderRadius: '16px',
                  bgcolor: '#ffffff',
                  border: '1px solid var(--border-subtle, #e4ebe9)',
                  boxShadow: '0 2px 12px rgba(0, 0, 0, 0.03)',
                  transition: 'transform 150ms ease, box-shadow 150ms ease',
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: '0 6px 18px rgba(0, 105, 82, 0.08)',
                  },
                }}
              >
                <Box>
                  {/* Header inside card */}
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                    <Box
                      sx={{
                        width: 48,
                        height: 48,
                        borderRadius: '12px',
                        bgcolor: 'var(--surface-container-low, #e5f8f3)',
                        color: 'primary.main',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <SpecIcon sx={{ fontSize: 26 }} />
                    </Box>

                    <Chip
                      label={specialty.isActive ? 'نشط بالعيادات' : 'معلّق مؤقتاً'}
                      size="small"
                      sx={{
                        fontWeight: 700,
                        fontSize: '0.75rem',
                        bgcolor: specialty.isActive ? '#ddf5ee' : '#fef3e2',
                        color: specialty.isActive ? '#006952' : '#f5a524',
                      }}
                    />
                  </Box>

                  {/* Title and Description */}
                  <Typography sx={{ fontWeight: 800, fontSize: '1.05rem', color: 'text.primary', mb: 1 }}>
                    {specialty.name}
                  </Typography>

                  <Typography
                    sx={{
                      fontSize: '0.825rem',
                      color: 'text.secondary',
                      lineHeight: 1.6,
                      mb: 2.5,
                    }}
                  >
                    {specialty.description}
                  </Typography>
                </Box>

                {/* Footer info inside card */}
                <Box
                  sx={{
                    pt: 2,
                    borderTop: '1px solid var(--border-subtle, #e4ebe9)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                    <MedicalServicesIcon sx={{ fontSize: 18, color: '#3e665c' }} />
                    <Typography sx={{ fontSize: '0.8rem', fontWeight: 700, color: 'text.primary' }}>
                      {specialty.doctorsCount} {specialty.doctorsCount === 1 ? 'طبيب مسجل' : 'أطباء مسجلين'}
                    </Typography>
                  </Box>

                  <Button
                    size="small"
                    variant="text"
                    color="primary"
                    sx={{ fontWeight: 700, fontSize: '0.785rem' }}
                  >
                    تعديل
                  </Button>
                </Box>
              </Paper>
            </Grid>
          );
        })}
      </Grid>

      {/* Add Specialty Dialog (Modal) */}
      <Dialog
        open={openModal}
        onClose={handleCloseModal}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: '16px',
            p: 1,
            direction: 'rtl',
          },
        }}
      >
        <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', pb: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Box
              sx={{
                width: 40,
                height: 40,
                borderRadius: '10px',
                bgcolor: 'var(--surface-container-low, #e5f8f3)',
                color: 'primary.main',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <MedicalServicesIcon />
            </Box>
            <Box>
              <Typography sx={{ fontWeight: 800, fontSize: '1.05rem', color: 'text.primary' }}>
                إضافة تخصص طبي جديد
              </Typography>
              <Typography sx={{ fontSize: '0.75rem', color: 'text.secondary' }}>
                أدخل بيانات التخصص الطبي واعتماده في العيادات
              </Typography>
            </Box>
          </Box>

          <IconButton onClick={handleCloseModal} size="small" aria-label="إغلاق">
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <Box component="form" onSubmit={handleSubmit}>
          <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2.5, pt: 1.5 }}>
            <Box>
              <Typography component="label" sx={{ display: 'block', fontWeight: 700, fontSize: '0.85rem', mb: 0.75 }}>
                اسم التخصص الطبي <span style={{ color: '#ba1a1a' }}>*</span>
              </Typography>
              <TextField
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                placeholder="مثال: طب وجراحة الأنف والأذن والحنجرة"
                fullWidth
              />
            </Box>

            <Box>
              <Typography component="label" sx={{ display: 'block', fontWeight: 700, fontSize: '0.85rem', mb: 0.75 }}>
                وصف التخصص ونطاق الرعاية السريرية
              </Typography>
              <TextField
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                multiline
                rows={3}
                placeholder="اكتب ملخصاً موجزاً عن الخدمات السريرية ونوعية الحالات المشمولة..."
                fullWidth
              />
            </Box>
          </DialogContent>

          <DialogActions sx={{ px: 3, pb: 2, pt: 1, gap: 1 }}>
            <Button onClick={handleCloseModal} variant="outlined" color="secondary" sx={{ fontWeight: 600 }}>
              إلغاء
            </Button>
            <Button
              type="submit"
              variant="contained"
              color="primary"
              startIcon={<CheckCircleIcon sx={{ fontSize: 18 }} />}
              sx={{ fontWeight: 700 }}
            >
              حفظ واعتماد التخصص
            </Button>
          </DialogActions>
        </Box>
      </Dialog>
    </Box>
  );
}
