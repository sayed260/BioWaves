'use client';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Image from 'next/image';
import Link from 'next/link';
import {
  DASHBOARD_CENTER_SECTIONS,
  DASHBOARD_CENTER_TITLE,
  DASHBOARD_FINGERPRINT_ICON,
} from '@/views/dashboard/constants';

const sectionPositionStyles = {
  top: {
    top: { xs: '8%', md: '30%' },
    left: '25%',
    transform: 'translateX(-50%)',
  },
  'bottom-left': {
    bottom: { xs: '18%', md: '18%' },
    left: { xs: '12%', md: '40%' },
  },
  'bottom-right': {
    bottom: { xs: '18%', md: '60%' },
    right: { xs: '12%', md: '16%' },
  },
} as const;

export default function DashboardCenter() {
  return (
    <Box
      sx={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: { xs: 240, sm: 270, md: 310, lg: 300 },
        height: { xs: 240, sm: 270, md: 310, lg: 300 },
      }}
    >
      {/* 1. Light Ice Blue Outer Ring */}
      <Box
        sx={(theme) => ({
          position: 'absolute',
          inset: 0,
          borderRadius: '60%',
          backgroundColor: theme.palette.dashboard?.centerOuterRing || '#E6EEF8',
          border: `3px solid ${theme.palette.dashboard?.centerRing || '#AEC2DA'}`,
          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.18)',
        })}
      />

      {/* 2. Central White Circle Container */}
      <Box
        sx={(theme) => ({
          position: 'absolute',
          inset: { xs: 22, sm: 26, md: 30 },
          borderRadius: '50%',
          backgroundColor: theme.palette.dashboard?.centerInner || '#FFFFFF',
          border: `3px solid ${theme.palette.dashboard?.centerRing || '#AEC2DA'}`,
          overflow: 'hidden',
        })}
      >
        {/* Divider Lines (Y-Splits) */}
        <Box
          component="svg"
          viewBox="0 0 225 225"
          sx={(theme) => ({
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            color: theme.palette.dashboard?.centerRing || '#AEC2DA',
          })}
        >
          <line x1="112.5" y1="112.5" x2="112.5" y2="18" stroke="currentColor" strokeWidth="2" />
          <line x1="112.5" y1="112.5" x2="190" y2="175" stroke="currentColor" strokeWidth="2" />
          <line x1="112.5" y1="112.5" x2="35" y2="175" stroke="currentColor" strokeWidth="2" />
        </Box>

        {/* Inner Sections: Reports, Users, Devices */}
        {DASHBOARD_CENTER_SECTIONS.map((section) => (
          <Box
            key={section.id}
            component={Link}
            href={section.href}
            sx={{
              position: 'absolute',
              textDecoration: 'none',
              ...sectionPositionStyles[section.position],
            }}
          >
            <Typography
              variant="body2"
              sx={(theme) => ({
                color: theme.palette.dashboard?.subLabelText || '#2C3E5B',
                fontWeight: 700,
                fontSize: { xs: '0.75rem', md: '0.875rem' },
                transition: 'color 0.2s ease',
                '&:hover': {
                  color: theme.palette.primary?.main || '#142944',
                },
              })}
            >
              {section.label}
            </Typography>
          </Box>
        ))}

        {/* Central Dark Blue Badge with Fingerprint Icon */}
        <Box
          sx={(theme) => ({
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: { xs: 52, sm: 60, md: 68 },
            height: { xs: 52, sm: 60, md: 68 },
            borderRadius: '50%',
            backgroundColor: theme.palette.dashboard?.fingerprintBadge || '#162C4E',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            p: 1.5,
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)',
          })}
        >
          <Image
            src={DASHBOARD_FINGERPRINT_ICON}
            alt="BioWave"
            width={40}
            height={40}
            style={{ objectFit: 'contain', width: '100%', height: '100%' }}
          />
        </Box>
      </Box>

      {/* Curved Title Text: "Identity Management" */}
      <Box
        component="svg"
        viewBox="0 0 300 150"
        sx={(theme) => ({
          position: 'absolute',
          left: '50%',
          top: { xs: 8, md: 20 },
          transform: 'translateX(-50%)',
          width: { xs: 220, sm: 250, md: 950 },
          height: { xs: 80, sm: 90, md: 180 },
          overflow: 'visible',
          color: theme.palette.dashboard?.labelText || '#1C3252',
          pointerEvents: 'none',
        })}
      >
        <defs>
          <path id="dashboard-center-curve" d="M 40,110 A 110,110 0 0,1 260,110" fill="none" />
        </defs>
        <text fill="currentColor">
          <textPath
            href="#dashboard-center-curve"
            startOffset="50%"
            textAnchor="middle"
            style={{ fontSize: 15, fontWeight: 500, letterSpacing: '0.5px' }}
          >
            {DASHBOARD_CENTER_TITLE}
          </textPath>
        </text>
      </Box>
    </Box>
  );
}