'use client';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useMemo } from 'react';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items?: BreadcrumbItem[];
}

const BREADCRUMB_MAP: Record<string, string> = {
  dashboard: 'Main Dashboard',
  devices: 'Devices',
  users: 'Users',
  attendance: 'Attendance',
  access: 'Access Control',
  identify: 'Identification System',
  payment: 'Payment',
  identity: 'Safety Deposit Boxes',
  sis: 'SIS',
  all: 'All Activities',
  enrollment: 'Enrollment Activity',
  verification: 'Verification Activity',
  sync: 'Sync Dashboard',
  boards: 'Boards Activity',
  remote: 'Remote Work Verification',
  error: 'Error Log',
  unAuth: 'Un Auth Log',
  blocked: 'Blocked Users',
  event: 'Event Activities',
  anpr: 'ANPR',
  'identity-management': 'Identity Management',
  keyless: 'Keyless Module',
  'visitor-management': 'Visitor Management',
  map: 'Devices Map',
  'floor-plan': 'Floor Plan',
  sites: 'Sites',
  visitors: 'Visitor Information',
  logs: 'Logs',
  report: 'Report',
  activities: 'Activities',
  reports: 'Reports',
  students: 'Students',
  system: 'System',
  control: 'Control',
  work: 'Work',
  Log: 'Log',
  notification: 'Notifications',
  notifications: 'Notifications',
  settings: 'Settings',
  keys: 'Keys Configuration',
  clients: 'Clients Management',
  sub: 'Sub Admin',
  admins: 'Admins',
  license: 'License',
  integrations: 'Integrations',
};

function formatSegmentLabel(segment: string): string {
  if (BREADCRUMB_MAP[segment]) {
    return BREADCRUMB_MAP[segment];
  }
  // Title case & replace dashes
  return segment
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export default function Breadcrumbs({ items }: BreadcrumbsProps) {
  const pathname = usePathname();

  const currentLocale = useMemo(() => {
    const match = pathname.match(/^\/(ar|en|jpn|fr)(\/|$)/i);
    return match ? match[1].toLowerCase() : null;
  }, [pathname]);

  const breadcrumbs = useMemo<BreadcrumbItem[]>(() => {
    if (items && items.length > 0) {
      return items;
    }

    const segments = pathname.split('/').filter(Boolean);
    const effectiveSegments = ['ar', 'en', 'jpn', 'fr'].includes(segments[0]?.toLowerCase())
      ? segments.slice(1)
      : segments;

    const homeUrl = currentLocale ? `/${currentLocale}/dashboard` : '/dashboard';

    // If root or dashboard
    if (effectiveSegments.length === 0 || (effectiveSegments.length === 1 && effectiveSegments[0] === 'dashboard')) {
      return [
        { label: 'Home', href: homeUrl },
        { label: 'Dashboard' },
      ];
    }

    const result: BreadcrumbItem[] = [{ label: 'Home', href: homeUrl }];
    let accumulatedPath = currentLocale ? `/${currentLocale}` : '';

    effectiveSegments.forEach((seg, index) => {
      accumulatedPath += `/${seg}`;
      const isLast = index === effectiveSegments.length - 1;
      result.push({
        label: formatSegmentLabel(seg),
        href: isLast ? undefined : accumulatedPath,
      });
    });

    return result;
  }, [items, pathname, currentLocale]);

  return (
    <Stack
      direction="row"
      spacing={1}
      sx={{
        alignItems: 'center',
        minWidth: 0,
        flexWrap: 'nowrap',
        overflow: 'hidden',
      }}
    >
      {breadcrumbs.map((crumb, index) => {
        const isLast = index === breadcrumbs.length - 1;

        return (
          <Stack
            key={`${crumb.label}-${index}`}
            direction="row"
            spacing={1}
            sx={{ alignItems: 'center', minWidth: 0 }}
          >
            {isLast ? (
              // Active / Last Breadcrumb Item with border box badge
              <Box
                sx={(theme) => ({
                  border: `1px solid ${theme.palette.divider}`,
                  borderRadius: '4px',
                  px: 1.25,
                  py: 0.35,
                  backgroundColor: 'background.paper',
                  display: 'inline-flex',
                  alignItems: 'center',
                })}
              >
                <Typography
                  variant="body2"
                  noWrap
                  sx={(theme) => ({
                    fontSize: '0.85rem',
                    fontWeight: 500,
                    color: theme.palette.text.primary,
                  })}
                >
                  {crumb.label}
                </Typography>
              </Box>
            ) : crumb.href ? (
              // Clickable Parent Breadcrumb Item
              <Typography
                component={Link}
                href={crumb.href}
                variant="body2"
                noWrap
                sx={(theme) => ({
                  fontSize: '0.85rem',
                  fontWeight: 500,
                  color: theme.palette.header.breadcrumb,
                  textDecoration: 'none',
                  transition: 'color 0.15s ease',
                  '&:hover': {
                    color: theme.palette.primary.main,
                    textDecoration: 'underline',
                  },
                })}
              >
                {crumb.label}
              </Typography>
            ) : (
              // Non-clickable intermediate text
              <Typography
                variant="body2"
                noWrap
                sx={(theme) => ({
                  fontSize: '0.85rem',
                  fontWeight: 500,
                  color: theme.palette.header.breadcrumb,
                })}
              >
                {crumb.label}
              </Typography>
            )}

            {/* Separator */}
            {!isLast && (
              <Typography
                variant="body2"
                sx={{
                  color: 'text.secondary',
                  fontSize: '0.8rem',
                  userSelect: 'none',
                  opacity: 0.6,
                }}
              >
                &gt;
              </Typography>
            )}
          </Stack>
        );
      })}
    </Stack>
  );
}
