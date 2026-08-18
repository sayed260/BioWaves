'use client';

import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Collapse from '@mui/material/Collapse';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Image from 'next/image';
import { useEffect, useMemo, useState } from 'react';
import SidebarItem from '@/shared/components/layout/SidebarItem';
import type { SidebarNavItem } from '@/shared/types/navigation';

interface SidebarGroupProps {
  item: SidebarNavItem;
  depth?: number;
  isActive: boolean;
  onNavigate?: () => void;
}

function MaterialIcon({ name }: { name: string }) {
  return (
    <span
      className="material-symbols-outlined"
      style={{
        fontSize: 22,
        lineHeight: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {name}
    </span>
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

export default function SidebarGroup({ item, depth = 0, isActive, onNavigate }: SidebarGroupProps) {
  const [open, setOpen] = useState(isActive);

  // If this group becomes active via navigation, ensure it expands
  useEffect(() => {
    if (isActive) {
      setOpen(true);
    }
  }, [isActive]);

  const hasChildren = useMemo(() => Boolean(item.children?.length), [item.children]);

  if (!hasChildren) {
    return null;
  }

  return (
    <>
      <ListItemButton
        onClick={() => setOpen((prev) => !prev)}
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
          borderLeft: isActive && depth === 0 ? `3px solid ${theme.palette.sidebar.activeBorder}` : '3px solid transparent',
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
        {open ? <ExpandLessIcon fontSize="small" /> : <ExpandMoreIcon fontSize="small" />}
      </ListItemButton>

      <Collapse in={open} timeout="auto" unmountOnExit>
        <List disablePadding component="nav">
          {item.children?.map((child) => (
            <SidebarItem
              key={child.id}
              item={child}
              depth={depth + 1}
              onNavigate={onNavigate}
            />
          ))}
        </List>
      </Collapse>
    </>
  );
}
