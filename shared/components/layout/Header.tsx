'use client';

import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import MenuIcon from '@mui/icons-material/Menu';
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useMemo, useState } from 'react';
import { BIOWAVE_LOGO_SRC } from '@/shared/components/layout/sidebar/sidebar.constants';
import { HEADER_HEIGHT } from '@/shared/constants/layout';

interface HeaderProps {
  onMenuClick: () => void;
  breadcrumb?: string;
}

const BREADCRUMB_MAP: Record<string, string> = {
  dashboard: 'dashboard',
  devices: 'devices',
  users: 'users',
  attendance: 'attendance',
  access: 'access control',
  identify: 'identification system',
  payment: 'payment',
  identity: 'safety deposit boxes',
  sis: 'sis',
  all: 'activities',
  enrollment: 'enrollment activity',
  verification: 'verification activity',
  sync: 'sync activity',
  boards: 'boards activity',
  remote: 'remote work verification',
  error: 'error log',
  unAuth: 'un auth log',
  blocked: 'blocked users',
  event: 'event activities',
  anpr: 'anpr',
  'identity-management': 'identity management',
  keyless: 'keyless module',
  'visitor-management': 'visitor management',
  map: 'map',
  'floor-plan': 'floor plan',
  sites: 'sites',
  visitors: 'visitors',
  logs: 'logs',
  report: 'report',
  activities: 'activities',
  reports: 'reports',
  students: 'students',
  system: 'system',
  control: 'control',
  work: 'work',
  Log: 'log',
};

function formatBreadcrumb(pathname: string): string {
  const segments = pathname.split('/').filter(Boolean);
  if (segments.length === 0) return 'home';
  if (segments[0] === 'dashboard' && segments.length === 1) return 'home > dashboard';

  const mapped = segments.map((seg) => BREADCRUMB_MAP[seg] || seg.replace(/-/g, ' '));
  return `home > ${mapped.join(' > ')}`;
}

const USER_MENU_ITEMS = [
  { id: 'change-language', label: 'Change Language' },
  { id: 'change-password', label: 'Change Password' },
  { id: 'general-notification', label: 'General Notification' },
  { id: 'notification-config', label: 'Notification Configuration' },
  { id: 'settings', label: 'Settings' },
  { id: 'keys-config', label: 'Keys Configuration' },
  { id: 'auto-sync', label: 'Make Auto Sync' },
  { id: 'clients', label: 'Clients Management' },
  { id: 'sub-admin', label: 'Sub Admin' },
  { id: 'license', label: 'License' },
  { id: 'integrations', label: 'Integrations' },
  { id: 'version', label: 'Version (8.12.0)' },
  { id: 'about', label: 'About' },
  { id: 'logout', label: 'Logout', dividerBefore: true },
];

export default function Header({ onMenuClick, breadcrumb }: HeaderProps) {
  const pathname = usePathname();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const menuOpen = Boolean(anchorEl);

  const displayBreadcrumb = useMemo(() => {
    if (breadcrumb) return breadcrumb;
    return formatBreadcrumb(pathname);
  }, [breadcrumb, pathname]);

  return (
    <Box
      component="header"
      sx={(theme) => ({
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: HEADER_HEIGHT,
        minHeight: HEADER_HEIGHT,
        width: '100%',
        zIndex: theme.zIndex.drawer + 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        px: { xs: 1.5, sm: 2, md: 2.5 },
        backgroundColor: theme.palette.header.background,
        borderBottom: `1px solid ${theme.palette.header.border}`,
        boxSizing: 'border-box',
      })}
    >
      <Stack direction="row" spacing={{ xs: 1, sm: 1.5 }} sx={{ alignItems: 'center', minWidth: 0 }}>
        <IconButton
          onClick={onMenuClick}
          sx={{ display: { md: 'none' }, color: 'text.primary', p: 1 }}
          aria-label="Open navigation menu"
        >
          <MenuIcon />
        </IconButton>

        <Box
          component={Link}
          href="/dashboard"
          sx={{
            display: 'flex',
            alignItems: 'center',
            textDecoration: 'none',
            flexShrink: 0,
            mr: { xs: 0.5, sm: 1.5 },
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

        <Divider
          orientation="vertical"
          flexItem
          sx={{
            display: { xs: 'none', sm: 'block' },
            my: 1.5,
            borderColor: 'divider',
          }}
        />

        <Typography
          variant="body2"
          noWrap
          sx={(theme) => ({
            color: theme.palette.header.breadcrumb,
            textTransform: 'capitalize',
            fontWeight: 500,
            fontSize: '0.85rem',
            display: { xs: 'none', sm: 'block' },
          })}
        >
          {displayBreadcrumb}
        </Typography>
      </Stack>

      <Stack direction="row" spacing={{ xs: 1, sm: 2 }} sx={{ alignItems: 'center', flexShrink: 0 }}>
        <IconButton aria-label="Notifications" sx={{ position: 'relative', color: 'text.secondary' }}>
          <NotificationsNoneIcon />
          <Box
            sx={(theme) => ({
              position: 'absolute',
              top: 8,
              right: 8,
              width: 8,
              height: 8,
              borderRadius: '50%',
              backgroundColor: theme.palette.header.notificationDot,
            })}
          />
        </IconButton>

        <Stack
          direction="row"
          spacing={1}
          onClick={(event) => setAnchorEl(event.currentTarget)}
          sx={{ cursor: 'pointer', userSelect: 'none', alignItems: 'center' }}
          role="button"
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === 'Enter' || event.key === ' ') {
              setAnchorEl(event.currentTarget);
            }
          }}
          aria-haspopup="true"
          aria-expanded={menuOpen ? 'true' : undefined}
        >
          <Avatar
            sx={(theme) => ({
              width: 34,
              height: 34,
              fontSize: '0.8125rem',
              fontWeight: 600,
              bgcolor: theme.palette.primary.main,
            })}
          >
            PA
          </Avatar>
          <Typography
            variant="body2"
            sx={{
              display: { xs: 'none', md: 'block' },
              fontWeight: 500,
              color: 'text.primary',
            }}
          >
            Portal Admin
          </Typography>
          <KeyboardArrowDownIcon sx={{ display: { xs: 'none', md: 'block' }, color: 'text.secondary' }} />
        </Stack>

        <Menu
          anchorEl={anchorEl}
          open={menuOpen}
          onClose={() => setAnchorEl(null)}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
          transformOrigin={{ vertical: 'top', horizontal: 'right' }}
          slotProps={{
            paper: {
              sx: { minWidth: 220, mt: 1 },
            },
          }}
        >
          {USER_MENU_ITEMS.flatMap((item) => {
            const entries = [];
            if (item.dividerBefore) {
              entries.push(<Divider key={`${item.id}-divider`} />);
            }
            entries.push(
              <MenuItem
                key={item.id}
                onClick={() => setAnchorEl(null)}
                sx={{ fontSize: '0.875rem' }}
              >
                {item.label}
              </MenuItem>,
            );
            return entries;
          })}
        </Menu>
      </Stack>
    </Box>
  );
}
