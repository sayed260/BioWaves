'use client';

import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import Image from 'next/image';
import Link from 'next/link';
import { BIOWAVE_LOGO_SRC, SIDEBAR_NAV_ITEMS } from '@/shared/components/layout/sidebar/sidebar.constants';
import SidebarItem from '@/shared/components/layout/SidebarItem';
import { SIDEBAR_WIDTH } from '@/shared/constants/layout';

interface SidebarProps {
  mobileOpen: boolean;
  onMobileClose: () => void;
  variant: 'permanent' | 'temporary';
}

function SidebarContent() {
  return (
    <Box
      sx={(theme) => ({
        width: SIDEBAR_WIDTH,
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: theme.palette.sidebar.background,
        borderRight: `1px solid ${theme.palette.sidebar.divider}`,
      })}
    >
      <Box
        component={Link}
        href="/dashboard"
        sx={{
          display: 'flex',
          alignItems: 'center',
          px: 2,
          pt: 2.5,
          pb: 2,
          textDecoration: 'none',
        }}
      >
        <Image
          src={BIOWAVE_LOGO_SRC}
          alt="BioWave"
          width={130}
          height={40}
          priority
          style={{ width: 'auto', height: 'auto', maxWidth: 130 }}
        />
      </Box>

      <Box
        sx={{
          flex: 1,
          overflowY: 'auto',
          overflowX: 'hidden',
          px: 1,
          pb: 2,
        }}
      >
        <List disablePadding component="nav">
          {SIDEBAR_NAV_ITEMS.map((item) => (
            <SidebarItem key={item.id} item={item} />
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
          '& .MuiDrawer-paper': {
            width: SIDEBAR_WIDTH,
            boxSizing: 'border-box',
          },
        }}
      >
        <SidebarContent />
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
          border: 'none',
        },
      }}
    >
      <SidebarContent />
    </Drawer>
  );
}
