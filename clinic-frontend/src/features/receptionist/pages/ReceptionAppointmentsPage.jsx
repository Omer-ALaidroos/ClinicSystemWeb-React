/**
 * Receptionist Appointments & Check-in Desk Page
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
import PersonAddIcon from '@mui/icons-material/PersonAdd';

const receptionList = [
  { id: '101', patient: 'محمد عبدالله الشمري', clinic: 'عيادة القلب (د. سارة)', time: '09:00 ص', status: 'تم الدخول للطبيب' },
  { id: '102', patient: 'فاطمة أحمد السالم', clinic: 'عيادة القلب (د. سارة)', time: '09:30 ص', status: 'في غرفة الانتظار' },
  { id: '103', patient: 'خالد إبراهيم المنصور', clinic: 'عيادة الباطنية (د. أحمد)', time: '10:00 ص', status: 'بانتظار الحضور' },
  { id: '104', patient: 'ريما فهد القحطاني', clinic: 'عيادة الأطفال (د. مريم)', time: '10:30 ص', status: 'بانتظار الحضور' },
];

export default function ReceptionAppointmentsPage() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 800, color: 'text.primary' }}>
            مكتب الاستقبال وقيد المراجعين
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
            تسجيل وصول المرضى، التحقق من المواعيد، وتوجيههم لغرف الانتظار
          </Typography>
        </Box>

        <Button
          variant="contained"
          color="primary"
          startIcon={<PersonAddIcon />}
          sx={{ fontWeight: 700 }}
        >
          حجز موعد فوري
        </Button>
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
              <TableCell sx={{ fontWeight: 700, color: 'text.primary' }}>المريض</TableCell>
              <TableCell sx={{ fontWeight: 700, color: 'text.primary' }}>العيادة والطبيب</TableCell>
              <TableCell sx={{ fontWeight: 700, color: 'text.primary' }}>وقت الموعد</TableCell>
              <TableCell sx={{ fontWeight: 700, color: 'text.primary' }}>حالة الحضور</TableCell>
              <TableCell sx={{ fontWeight: 700, color: 'text.primary', textAlign: 'center' }}>الإجراء</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {receptionList.map((row) => (
              <TableRow key={row.id} hover>
                <TableCell sx={{ fontWeight: 700, color: 'text.primary' }}>
                  {row.patient}
                </TableCell>
                <TableCell>{row.clinic}</TableCell>
                <TableCell>{row.time}</TableCell>
                <TableCell>
                  <Chip
                    label={row.status}
                    size="small"
                    sx={{
                      bgcolor:
                        row.status === 'تم الدخول للطبيب'
                          ? '#ddf5ee'
                          : row.status === 'في غرفة الانتظار'
                          ? '#e0f2fe'
                          : '#fef3e2',
                      color:
                        row.status === 'تم الدخول للطبيب'
                          ? '#006952'
                          : row.status === 'في غرفة الانتظار'
                          ? '#0284c7'
                          : '#f5a524',
                      fontWeight: 700,
                    }}
                  />
                </TableCell>
                <TableCell sx={{ textAlign: 'center' }}>
                  <Button size="small" variant="outlined" color="primary" sx={{ fontWeight: 600 }}>
                    تسجيل وصول
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}
