'use client';

import Box from '@mui/material/Box';
import ParticleCanvas from '@/views/auth/components/ParticleCanvas';

interface DashboardBackgroundProps {
  particleCount?: number;
}

export default function DashboardBackground({ particleCount }: DashboardBackgroundProps) {
  return (
    <Box
      sx={(theme) => ({
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        backgroundColor: theme.palette.dashboard.background,
        zIndex: 0,
        pointerEvents: 'none',
      })}
    >
      <ParticleCanvas particleCount={particleCount} />
    </Box>
  );
}
