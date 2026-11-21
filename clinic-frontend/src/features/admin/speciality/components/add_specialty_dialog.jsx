import { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import TextField from '@mui/material/TextField';
import IconButton from '@mui/material/IconButton';
import MedicalServicesIcon from '@mui/icons-material/MedicalServices';
import CloseIcon from '@mui/icons-material/Close';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

export function AddSpecialtyDialog({ open, onClose, onAddSpecialty }) {
  const [formData, setFormData] = useState({ name: '', description: '' });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleClose = () => {
    setFormData({ name: '', description: '' });
    if (onClose) onClose();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) return;

    const newSpecialty = {
      id: `sp-${Date.now()}`,
      name: formData.name.trim(),
      description: formData.description.trim() || 'لا يوجد وصف تفصيلي مسجل.',
      doctorsCount: 0,
      totalDoctors: 0,
      icon: 'medical_services',
      isActive: true,
    };

    if (onAddSpecialty) {
      onAddSpecialty(newSpecialty);
    }
    setFormData({ name: '', description: '' });
    if (onClose) onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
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

        <IconButton onClick={handleClose} size="small" aria-label="إغلاق">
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
          <Button onClick={handleClose} variant="outlined" color="secondary" sx={{ fontWeight: 600 }}>
            إلغاء
          </Button>
          <Button
            type="submit"
            variant="contained"
            color="primary"
            startIcon={<CheckCircleIcon sx={{ fontSize: 18 }} />}
            sx={{ fontWeight: 700 ,gap: 1, '& .MuiButton-startIcon': { margin: 0 } }}
          >
            حفظ واعتماد التخصص
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
}

export default AddSpecialtyDialog;
