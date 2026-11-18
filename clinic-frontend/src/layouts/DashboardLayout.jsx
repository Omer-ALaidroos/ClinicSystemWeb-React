/**
 * Dashboard Layout
 * Wraps all authenticated pages with a consistent Sidebar and Header.
 */

import { useState } from 'react';
import { Outlet } from 'react-router';
import Box from '@mui/material/Box';
import Header from './components/Header';
import Sidebar from './components/Sidebar';

export default function DashboardLayout() {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
      {/* Sidebar Navigation */}
      <Sidebar
        isOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
      />

      {/* Main Content Area */}
      <Box sx={{ display: 'flex', flexDirection: 'column', flex: 1, minWidth: 0 }}>
        {/* Sticky Top Header */}
        <Header onToggleMobileSidebar={() => setMobileSidebarOpen(prev => !prev)} />

        {/* Dynamic Page Content */}
        <Box
          component="main"
          sx={{
            flex: 1,
            p: { xs: 2, sm: 3, md: 4 },
            maxWidth: 1400,
            width: '100%',
            mx: 'auto',
          }}
        >
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}
