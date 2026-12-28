/**
 * VisualPanel — Right-side hero panel of the login screen.
 * Displays brand, hero title, trust badges, and testimonial.
 */

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import HealthAndSafetyIcon from '@mui/icons-material/HealthAndSafety';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import SyncIcon from '@mui/icons-material/Sync';
import GroupsIcon from '@mui/icons-material/Groups';

const HERO_IMAGE_URL =
  'https://lh3.googleusercontent.com/aida/AEtjO1US-8OpixpRRRRYzCZ1JwQllVdtbtA6U_iqf9G6Ksx6Hd6PYFcFudknF-QFgOLMYPyDmDudxmkB0BfMD5Oe1gZ85KcNPmq4_Vrqjy1bkGGUQLxuujsLGAFW5Kzg2jrHSUFC9zNb-D1PV28Pvepf3l3lIwQEk8suA9BlpbEnhs7pac8_R3m2yGpwiPiCoNutQpFy749Uu5BtBpyOkwUFE6hBE7jPymdAj9XZxPycax_IeUxUHsjJZQkqLJ2m';

const trustBadges = [
  {
    IconComponent: VerifiedUserIcon,
    title: 'متوافق مع HIPAA',
    sub: 'تشفير AES-256',
  },
  {
    IconComponent: SyncIcon,
    title: 'معايير FHIR & HL7',
    sub: 'مزامنة فورية للسجلات',
  },
  {
    IconComponent: GroupsIcon,
    title: 'إدارة عيادات متعددة',
    sub: 'صلاحيات مخصصة حسب الأدوار',
  },
];

export default function VisualPanel() {
  return (
    <Box
      sx={{
        position: 'relative',
        display: { xs: 'none', lg: 'flex' },
        flexDirection: 'column',
        justifyContent: 'space-between',
        p: '40px 32px',
        overflow: 'hidden',
        color: '#fff',
      }}
    >
      {/* Background Image */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url(${HERO_IMAGE_URL})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          transform: 'scale(1.04)',
        }}
      />

      {/* Gradient Scrim */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(135deg, rgba(0,33,24,0.94) 0%, rgba(0,132,105,0.88) 50%, rgba(62,102,92,0.82) 100%)',
          backdropFilter: 'blur(2px)',
        }}
      />

      {/* Content */}
      <Box sx={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}>
        {/* Top Bar */}
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          {/* Brand Tag */}
          <Box
            sx={{
              bgcolor: 'rgba(255,255,255,0.95)',
              px: 2,
              py: 1,
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              gap: 1.25,
              boxShadow: '0 1px 8px rgba(0,0,0,0.04)',
            }}
          >
            <Typography
              sx={{ fontSize: '0.75rem', fontWeight: 700, color: '#475569', borderRight: '1px solid #cbd5e1', pr: 1.25 }}
            >
              بوابة الكادر الطبي
            </Typography>
            <Typography sx={{ fontSize: '0.75rem', fontWeight: 800, color: '#0f172a' }}>
              مستوصف حياة الطبي
            </Typography>
          </Box>

          {/* Version Pill */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 0.75,
              px: 1.75,
              py: 0.75,
              borderRadius: '9999px',
              bgcolor: 'rgba(255,255,255,0.18)',
              backdropFilter: 'blur(8px)',
              fontSize: '0.75rem',
            }}
          >
            <Box
              sx={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                bgcolor: '#81f8d3',
                animation: 'pulse 2s ease-in-out infinite',
                '@keyframes pulse': {
                  '0%, 100%': { opacity: 1 },
                  '50%': { opacity: 0.4 },
                },
              }}
            />
            <span>الإصدار 1.0 • السجل الصحي الإلكتروني نشط</span>
          </Box>
        </Box>

        {/* Center Hero */}
        <Box sx={{ my: 'auto', py: 4 }}>
          {/* Category Badge */}
          <Box
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 1,
              px: 1.75,
              py: 0.75,
              borderRadius: '9999px',
              bgcolor: 'rgba(129,248,211,0.2)',
              color: '#81f8d3',
              fontSize: '0.75rem',
              fontWeight: 600,
              mb: 2,
            }}
          >
            <HealthAndSafetyIcon sx={{ fontSize: 18 }} />
            <span>منصة العيادات </span>
          </Box>

          <Typography
            sx={{
              fontSize: '2rem',
              fontWeight: 700,
              lineHeight: 1.3,
              mb: 2,
              color: '#fff',
            }}
          >
            الارتقاء بالرعاية الصحية من خلال إدارة متكاملة وسلسة للعيادات.
          </Typography>

          <Typography
            sx={{
              fontSize: '1rem',
              lineHeight: 1.6,
              color: 'rgba(245,255,249,0.9)',
              mb: 3,
              maxWidth: 500,
            }}
          >
            سجلات طبية إلكترونية متكاملة، جدولة ذكية للمواعيد، وتواصل فوري للرعاية
            الطبية عن بُعد صُممت خصيصاً لتعزيز كفاءة مسارات العمل السريرية.
          </Typography>

          {/* Trust Badges Grid */}
          <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1.5 }}>
            {trustBadges.map((badge, idx) => {
              const BadgeIcon = badge.IconComponent;
              return (
                <Box
                  key={idx}
                  sx={{
                    p: 1.5,
                    borderRadius: '12px',
                    bgcolor: 'rgba(255,255,255,0.12)',
                    backdropFilter: 'blur(8px)',
                  }}
                >
                  <BadgeIcon
                    sx={{ color: '#81f8d3', fontSize: 24, mb: 0.5, display: 'block' }}
                  />
                  <Typography sx={{ fontSize: '0.75rem', fontWeight: 700 }}>
                    {badge.title}
                  </Typography>
                  <Typography sx={{ fontSize: '11px', color: 'rgba(245,255,249,0.7)', mt: 0.25 }}>
                    {badge.sub}
                  </Typography>
                </Box>
              );
            })}
          </Box>
        </Box>

     
        </Box>
    </Box>
  );
}
