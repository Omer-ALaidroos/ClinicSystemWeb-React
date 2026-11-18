/**
 * RoleTabs — Role selector tabs (Doctor / Admin / Receptionist).
 */

import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import Typography from '@mui/material/Typography';
import { ROLE_CONFIG } from '../../../constants/roles';

export default function RoleTabs({ selectedRole, onRoleChange }) {
  return (
    <Box sx={{ mb: 3 }}>
      <Typography
        sx={{
          fontSize: '0.75rem',
          fontWeight: 700,
          color: 'text.primary',
          mb: 1,
        }}
      >
        اختر صفة العمل
      </Typography>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '4px',
          p: '4px',
          bgcolor: 'var(--surface-container, #dff2ee)',
          borderRadius: '12px',
        }}
      >
        {ROLE_CONFIG.map((role) => {
          const isActive = selectedRole === role.key;
          return (
            <ButtonBase
              key={role.key}
              onClick={() => onRoleChange(role.key)}
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 0.75,
                py: 1.25,
                px: 1,
                borderRadius: '8px',
                fontSize: '0.9rem',
                fontWeight: 800,
                color: isActive ? '#fff' : 'text.secondary',
                bgcolor: isActive ? 'primary.main' : 'transparent',
                boxShadow: isActive ? '0 1px 8px rgba(0,0,0,0.04)' : 'none',
                transition: 'all 150ms cubic-bezier(0.4, 0, 0.2, 1)',
                '&:hover': {
                  color: isActive ? '#fff' : 'text.primary',
                },
              }}
            >
              <span
                className="material-symbols-outlined"
                style={{ fontSize: 18 }}
              >
                {role.materialIcon}
              </span>
              <span>{role.label}</span>
            </ButtonBase>
          );
        })}
      </Box>
    </Box>
  );
}
