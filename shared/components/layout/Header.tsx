'use client';

import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import CheckIcon from '@mui/icons-material/Check';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import CodeIcon from '@mui/icons-material/Code';
import DescriptionIcon from '@mui/icons-material/Description';
import ExtensionIcon from '@mui/icons-material/Extension';
import GroupsIcon from '@mui/icons-material/Groups';
import InfoIcon from '@mui/icons-material/Info';
import KeyIcon from '@mui/icons-material/Key';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import LanguageIcon from '@mui/icons-material/Language';
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined';
import LockIcon from '@mui/icons-material/Lock';
import LogoutIcon from '@mui/icons-material/Logout';
import MenuIcon from '@mui/icons-material/Menu';
import NotificationsIcon from '@mui/icons-material/Notifications';
import NotificationsActiveIcon from '@mui/icons-material/NotificationsActive';
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';
import SettingsIcon from '@mui/icons-material/Settings';
import SyncIcon from '@mui/icons-material/Sync';
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import Typography from '@mui/material/Typography';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useMemo, useState } from 'react';
import AboutDialog from '@/shared/components/dialogs/AboutDialog';
import ChangePasswordDialog from '@/shared/components/dialogs/ChangePasswordDialog';
import LogoutConfirmDialog from '@/shared/components/dialogs/LogoutConfirmDialog';
import Breadcrumbs from '@/shared/components/layout/Breadcrumbs';
import { APP_VERSION, SUPPORTED_LANGUAGES } from '@/shared/constants/app';
import { HEADER_HEIGHT } from '@/shared/constants/layout';
import { useColorMode } from '@/shared/theme/ThemeRegistry';

interface HeaderProps {
  onMenuClick: () => void;
  breadcrumb?: string;
}

interface MenuItemConfig {
  id: string;
  label: string;
  icon: React.ElementType;
  href?: string;
  hasSubmenu?: boolean;
  dividerBefore?: boolean;
}

const USER_MENU_ITEMS: MenuItemConfig[] = [
  { id: 'change-language', label: 'Change Language', icon: LanguageIcon, hasSubmenu: true },
  { id: 'change-password', label: 'Change Password', icon: LockIcon },
  { id: 'general-notification', label: 'General Notification', icon: NotificationsIcon, href: '/notification/list' },
  { id: 'notification-config', label: 'Notification Configuration', icon: NotificationsActiveIcon, href: '/notifications/general/system' },
  { id: 'settings', label: 'Settings', icon: SettingsIcon, href: '/settings' },
  { id: 'keys-config', label: 'Keys Configuration', icon: KeyIcon, href: '/keys' },
  { id: 'auto-sync', label: 'Make Auto Sync', icon: SyncIcon },
  { id: 'clients', label: 'Clients Management', icon: GroupsIcon, href: '/clients' },
  { id: 'sub-admin', label: 'Sub Admin', icon: AdminPanelSettingsIcon, href: '/sub/admins' },
  { id: 'license', label: 'License', icon: WorkspacePremiumIcon, href: '/license' },
  { id: 'integrations', label: 'Integrations', icon: ExtensionIcon, href: '/integrations' },
  { id: 'version', label: `Version (${APP_VERSION})`, icon: CodeIcon },
  { id: 'about', label: 'About', icon: InfoIcon },
  { id: 'license-agreement', label: 'Software User License Agreement', icon: DescriptionIcon },
  { id: 'logout', label: 'Logout', icon: LogoutIcon, dividerBefore: true },
];

export default function Header({ onMenuClick }: HeaderProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [langAnchorEl, setLangAnchorEl] = useState<null | HTMLElement>(null);
  const [changePasswordOpen, setChangePasswordOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [logoutDialogOpen, setLogoutDialogOpen] = useState(false);
  const { mode, toggleColorMode } = useColorMode();

  const menuOpen = Boolean(anchorEl);
  const langMenuOpen = Boolean(langAnchorEl);

  const currentLocale = useMemo(() => {
    const match = pathname.match(/^\/(ar|en|jpn|fr)(\/|$)/i);
    return match ? match[1].toLowerCase() : 'en';
  }, [pathname]);

  const handleCloseMenu = () => {
    setAnchorEl(null);
    setLangAnchorEl(null);
  };

  const handleMakeAutoSync = () => {
    // TODO: Connect Make Auto Sync to the backend API
    console.log('Make Auto Sync clicked');
  };

  const handleConfirmLogout = () => {
    // TODO: Add real logout/auth cleanup here (e.g. clear tokens, session, user state)
    // when the authentication system is implemented.
    setLogoutDialogOpen(false);
    const hasLocalePrefix = /^\/(ar|en|jpn|fr)(\/|$)/i.test(pathname);
    const targetLoginUrl = hasLocalePrefix ? `/${currentLocale}/login` : '/login';
    router.push(targetLoginUrl);
  };

  const handleLanguageChange = (langCode: string) => {
    const normalizedLang = langCode.toLowerCase();
    const cleanPath = pathname.replace(/^\/(ar|en|jpn|fr)(\/|$)/i, '/');
    const newPath = `/${normalizedLang}${cleanPath === '/' ? '' : cleanPath}`;
    
    handleCloseMenu();
    router.push(newPath);
  };

  const handleItemClick = (item: MenuItemConfig, event: React.MouseEvent<HTMLElement>) => {
    if (item.hasSubmenu) {
      setLangAnchorEl(event.currentTarget);
      return;
    }

    handleCloseMenu();

    if (item.id === 'change-password') {
      setChangePasswordOpen(true);
      return;
    }

    if (item.id === 'about' || item.id === 'version') {
      setAboutOpen(true);
      return;
    }

    if (item.id === 'license-agreement') {
      window.open('/Arana_Security_Software_User_License_Agreement.pdf', '_blank');
      return;
    }

    if (item.id === 'auto-sync') {
      handleMakeAutoSync();
      return;
    }

    if (item.id === 'logout') {
      setLogoutDialogOpen(true);
      return;
    }

    if (item.href) {
      const hasLocalePrefix = /^\/(ar|en|jpn|fr)(\/|$)/i.test(pathname);
      const targetUrl = hasLocalePrefix ? `/${currentLocale}${item.href}` : item.href;
      router.push(targetUrl);
    }
  };

  return (
    <>
      <Box
        component="header"
        sx={(theme) => ({
          position: 'relative',
          top: 0,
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

          <Divider
            orientation="vertical"
            flexItem
            sx={{
              display: { xs: 'none', sm: 'block' },
              my: 1.5,
              borderColor: 'divider',
            }}
          />

          <Box sx={{ display: { xs: 'none', sm: 'block' }, minWidth: 0, overflow: 'hidden' }}>
            <Breadcrumbs />
          </Box>
        </Stack>

        <Stack direction="row" spacing={{ xs: 1, sm: 2 }} sx={{ alignItems: 'center', flexShrink: 0 }}>
          <IconButton
            component={Link}
            href={/^\/(ar|en|jpn|fr)(\/|$)/i.test(pathname) ? `/${currentLocale}/admin/notification` : '/admin/notification'}
            aria-label="Notifications"
            sx={{ position: 'relative', color: 'text.secondary' }}
          >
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

          <Box
            sx={{
              width: 52,
              mx: 0.5,
              flexShrink: 0,
              display: 'flex',
              justifyContent: 'center',
            }}
          >
            <Switch
              checked={mode === 'dark'}
              onChange={toggleColorMode}
              icon={<LightModeOutlinedIcon fontSize="small" />}
              checkedIcon={<DarkModeOutlinedIcon fontSize="small" />}
              slotProps={{ input: { 'aria-label': 'Toggle dark mode' } }}
              sx={(theme) => ({
                width: 44,
                height: 32,
                p: 0,
                '& .MuiSwitch-switchBase': {
                  p: 0.5,
                  transform: 'translateX(0)',
                  color: theme.palette.text.primary,
                  '&.Mui-checked': {
                    transform: 'translateX(12px)',
                    color: theme.palette.primary.contrastText,
                    '& + .MuiSwitch-track': {
                      opacity: 1,
                      backgroundColor: theme.palette.primary.dark,
                    },
                  },
                },
                '& .MuiSwitch-thumb': {
                  width: 24,
                  height: 24,
                  boxShadow: `0 0 0 1px ${theme.palette.divider}`,
                  backgroundColor: theme.palette.mode === 'dark'
                    ? theme.palette.primary.main
                    : theme.palette.background.paper,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                },
                '& .MuiSwitch-track': {
                  borderRadius: 16,
                  opacity: 1,
                  backgroundColor: theme.palette.mode === 'dark'
                    ? theme.palette.grey[700]
                    : theme.palette.grey[400],
                },
              })}
            />
          </Box>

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

          {/* Main User Dropdown Menu */}
          <Menu
            anchorEl={anchorEl}
            open={menuOpen}
            onClose={handleCloseMenu}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
            transformOrigin={{ vertical: 'top', horizontal: 'right' }}
            slotProps={{
              paper: {
                sx: { minWidth: 260, mt: 1 },
              },
            }}
          >
            {USER_MENU_ITEMS.flatMap((item) => {
              const IconComponent = item.icon;
              const entries = [];
              if (item.dividerBefore) {
                entries.push(<Divider key={`${item.id}-divider`} />);
              }
              entries.push(
                <MenuItem
                  key={item.id}
                  onClick={(e) => handleItemClick(item, e)}
                  sx={{
                    fontSize: '0.875rem',
                    py: 1,
                    px: 2,
                    display: 'flex',
                    alignItems: 'center',
                  }}
                >
                  <ListItemIcon sx={{ minWidth: 32, color: 'text.secondary' }}>
                    <IconComponent sx={{ fontSize: 20 }} />
                  </ListItemIcon>
                  <ListItemText
                    primary={
                      <Typography variant="body2" sx={{ fontSize: '0.875rem', color: 'text.primary' }}>
                        {item.label}
                      </Typography>
                    }
                  />
                  {item.hasSubmenu && (
                    <ChevronRightIcon sx={{ fontSize: 18, color: 'text.secondary', ml: 'auto' }} />
                  )}
                </MenuItem>,
              );
              return entries;
            })}
          </Menu>

          {/* Language Submenu */}
          <Menu
            anchorEl={langAnchorEl}
            open={langMenuOpen}
            onClose={() => setLangAnchorEl(null)}
            anchorOrigin={{ vertical: 'top', horizontal: 'left' }}
            transformOrigin={{ vertical: 'top', horizontal: 'right' }}
            slotProps={{
              paper: {
                sx: { minWidth: 140, ml: -0.5 },
              },
            }}
          >
            {SUPPORTED_LANGUAGES.map((lang) => {
              const isSelected = currentLocale === lang.code.toLowerCase();
              return (
                <MenuItem
                  key={lang.code}
                  onClick={() => handleLanguageChange(lang.code)}
                  selected={isSelected}
                  sx={{
                    fontSize: '0.875rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    py: 0.75,
                    px: 2,
                  }}
                >
                  <Typography variant="body2" sx={{ fontWeight: isSelected ? 600 : 400 }}>
                    {lang.label}
                  </Typography>
                  {isSelected && (
                    <CheckIcon sx={{ fontSize: 18, color: 'primary.main', ml: 1 }} />
                  )}
                </MenuItem>
              );
            })}
          </Menu>
        </Stack>
      </Box>

      {/* Change Password Dialog */}
      <ChangePasswordDialog
        open={changePasswordOpen}
        onClose={() => setChangePasswordOpen(false)}
      />

      {/* About Dialog */}
      <AboutDialog
        open={aboutOpen}
        onClose={() => setAboutOpen(false)}
      />

      {/* Logout Confirmation Dialog */}
      <LogoutConfirmDialog
        open={logoutDialogOpen}
        onClose={() => setLogoutDialogOpen(false)}
        onConfirm={handleConfirmLogout}
      />
    </>
  );
}
