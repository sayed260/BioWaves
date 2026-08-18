'use client';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Image from 'next/image';
import Link from 'next/link';

interface OrbitModuleProps {
  title: string;
  icon: string;
  href?: string;
}

export default function OrbitModule({ title, icon, href = '#' }: OrbitModuleProps) {
  const content = (
    <Box
      sx={(theme) => ({
        width: { xs: 88, sm: 100, md: 118, lg: 130 },
        height: { xs: 88, sm: 100, md: 118, lg: 130 },
        borderRadius: '50%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 1,
        px: 1,
        textAlign: 'center',
        backgroundColor: theme.palette.dashboard.orbitModuleBackground,
        border: `2px solid ${theme.palette.dashboard.orbitModuleBorder}`,
        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.25)',
        transition: 'transform 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease',
        cursor: 'pointer',
        '&:hover': {
          transform: 'scale(1.04)',
          backgroundColor: theme.palette.dashboard.orbitModuleHover,
          boxShadow: '0 12px 28px rgba(0, 0, 0, 0.32)',
        },
      })}
    >
      <Image
        src={icon}
        alt=""
        width={42}
        height={42}
        style={{
          width: 'auto',
          height: 'auto',
          maxWidth: 42,
          maxHeight: 42,
          objectFit: 'contain',
        }}
      />
      <Typography
        variant="caption"
        sx={(theme) => ({
          color: theme.palette.dashboard.labelText,
          fontWeight: 600,
          lineHeight: 1.2,
          fontSize: { xs: '0.65rem', sm: '0.7rem', md: '0.75rem' },
        })}
      >
        {title}
      </Typography>
    </Box>
  );

  return (
    <Box
      component={Link}
      href={href}
      sx={{
        textDecoration: 'none',
        display: 'block',
      }}
    >
      {content}
    </Box>
  );
}
