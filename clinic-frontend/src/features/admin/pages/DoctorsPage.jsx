/**
 * Admin Doctors Management Page
 */

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Chip from '@mui/material/Chip';
import Button from '@mui/material/Button';
import { NavLink } from 'react-router';
import MedicalServicesIcon from '@mui/icons-material/MedicalServices';
import AddIcon from '@mui/icons-material/Add';

const doctorsList = [
  { id: 1, name: 'د. سارة الكندري', specialty: 'أمراض القلب والشرايين', email: 'dr.sarah@hayatclinic.org', room: 'الجناح A1', status: 'نشط' },
  { id: 2, name: 'د. طارق السعيد', specialty: 'إدارة طبية وجراحة عامة', email: 'admin.tariq@hayatclinic.org', room: 'الإدارة الطبية', status: 'نشط' },
  { id: 3, name: 'د. أحمد الشمري', specialty: 'طب الباطنية والجهاز الهضمي', email: 'dr.ahmed@hayatclinic.org', room: 'الجناح B2', status: 'في إجازة' },
  { id: 4, name: 'د. مريم السالم', specialty: 'طب الأطفال وحديثي الولادة', email: 'dr.maryam@hayatclinic.org', room: 'الجناح C1', status: 'نشط' },
];

export default function DoctorsPage() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 800, color: 'text.primary' }}>
            سجل الكادر الطبي والأطباء
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
            إدارة بيانات الأطباء المصرحين، التخصصات، وأرقام العيادات
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', gap: 1.5 }}>
          <Button
            component={NavLink}
            to="/admin/speciality"
            variant="outlined"
            color="primary"
            startIcon={<MedicalServicesIcon />}
            sx={{ fontWeight: 700 }}
          >
            التخصصات الطبية
          </Button>
          <Button
            variant="contained"
            color="primary"
            startIcon={<AddIcon />}
            sx={{ fontWeight: 700 }}
          >
            إضافة طبيب جديد
          </Button>
        </Box>
      </Box>

      <TableContainer
        component={Paper}
        elevation={0}
        sx={{
          borderRadius: '16px',
          border: '1px solid var(--border-subtle, #e4ebe9)',
        }}
      >
        <Table sx={{ minWidth: 650 }}>
          <TableHead sx={{ bgcolor: 'var(--surface-container-low, #e5f8f3)' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 700, color: 'text.primary' }}>الطبيب</TableCell>
              <TableCell sx={{ fontWeight: 700, color: 'text.primary' }}>التخصص</TableCell>
              <TableCell sx={{ fontWeight: 700, color: 'text.primary' }}>البريد الإلكتروني</TableCell>
              <TableCell sx={{ fontWeight: 700, color: 'text.primary' }}>العيادة</TableCell>
              <TableCell sx={{ fontWeight: 700, color: 'text.primary' }}>الحالة</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {doctorsList.map((doc) => (
              <TableRow key={doc.id} hover>
                <TableCell sx={{ fontWeight: 700, color: 'text.primary' }}>
                  {doc.name}
                </TableCell>
                <TableCell>{doc.specialty}</TableCell>
                <TableCell sx={{ direction: 'ltr', textAlign: 'right' }}>{doc.email}</TableCell>
                <TableCell>{doc.room}</TableCell>
                <TableCell>
                  <Chip
                    label={doc.status}
                    size="small"
                    sx={{
                      bgcolor: doc.status === 'نشط' ? '#ddf5ee' : '#fef3e2',
                      color: doc.status === 'نشط' ? '#006952' : '#f5a524',
                      fontWeight: 700,
                    }}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}
