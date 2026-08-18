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
import { useState } from 'react';
import { HEADER_HEIGHT } from '@/shared/constants/layout';

interface HeaderProps {
  onMenuClick: () => void;
  breadcrumb?: string;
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

export default function Header({ onMenuClick, breadcrumb = 'home' }: HeaderProps) {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const menuOpen = Boolean(anchorEl);

  return (
    <Box
      component="header"
      sx={(theme) => ({
        height: HEADER_HEIGHT,
        minHeight: HEADER_HEIGHT,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        px: { xs: 1.5, sm: 2, md: 3 },
        backgroundColor: theme.palette.header.background,
        borderBottom: `1px solid ${theme.palette.header.border}`,
      })}
    >
      <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
        <IconButton
          onClick={onMenuClick}
          sx={{ display: { md: 'none' } }}
          aria-label="Open navigation menu"
        >
          <MenuIcon />
        </IconButton>
        <Typography
          variant="body2"
          sx={(theme) => ({
            color: theme.palette.header.breadcrumb,
            textTransform: 'capitalize',
            fontWeight: 500,
          })}
        >
          {breadcrumb}
        </Typography>
      </Stack>

      <Stack direction="row" spacing={{ xs: 1, sm: 2 }} sx={{ alignItems: 'center' }}>
        <IconButton aria-label="Notifications" sx={{ position: 'relative' }}>
          <NotificationsNoneIcon />
          <Box
            sx={(theme) => ({
              position: 'absolute',
              top: 10,
              right: 10,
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
              width: 36,
              height: 36,
              fontSize: '0.875rem',
              fontWeight: 600,
              bgcolor: theme.palette.primary.main,
            })}
          >
            PA
          </Avatar>
          <Typography
            variant="body2"
            sx={{
              display: { xs: 'none', sm: 'block' },
              fontWeight: 500,
            }}
          >
            Portal Admin
          </Typography>
          <KeyboardArrowDownIcon sx={{ display: { xs: 'none', sm: 'block' } }} />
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
              <MenuItem key={item.id} onClick={() => setAnchorEl(null)}>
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
