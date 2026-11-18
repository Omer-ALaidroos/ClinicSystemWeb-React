/**
 * Theme Provider
 * Wraps the app with MUI ThemeProvider.
 * RTL is handled by dir="rtl" in index.html + direction: 'rtl' in the theme.
 */

import { ThemeProvider as MuiThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import clinicTheme from '../../styles/theme';

export default function ThemeProvider({ children }) {
  return (
    <MuiThemeProvider theme={clinicTheme}>
      <CssBaseline />
      {children}
    </MuiThemeProvider>
  );
}
