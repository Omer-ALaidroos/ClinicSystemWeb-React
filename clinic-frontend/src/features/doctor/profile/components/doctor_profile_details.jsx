/**
 * DoctorProfileDetails
 * Read-only cards displaying the doctor's contact, professional, and biography information.
 */

import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import MedicalServicesIcon from '@mui/icons-material/MedicalServices';
import BadgeIcon from '@mui/icons-material/Badge';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import DescriptionIcon from '@mui/icons-material/Description';

function InfoRow({ icon: Icon, label, value }) {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: 1.5,
        p: 1.5,
        borderRadius: '12px',
        bgcolor: '#f8faf9',
        border: '1px solid var(--border-subtle, #e4ebe9)',
      }}
    >
      <Box
        sx={{
          width: 36,
          height: 36,
          borderRadius: '10px',
          bgcolor: 'var(--surface-container-low, #e5f8f3)',
          color: 'primary.main',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        <Icon sx={{ fontSize: 19 }} />
      </Box>
      <Box sx={{ minWidth: 0 }}>
        <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600, display: 'block' }}>
          {label}
        </Typography>
        <Typography
          variant="body2"
          sx={{ color: 'text.primary', fontWeight: 700, mt: 0.25, wordBreak: 'break-word' }}
        >
          {value || 'غير مسجل'}
        </Typography>
      </Box>
    </Box>
  );
}

export function DoctorProfileDetails({ profile }) {
  const email = profile?.email;
  const phoneNumber = profile?.phoneNumber;
  const specialtyName = profile?.specialtyName;
  const licenseNumber = profile?.licenseNumber;
  const isActive = Boolean(profile?.isActive);
  const bio = profile?.bio;

  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' },
        gap: 2.5,
      }}
    >
      {/* Contact Information */}
      <Paper
        elevation={0}
        sx={{
          p: { xs: 2.5, md: 3 },
          borderRadius: '16px',
          bgcolor: '#ffffff',
          border: '1px solid var(--border-subtle, #e4ebe9)',
          boxShadow: 'var(--shadow-sm, 0 1px 8px rgba(0,0,0,0.04))',
          display: 'flex',
          flexDirection: 'column',
          gap: 2,
        }}
      >
        <Typography variant="subtitle1" sx={{ fontWeight: 800, color: 'text.primary' }}>
          معلومات التواصل
        </Typography>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
          <InfoRow icon={EmailIcon} label="البريد الإلكتروني" value={email} />
          <InfoRow icon={PhoneIcon} label="رقم الهاتف" value={phoneNumber} />
        </Box>
      </Paper>

      {/* Professional Information */}
      <Paper
        elevation={0}
        sx={{
          p: { xs: 2.5, md: 3 },
          borderRadius: '16px',
          bgcolor: '#ffffff',
          border: '1px solid var(--border-subtle, #e4ebe9)',
          boxShadow: 'var(--shadow-sm, 0 1px 8px rgba(0,0,0,0.04))',
          display: 'flex',
          flexDirection: 'column',
          gap: 2,
        }}
      >
        <Typography variant="subtitle1" sx={{ fontWeight: 800, color: 'text.primary' }}>
          البيانات المهنية
        </Typography>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
          <InfoRow icon={MedicalServicesIcon} label="التخصص الطبي" value={specialtyName} />
          <InfoRow icon={BadgeIcon} label="رقم الترخيص الطبي" value={licenseNumber} />
          <InfoRow
            icon={VerifiedUserIcon}
            label="حالة الحساب"
            value={isActive ? 'نشط' : 'غير نشط'}
          />
        </Box>
      </Paper>

      {/* Biography */}
      <Paper
        elevation={0}
        sx={{
          p: { xs: 2.5, md: 3 },
          borderRadius: '16px',
          bgcolor: '#ffffff',
          border: '1px solid var(--border-subtle, #e4ebe9)',
          boxShadow: 'var(--shadow-sm, 0 1px 8px rgba(0,0,0,0.04))',
          gridColumn: { xs: '1', md: '1 / -1' },
          display: 'flex',
          flexDirection: 'column',
          gap: 1.5,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <DescriptionIcon sx={{ fontSize: 20, color: 'primary.main' }} />
          <Typography variant="subtitle1" sx={{ fontWeight: 800, color: 'text.primary' }}>
            النبذة التعريفية
          </Typography>
        </Box>
        <Typography
          variant="body2"
          sx={{
            color: bio ? 'text.primary' : 'text.secondary',
            lineHeight: 1.8,
            whiteSpace: 'pre-line',
            p: 2,
            borderRadius: '12px',
            bgcolor: '#f8faf9',
            border: '1px solid var(--border-subtle, #e4ebe9)',
          }}
        >
          {bio || 'لا توجد نبذة تعريفية مسجلة.'}
        </Typography>
      </Paper>
    </Box>
  );
}
