/**
 * Top Header Component
 * Contains breadcrumbs/title, quick search, notification badge, and active user greeting.
 */

import { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Badge from '@mui/material/Badge';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { getUser } from '../../utils/storage';
import { useAuth } from '../../hooks/useAuth';

export default function Header({ onToggleMobileSidebar }) {
  const { logout } = useAuth();
  const user = getUser();
  const [notifAnchor, setNotifAnchor] = useState(null);

  const handleOpenNotif = (event) => {
    setNotifAnchor(event.currentTarget);
  };

  const handleCloseNotif = () => {
    setNotifAnchor(null);
  };

  return (
    <Box
      component="header"
      sx={{
        height: 68,
        bgcolor: '#ffffff',
        borderBottom: '1px solid var(--border-subtle, #e4ebe9)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        px: { xs: 2, md: 3.5 },
        position: 'sticky',
        top: 0,
        zIndex: 10,
      }}
    >
      {/* Right side in RTL: Mobile menu toggle + System Title */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <IconButton
          onClick={onToggleMobileSidebar}
          sx={{ display: { lg: 'none' }, color: 'text.primary' }}
          size="small"
          aria-label="القائمة الجانبية"
        >
          <span className="material-symbols-outlined">menu</span>
        </IconButton>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <span
            className="material-symbols-outlined"
            style={{ color: '#006952', fontSize: 24 }}
          >
            health_and_safety
          </span>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
              color: 'text.primary',
              fontSize: { xs: '0.9rem', sm: '1rem' },
            }}
          >
            مستوصف حياة الطبي
          </Typography>
        </Box>
      </Box>

      {/* Left side in RTL: Quick Actions & Profile */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
        {/* Notifications */}
        <IconButton
          onClick={handleOpenNotif}
          size="small"
          sx={{
            bgcolor: 'var(--surface-container-low, #e5f8f3)',
            color: 'text.primary',
            '&:hover': { bgcolor: 'var(--surface-container, #dff2ee)' },
          }}
        >
          <Badge badgeContent={3} color="error" variant="dot">
            <span className="material-symbols-outlined" style={{ fontSize: 20 }}>
              notifications
            </span>
          </Badge>
        </IconButton>

        <Menu
          anchorEl={notifAnchor}
          open={Boolean(notifAnchor)}
          onClose={handleCloseNotif}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
          transformOrigin={{ vertical: 'top', horizontal: 'left' }}
        >
          <MenuItem onClick={handleCloseNotif} sx={{ fontSize: '0.85rem' }}>
            📅 موعد جديد تم تأكيده بواسطة الاستقبال
          </MenuItem>
          <MenuItem onClick={handleCloseNotif} sx={{ fontSize: '0.85rem' }}>
            🩺 تحديث الملف الطبي للمريض #1042
          </MenuItem>
          <MenuItem onClick={handleCloseNotif} sx={{ fontSize: '0.85rem' }}>
            ⚙️ اكتمال المزامنة مع الخادم السريري
          </MenuItem>
        </Menu>

        {/* User Info & Quick Logout */}
        <Box
          sx={{
            display: { xs: 'none', sm: 'flex' },
            alignItems: 'center',
            gap: 1.25,
            borderRight: '1px solid var(--border-subtle, #e4ebe9)',
            pr: 1.5,
          }}
        >
          <Box sx={{ textAlign: 'left', lineHeight: 1.2 }}>
            <Typography sx={{ fontSize: '0.825rem', fontWeight: 700, color: 'text.primary' }}>
              {user?.name || user?.fullName || user?.email || 'المستخدم المصرح'}
            </Typography>
            <Typography sx={{ fontSize: '0.725rem', color: 'text.secondary' }}>
              جلسة عمل نشطة
            </Typography>
          </Box>
        </Box>

        {/* Logout Button */}
        <IconButton
          onClick={() => {
            if (window.confirm('هل أنت متأكد من رغبتك في تسجيل الخروج من النظام؟')) {
              logout();
            }
          }}
          size="small"
          title="تسجيل الخروج"
          sx={{
            color: '#ba1a1a',
            bgcolor: 'rgba(186, 26, 26, 0.08)',
            '&:hover': { bgcolor: 'rgba(186, 26, 26, 0.16)' },
          }}
        >
          <span className="material-symbols-outlined" style={{ fontSize: 20 }}>
            logout
          </span>
        </IconButton>
      </Box>
    </Box>
  );
}
