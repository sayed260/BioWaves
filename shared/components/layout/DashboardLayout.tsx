'use client';

import Box from '@mui/material/Box';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import Header from '@/shared/components/layout/Header';
import Sidebar from '@/shared/components/layout/Sidebar';

interface DashboardLayoutProps {
  children: React.ReactNode;
  breadcrumb?: string;
}

export default function DashboardLayout({ children, breadcrumb }: DashboardLayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const isLoginPage = pathname === '/login' || /^\/(ar|en|jpn|fr)\/login\/?$/i.test(pathname);

  if (isLoginPage) {
    return (
      <Box
        component="main"
        sx={{
          width: '100vw',
          height: '100vh',
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        {children}
      </Box>
    );
  }

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'row',
        height: '100vh',
        width: '100vw',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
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

      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
          minWidth: 0,
          height: '100vh',
          overflow: 'hidden',
        }}
      >
        <Header
          breadcrumb={breadcrumb}
          onMenuClick={() => setMobileOpen((prev) => !prev)}
        />
        <Box
          component="main"
          id="main-content-scroll"
          sx={(theme) => ({
            flexGrow: 1,
            minHeight: 0,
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
    </Box>
  );
}
