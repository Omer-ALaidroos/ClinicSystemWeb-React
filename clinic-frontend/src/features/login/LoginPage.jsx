/**
 * LoginPage — Main login page with two-panel layout.
 * Composes VisualPanel, RoleTabs, ErrorBanner, and LoginForm.
 */

import { useState, useCallback, useEffect } from 'react';
import { useNavigate } from 'react-router';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import VisualPanel from './components/VisualPanel';
import RoleTabs from './components/RoleTabs';
import ErrorBanner from './components/ErrorBanner';
import LoginForm from './components/LoginForm';
import { useAuth } from '../../hooks/useAuth';
import { ROLES } from '../../constants/roles';
import { isAuthenticated, getUserRole } from '../../utils/storage';
import { getDashboardPath } from '../../constants/roles';
import './LoginPage.css';

export default function LoginPage() {
  const [selectedRole, setSelectedRole] = useState(ROLES.ADMIN);
  const navigate = useNavigate();
  const { login, isLoading, isError, error, isSuccess, reset } = useAuth();

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated()) {
      const existingRole = getUserRole() || ROLES.ADMIN;
      navigate(getDashboardPath(existingRole), { replace: true });
    }
  }, [navigate]);

  const handleRoleChange = useCallback(
    (role) => {
      setSelectedRole(role);
      reset(); // Clear any previous errors
    },
    [reset]
  );

  const handleLogin = useCallback(
    ({ email, password }) => {
      login({ email, password, selectedRole });
    },
    [login, selectedRole]
  );

  const handleInputChange = useCallback(() => {
    if (isError) reset();
  }, [isError, reset]);

  return (
    <Box className="login-page-container">
      <Box className="login-wrapper">
        {/* Right Panel (RTL): Visual Hero */}
        <VisualPanel />

        {/* Left Panel (RTL): Login Form */}
        <Box className="login-form-panel">
          <Box>
            {/* Header */}
            <Box sx={{ mb: 3 }}>
              <Box
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 1,
                  px: 1.5,
                  py: 0.5,
                  borderRadius: '9999px',
                  bgcolor: 'var(--surface-container, #dff2ee)',
                  color: 'var(--secondary, #3e665c)',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  mb: 1.5,
                }}
              >
                <Box
                  sx={{
                    width: 7,
                    height: 7,
                    borderRadius: '50%',
                    bgcolor: '#16a36a',
                    animation: 'pulse 2s ease-in-out infinite',
                    '@keyframes pulse': {
                      '0%, 100%': { opacity: 1 },
                      '50%': { opacity: 0.4 },
                    },
                  }}
                />
                <span>بوابة وصول الكادر الطبي</span>
              </Box>
              <Typography
                variant="h2"
                sx={{ fontSize: '1.5rem', fontWeight: 700, color: 'text.primary', mb: 0.75 }}
              >
                مرحباً بعودتك
              </Typography>
              <Typography sx={{ fontSize: '0.875rem', color: 'text.secondary' }}>
                سجّل الدخول للوصول إلى مساحة عمل العيادة
              </Typography>
            </Box>

            {/* Role Tabs */}
            <RoleTabs selectedRole={selectedRole} onRoleChange={handleRoleChange} />

            {/* Error Banner */}
            <ErrorBanner
              visible={isError}
              message={error?.message || 'فشل تسجيل الدخول. يرجى المحاولة مجدداً.'}
            />

            {/* Login Form */}
            <LoginForm
              selectedRole={selectedRole}
              onSubmit={handleLogin}
              isLoading={isLoading}
              isSuccess={isSuccess}
              onInputChange={handleInputChange}
            />
          </Box>

          {/* Footer */}
          <Box
            sx={{
              mt: 3,
              pt: 2,
              borderTop: '1px solid var(--border-subtle, #e4ebe9)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: '0.75rem',
              color: 'text.secondary',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
              <span
                className="material-symbols-outlined"
                style={{ color: '#006952', fontSize: 16 }}
              >
                contact_support
              </span>
              <span>تحتاج مساعدة؟ تواصل مع الدعم الفني</span>
            </Box>
            <Typography
              component="a"
              href="mailto:support@hayatclinic.org"
              sx={{
                color: 'primary.main',
                fontWeight: 600,
                textDecoration: 'none',
                direction: 'ltr',
                fontSize: '0.75rem',
              }}
            >
              support@hayatclinic.org
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
