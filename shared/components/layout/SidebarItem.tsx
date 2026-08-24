'use client';

import Box from '@mui/material/Box';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useMemo } from 'react';
import SidebarGroup from '@/shared/components/layout/SidebarGroup';
import type { SidebarNavItem } from '@/shared/types/navigation';

interface SidebarItemProps {
  item: SidebarNavItem;
  depth?: number;
  onNavigate?: () => void;
}

function MaterialIcon({ name }: { name: string }) {
  return (
    <Box
      component="span"
      className="material-symbols-outlined"
      sx={{
        fontSize: 22,
        lineHeight: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {name}
    </Box>
  );
}

function SidebarIcon({ item }: { item: SidebarNavItem }) {
  if (item.iconType === 'image' && item.icon) {
    return (
      <Image
        src={item.icon}
        alt=""
        width={22}
        height={22}
        style={{ objectFit: 'contain' }}
      />
    );
  }

  if (item.materialIcon) {
    return <MaterialIcon name={item.materialIcon} />;
  }

  return null;
}

function isItemActive(item: SidebarNavItem, pathname: string): boolean {
  const cleanPathname = pathname.replace(/^\/(ar|en|jpn|fr)(\/|$)/i, '/').replace(/\/$/, '') || '/';
  const itemHref = item.href ? item.href.replace(/\/$/, '') || '/' : undefined;

  if (itemHref && (pathname === item.href || cleanPathname === itemHref)) {
    return true;
  }

  return item.children?.some((child) => isItemActive(child, pathname)) ?? false;
}

export default function SidebarItem({ item, depth = 0, onNavigate }: SidebarItemProps) {
  const pathname = usePathname();
  const hasChildren = Boolean(item.children?.length);
  const isActive = useMemo(() => isItemActive(item, pathname), [item, pathname]);

  const targetHref = useMemo(() => {
    if (!item.href) return '#';
    const match = pathname.match(/^\/(ar|en|jpn|fr)(\/|$)/i);
    return match ? `/${match[1].toLowerCase()}${item.href}` : item.href;
  }, [item.href, pathname]);

  if (hasChildren) {
    return <SidebarGroup item={item} depth={depth} isActive={isActive} onNavigate={onNavigate} />;
  }

  return (
    <ListItemButton
      component={Link}
      href={targetHref}
      selected={isActive}
      onClick={onNavigate}
      sx={(theme) => ({
        pl: depth === 0 ? 2 : 3 + depth * 1.5,
        pr: 2,
        py: 1,
        mb: 0.25,
        borderRadius: 1,
        minHeight: 44,
        display: 'flex',
        alignItems: 'center',
        color: isActive ? theme.palette.sidebar.activeText : theme.palette.sidebar.text,
        backgroundColor: isActive ? theme.palette.sidebar.activeBackground : 'transparent',
        borderLeft:
          isActive && depth === 0 ? `3px solid ${theme.palette.sidebar.activeBorder}` : '3px solid transparent',
        '&.Mui-selected': {
          backgroundColor: theme.palette.sidebar.activeBackground,
          '&:hover': {
            backgroundColor: theme.palette.sidebar.activeBackground,
          },
        },
        '&:hover': {
          backgroundColor: theme.palette.sidebar.hoverBackground,
        },
      })}
    >
      <ListItemIcon
        sx={{
          minWidth: 36,
          color: 'inherit',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <SidebarIcon item={item} />
      </ListItemIcon>
      <ListItemText
        primary={item.label}
        sx={{
          my: 0,
          minWidth: 0,
          '& .MuiTypography-root': {
            fontSize: '0.875rem',
            fontWeight: isActive ? 600 : 400,
            lineHeight: 1.25,
            letterSpacing: '0.01em',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          },
        }}
      />
    </ListItemButton>
  );
}
