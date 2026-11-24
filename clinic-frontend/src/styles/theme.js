/**
 * MUI Theme Configuration
 * Maps the Hayat Clinic design tokens to MUI's theme system.
 */

import { createTheme } from '@mui/material/styles';

const clinicTheme = createTheme({
  direction: 'rtl',
  palette: {
    primary: {
      main: '#006952',
      dark: '#004d3b',
      light: '#0f9f7f',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#3e665c',
      light: '#c0ecdf',
      dark: '#264e45',
      contrastText: '#ffffff',
    },
    error: {
      main: '#ba1a1a',
      light: '#ffdad6',
      dark: '#93000a',
      contrastText: '#ffffff',
    },
    warning: {
      main: '#f5a524',
    },
    info: {
      main: '#3b82f6',
    },
    success: {
      main: '#16a36a',
    },
    background: {
      default: '#ebfdf9',
      paper: '#ffffff',
    },
    text: {
      primary: '#0e1e1c',
      secondary: '#3d4944',
      disabled: '#8a9996',
    },
    divider: '#e4ebe9',
  },
  typography: {
    fontFamily:
      "'Tajawal', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    h1: { fontWeight: 700, fontSize: '2rem' },
    h2: { fontWeight: 700, fontSize: '1.5rem' },
    h3: { fontWeight: 700, fontSize: '1.25rem' },
    h4: { fontWeight: 700, fontSize: '1.125rem' },
    h5: { fontWeight: 600, fontSize: '1rem' },
    h6: { fontWeight: 600, fontSize: '0.875rem' },
    subtitle1: { fontWeight: 500, fontSize: '0.9375rem' },
    subtitle2: { fontWeight: 500, fontSize: '0.875rem' },
    body1: { fontSize: '0.9375rem', lineHeight: 1.6 },
    body2: { fontSize: '0.875rem', lineHeight: 1.5 },
    caption: { fontSize: '0.75rem' },
    button: { fontWeight: 600, textTransform: 'none' },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: '#ebfdf9',
          direction: 'rtl',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: 8,
          fontWeight: 600,
          padding: '10px 24px',
        },
        containedPrimary: {
          '&:hover': {
            backgroundColor: '#004d3b',
          },
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        variant: 'outlined',
        fullWidth: true,
      },
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 8,
            backgroundColor: '#ffffff',
            '&:hover .MuiOutlinedInput-notchedOutline': {
              borderColor: '#006952',
            },
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
              borderColor: '#006952',
              borderWidth: 2,
            },
          },
          '& .MuiInputLabel-root.Mui-focused': {
            color: '#006952',
          },
        },
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: {
          fontWeight: 600,
          fontSize: '0.875rem',
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        standardError: {
          backgroundColor: '#ffdad6',
          color: '#93000a',
          border: '1px solid rgba(186, 26, 26, 0.25)',
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          textAlign: 'right',
        },
        alignLeft: {
          textAlign: 'left',
        },
        alignCenter: {
          textAlign: 'center',
        },
        alignRight: {
          textAlign: 'right',
        },
      },
    },
  },
});

export default clinicTheme;
