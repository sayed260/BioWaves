'use client';

import Box from '@mui/material/Box';
import { useState } from 'react';
import Header from '@/shared/components/layout/Header';
import Sidebar from '@/shared/components/layout/Sidebar';
import { HEADER_HEIGHT, SIDEBAR_WIDTH } from '@/shared/constants/layout';

interface DashboardLayoutProps {
  children: React.ReactNode;
  breadcrumb?: string;
}

export default function DashboardLayout({ children, breadcrumb }: DashboardLayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
        width: '100vw',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {/* 1. FIXED NAVBAR AT TOP */}
      <Header
        breadcrumb={breadcrumb}
        onMenuClick={() => setMobileOpen((prev) => !prev)}
      />

      {/* 2. FIXED SIDEBAR ON LEFT (BELOW NAVBAR) */}
      <Sidebar
        variant="permanent"
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
      />
      <Sidebar
        variant="temporary"
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
      />

      {/* 3. MAIN CONTENT (BELOW NAVBAR, RIGHT OF SIDEBAR, INDEPENDENT SCROLL) */}
      <Box
        component="main"
        id="main-content-scroll"
        sx={(theme) => ({
          flexGrow: 1,
          marginTop: `${HEADER_HEIGHT}px`,
          marginLeft: { xs: 0, md: `${SIDEBAR_WIDTH}px` },
          width: { xs: '100%', md: `calc(100% - ${SIDEBAR_WIDTH}px)` },
          height: `calc(100vh - ${HEADER_HEIGHT}px)`,
          overflowY: 'auto',
          overflowX: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          minWidth: 0,
          backgroundColor: theme.palette.background.default,
          boxSizing: 'border-box',
          '&::-webkit-scrollbar': {
            width: '8px',
            height: '8px',
          },
          '&::-webkit-scrollbar-thumb': {
            backgroundColor: 'rgba(0,0,0,0.18)',
            borderRadius: '4px',
          },
          '&::-webkit-scrollbar-thumb:hover': {
            backgroundColor: 'rgba(0,0,0,0.3)',
          },
        })}
      >
        {children}
      </Box>
    </Box>
  );
}
