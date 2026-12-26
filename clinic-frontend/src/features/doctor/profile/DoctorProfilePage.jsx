/**
 * DoctorProfilePage
 * Displays the authenticated doctor's profile data in read-only mode.
 */

import { useState } from 'react';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Skeleton from '@mui/material/Skeleton';
import Alert from '@mui/material/Alert';
import RefreshIcon from '@mui/icons-material/Refresh';
import PersonOffIcon from '@mui/icons-material/PersonOff';

import { useDoctorProfile } from './hooks/useDoctorProfile';
import { DoctorProfileHeader } from './components/doctor_profile_header';
import { DoctorProfileDetails } from './components/doctor_profile_details';
import { DoctorSecurityCard } from './components/doctor_security_card';
import { ChangePasswordDialog } from './components/change_password_dialog';

export default function DoctorProfilePage() {
  const { data: profile, isLoading, isError, error, refetch } = useDoctorProfile();
  const [isPasswordDialogOpen, setIsPasswordDialogOpen] = useState(false);
  const [passwordSuccess, setPasswordSuccess] = useState(false);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      {isLoading ? (
        <>
          <Skeleton variant="rounded" height={112} sx={{ borderRadius: '16px' }} />
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' },
              gap: 2.5,
            }}
          >
            <Skeleton variant="rounded" height={220} sx={{ borderRadius: '16px' }} />
            <Skeleton variant="rounded" height={220} sx={{ borderRadius: '16px' }} />
          </Box>
          <Skeleton variant="rounded" height={140} sx={{ borderRadius: '16px' }} />
        </>
      ) : isError ? (
        <Alert
          severity="error"
          sx={{ borderRadius: '14px', alignItems: 'center' }}
          action={
            <Button
              color="inherit"
              size="small"
              startIcon={<RefreshIcon />}
              onClick={() => refetch()}
              sx={{ fontWeight: 700, gap: 0.5, '& .MuiButton-startIcon': { margin: 0 } }}
            >
              إعادة المحاولة
            </Button>
          }
        >
          {error?.message || 'حدث خطأ أثناء تحميل بيانات الملف الشخصي.'}
        </Alert>
      ) : !profile ? (
        <Paper
          elevation={0}
          sx={{
            p: 6,
            borderRadius: '16px',
            bgcolor: '#ffffff',
            border: '1px solid var(--border-subtle, #e4ebe9)',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 1.5,
          }}
        >
          <PersonOffIcon sx={{ fontSize: 48, color: '#94a3b8' }} />
          <Typography variant="h6" sx={{ fontWeight: 700, color: 'text.primary' }}>
            لا توجد بيانات للملف الشخصي
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            تعذر العثور على بيانات الطبيب المسجل حالياً.
          </Typography>
        </Paper>
      ) : (
        <>
          {passwordSuccess && (
            <Alert
              severity="success"
              onClose={() => setPasswordSuccess(false)}
              sx={{ borderRadius: '14px' }}
            >
              تم تغيير كلمة المرور بنجاح.
            </Alert>
          )}
          <DoctorProfileHeader profile={profile} />
          <DoctorProfileDetails profile={profile} />
          <DoctorSecurityCard
            onOpenChangePassword={() => {
              setPasswordSuccess(false);
              setIsPasswordDialogOpen(true);
            }}
          />
          <ChangePasswordDialog
            open={isPasswordDialogOpen}
            userId={profile.userId}
            onClose={() => setIsPasswordDialogOpen(false)}
            onSuccess={() => setPasswordSuccess(true)}
          />
        </>
      )}
    </Box>
  );
}
