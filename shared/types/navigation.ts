import type { ReactNode } from 'react';

export type SidebarIconType = 'material' | 'image';

export interface SidebarNavItem {
  id: string;
  label: string;
  href?: string;
  iconType?: SidebarIconType;
  icon?: string;
  materialIcon?: string;
  children?: SidebarNavItem[];
}

export interface HeaderUserMenuItem {
  id: string;
  label: string;
  icon?: ReactNode;
  href?: string;
  dividerBefore?: boolean;
}
