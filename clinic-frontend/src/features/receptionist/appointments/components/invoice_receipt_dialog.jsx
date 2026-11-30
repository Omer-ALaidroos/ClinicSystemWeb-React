/**
 * InvoiceReceiptDialog Component
 * Displays printable receipt voucher for paid appointment fees.
 */

import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import ReceiptIcon from '@mui/icons-material/Receipt';
import PrintIcon from '@mui/icons-material/Print';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';

export function InvoiceReceiptDialog({ open, appointment, onClose }) {
  if (!appointment) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: '20px',
          p: 1,
        },
      }}
    >
      <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', pb: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Box
            sx={{
              width: 44,
              height: 44,
              borderRadius: '12px',
              bgcolor: 'var(--surface-container-low, #e5f8f3)',
              color: 'primary.main',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ReceiptIcon />
          </Box>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 800 }}>
              إيصال سند قبض مالي
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              العيادات الطبية المتخصصة في مستوصف حياة
            </Typography>
          </Box>
        </Box>

        <IconButton onClick={onClose} size="small">
          <CloseIcon fontSize="small" />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ pt: 2 }}>
        {/* Printable Receipt Paper */}
        <Box
          id="printableReceipt"
          sx={{
            p: 3,
            borderRadius: '16px',
            bgcolor: '#ffffff',
            border: '2px dashed var(--border-subtle, #c4ded7)',
            display: 'flex',
            flexDirection: 'column',
            gap: 2,
            boxShadow: '0 2px 10px rgba(0,0,0,0.03)',
          }}
        >
          {/* Clinic Brand in Receipt */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', pb: 1.5, borderBottom: '1px solid #e2e8f0' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <LocalHospitalIcon sx={{ color: 'primary.main', fontSize: 24 }} />
              <Typography variant="subtitle1" sx={{ fontWeight: 800, color: 'text.primary' }}>
                مستوصف حياة الطبي
              </Typography>
            </Box>
            <Box sx={{ textAlign: 'left' }}>
              <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>
                رقم السند المالي
              </Typography>
              <Typography variant="subtitle2" sx={{ fontWeight: 800, color: 'primary.main' }}>
                {appointment.receiptNo || `REC-${appointment.fileNo}`}
              </Typography>
            </Box>
          </Box>

          {/* Details Table */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.25, fontSize: '0.875rem' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography sx={{ color: 'text.secondary' }}>اسم المريض:</Typography>
              <Typography sx={{ fontWeight: 700 }}>{appointment.patientName}</Typography>
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography sx={{ color: 'text.secondary' }}>رقم الملف الطبي:</Typography>
              <Typography sx={{ fontWeight: 700 }}>#{appointment.fileNo}</Typography>
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography sx={{ color: 'text.secondary' }}>الطبيب المعالج:</Typography>
              <Typography sx={{ fontWeight: 700 }}>{appointment.doctorName}</Typography>
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography sx={{ color: 'text.secondary' }}>القسم والتخصص:</Typography>
              <Typography sx={{ fontWeight: 700 }}>{appointment.specialtyName}</Typography>
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography sx={{ color: 'text.secondary' }}>نوع الخدمة:</Typography>
              <Typography sx={{ fontWeight: 700 }}>{appointment.visitType}</Typography>
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography sx={{ color: 'text.secondary' }}>طريقة السداد:</Typography>
              <Typography sx={{ fontWeight: 700 }}>{appointment.paymentMethod || 'نقداً (Cash)'}</Typography>
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography sx={{ color: 'text.secondary' }}>توقيت السداد:</Typography>
              <Typography sx={{ fontWeight: 700 }}>{appointment.paidAt || appointment.timeStart}</Typography>
            </Box>

            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                pt: 1.5,
                mt: 1,
                borderTop: '2px solid #e2e8f0',
              }}
            >
              <Typography sx={{ fontWeight: 800, fontSize: '1rem', color: 'text.primary' }}>
                المبلغ المسدد:
              </Typography>
              <Typography sx={{ fontWeight: 800, fontSize: '1.35rem', color: '#047857' }}>
                {appointment.amount} ر.س
              </Typography>
            </Box>
          </Box>
        </Box>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2.5, gap: 1.5 }}>
        <Button variant="outlined" onClick={onClose} sx={{ borderRadius: '10px', fontWeight: 700 }}>
          إغلاق
        </Button>
        <Button
          variant="contained"
          color="primary"
          onClick={handlePrint}
          startIcon={<PrintIcon />}
          sx={{ borderRadius: '10px', fontWeight: 800, px: 3,gap: 1, boxShadow: 'none' }}
        >
          طباعة الإيصال
        </Button>
      </DialogActions>
    </Dialog>
  );
}
