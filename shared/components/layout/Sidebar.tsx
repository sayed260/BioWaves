'use client';

import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import Image from 'next/image';
import Link from 'next/link';
import { BIOWAVE_LOGO_SRC, SIDEBAR_NAV_ITEMS } from '@/shared/components/layout/sidebar/sidebar.constants';
import SidebarItem from '@/shared/components/layout/SidebarItem';
import { HEADER_HEIGHT, SIDEBAR_WIDTH } from '@/shared/constants/layout';

interface SidebarProps {
  mobileOpen: boolean;
  onMobileClose: () => void;
  variant: 'permanent' | 'temporary';
}

function SidebarContent({
  showMobileHeader = false,
  onNavigate,
}: {
  showMobileHeader?: boolean;
  onNavigate?: () => void;
}) {
  return (
    <Box
      sx={(theme) => ({
        width: SIDEBAR_WIDTH,
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: theme.palette.sidebar.background,
        boxSizing: 'border-box',
      })}
    >
      {showMobileHeader && (
        <Box
          component={Link}
          href="/dashboard"
          onClick={onNavigate}
          sx={{
            display: 'flex',
            alignItems: 'center',
            px: 2,
            py: 2,
            borderBottom: (theme) => `1px solid ${theme.palette.sidebar.divider}`,
            textDecoration: 'none',
          }}
        >
          <Image
            src={BIOWAVE_LOGO_SRC}
            alt="BioWave"
            width={130}
            height={36}
            priority
            style={{ width: 'auto', height: 32, maxWidth: 130 }}
          />
        </Box>
      )}

      <Box
        sx={{
          flex: 1,
          overflowY: 'auto',
          overflowX: 'hidden',
          px: 1,
          py: 1.5,
          '&::-webkit-scrollbar': {
            width: '6px',
          },
          '&::-webkit-scrollbar-thumb': {
            backgroundColor: 'rgba(0,0,0,0.15)',
            borderRadius: '3px',
          },
          '&::-webkit-scrollbar-thumb:hover': {
            backgroundColor: 'rgba(0,0,0,0.25)',
          },
        }}
      >
        <List disablePadding component="nav">
          {SIDEBAR_NAV_ITEMS.map((item) => (
            <SidebarItem key={item.id} item={item} onNavigate={onNavigate} />
          ))}
        </List>
      </Box>
    </Box>
  );
}

export default function Sidebar({ mobileOpen, onMobileClose, variant }: SidebarProps) {
  if (variant === 'temporary') {
    return (
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={onMobileClose}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', md: 'none' },
          zIndex: (theme) => theme.zIndex.drawer + 2,
          '& .MuiDrawer-paper': {
            width: SIDEBAR_WIDTH,
            boxSizing: 'border-box',
            backgroundColor: (theme) => theme.palette.sidebar.background,
            border: 'none',
          },
        }}
      >
        <SidebarContent showMobileHeader onNavigate={onMobileClose} />
      </Drawer>
    );
  }

  return (
    <Drawer
      variant="permanent"
      open
      sx={{
        display: { xs: 'none', md: 'block' },
        width: SIDEBAR_WIDTH,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: SIDEBAR_WIDTH,
          boxSizing: 'border-box',
          top: `${HEADER_HEIGHT}px`,
          height: `calc(100vh - ${HEADER_HEIGHT}px)`,
          borderRight: (theme) => `1px solid ${theme.palette.sidebar.divider}`,
          borderTop: 'none',
          borderBottom: 'none',
          borderLeft: 'none',
          backgroundColor: (theme) => theme.palette.sidebar.background,
          zIndex: (theme) => theme.zIndex.drawer,
        },
      }}
    >
      <SidebarContent />
    </Drawer>
  );
}
