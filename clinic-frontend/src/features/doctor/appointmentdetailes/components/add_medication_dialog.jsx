/**
 * AddMedicationDialog
 * Modal form for adding a prescribed medication item to the visit's prescription.
 */

import { useState } from 'react';
import Box from '@mui/material/Box';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import MedicationIcon from '@mui/icons-material/Medication';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const FREQUENCY_OPTIONS = [
  'مرة واحدة يومياً (Once daily)',
  'مرتان يومياً - كل 12 ساعة (Twice daily)',
  '3 مرات يومياً - كل 8 ساعات (Three times daily)',
  '4 مرات يومياً - كل 6 ساعات (Four times daily)',
  'عند اللزوم / الحاجة فقط (PRN - As needed)',
  'مرة واحدة أسبوعياً (Once weekly)',
];

const ROUTE_OPTIONS = [
  'عن طريق الفم (Oral)',
  'استنشاق (Inhalation)',
  'حقن عضلي (IM)',
  'حقن وريدي (IV)',
  'موضعي / جل / كريم (Topical)',
  'قطرات عين / أذن (Drops)',
  'تحت اللسان (Sublingual)',
];

const INITIAL_FORM = {
  medicineName: '',
  dosage: '',
  frequency: '',
  duration: '',
  route: 'عن طريق الفم (Oral)',
  instructions: '',
  notes: '',
};

export function AddMedicationDialog({ open, onClose, onAdd }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [nameError, setNameError] = useState('');

  const handleClose = () => {
    setForm(INITIAL_FORM);
    setNameError('');
    onClose();
  };

  const handleChange = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
    if (field === 'medicineName' && nameError) {
      setNameError('');
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmedName = form.medicineName.trim();
    if (!trimmedName) {
      setNameError('يرجى إدخال اسم الدواء / المادة الفعالة');
      return;
    }

    onAdd({
      medicineName: trimmedName,
      dosage: form.dosage.trim(),
      frequency: form.frequency,
      duration: form.duration.trim(),
      route: form.route || 'عن طريق الفم (Oral)',
      instructions: form.instructions.trim(),
      notes: form.notes.trim(),
    });
    handleClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid var(--border-subtle, #e4ebe9)',
          pb: 1.5,
        }}
      >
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
            <MedicationIcon />
          </Box>
          <Box>
            <Typography sx={{ fontWeight: 800, fontSize: '1.05rem', color: 'text.primary' }}>
              إضافة دواء جديد للوصفة الطبية
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              أدخل تفاصيل العلاج والجرعات المقررة للمريض
            </Typography>
          </Box>
        </Box>
        <IconButton onClick={handleClose} size="small" aria-label="إغلاق">
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <Box component="form" onSubmit={handleSubmit}>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 2.5 }}>
          <TextField
            label="اسم الدواء / المادة الفعالة *"
            placeholder="مثال: Concor 2.5mg أو بيسوبرولول"
            value={form.medicineName}
            onChange={handleChange('medicineName')}
            error={Boolean(nameError)}
            helperText={nameError || 'حقل إلزامي لتوثيق الصنف الدوائي'}
            autoFocus
          />

          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
            <TextField
              label="الجرعة (Dosage)"
              placeholder="مثال: 2.5 ملغ أو 1 قرص"
              value={form.dosage}
              onChange={handleChange('dosage')}
            />
            <TextField
              select
              label="معدل التكرار (Frequency)"
              value={form.frequency}
              onChange={handleChange('frequency')}
            >
              <MenuItem value="">اختر معدل التكرار...</MenuItem>
              {FREQUENCY_OPTIONS.map((opt) => (
                <MenuItem key={opt} value={opt}>
                  {opt}
                </MenuItem>
              ))}
            </TextField>
          </Box>

          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
            <TextField
              label="مدة الاستخدام (Duration)"
              placeholder="مثال: 14 يوماً، شهر..."
              value={form.duration}
              onChange={handleChange('duration')}
            />
            <TextField
              select
              label="طريقة الإعطاء (Route)"
              value={form.route}
              onChange={handleChange('route')}
            >
              {ROUTE_OPTIONS.map((opt) => (
                <MenuItem key={opt} value={opt}>
                  {opt}
                </MenuItem>
              ))}
            </TextField>
          </Box>

          <TextField
            label="تعليمات خاصة بالمريض (Instructions)"
            placeholder="مثال: يُؤخذ صباحاً بعد وجبة الإفطار مباشرة..."
            multiline
            rows={2}
            value={form.instructions}
            onChange={handleChange('instructions')}
          />

          <TextField
            label="ملاحظات إضافية للصيدلي (Notes)"
            placeholder="ملاحظات الصيدلي أو موانع التداخل الدوائي..."
            multiline
            rows={2}
            value={form.notes}
            onChange={handleChange('notes')}
          />
        </DialogContent>

        <DialogActions
          sx={{
            px: 3,
            py: 2,
            borderTop: '1px solid var(--border-subtle, #e4ebe9)',
            bgcolor: '#f8fafc',
            gap: 1,
          }}
        >
          <Button variant="outlined" color="secondary" onClick={handleClose}>
            إلغاء
          </Button>
          <Button type="submit" variant="contained" color="primary" startIcon={<CheckCircleIcon />} sx={{ gap: 1.5 ,fontWeight: 700}}>
            إضافة الدواء للوصفة
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
}
