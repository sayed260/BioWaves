'use client';

import Box from '@mui/material/Box';
import OrbitModule from '@/views/dashboard/components/OrbitModule';
import { DASHBOARD_MODULES } from '@/views/dashboard/constants';

interface DashboardOrbitProps {
  radius?: number;
}

export default function DashboardOrbit({ radius = 230 }: DashboardOrbitProps) {
  return (
    <Box
      sx={{
        position: 'relative',
        width: '100%',
        maxWidth: { xs: 360, sm: 520, md: 680, lg: 760 },
        aspectRatio: '1 / 1',
        mx: 'auto',
        '@keyframes orbit-spin': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        '@keyframes orbit-counter-spin': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(-360deg)' },
        },
      }}
    >

      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          animation: 'orbit-spin 75s linear infinite',
          transformOrigin: 'center center',
        }}
      >
        {DASHBOARD_MODULES.map((module) => {
          const radians = (module.angle * Math.PI) / 180;
          const x = Math.cos(radians) * radius;
          const y = Math.sin(radians) * radius;

          return (
            <Box
              key={module.id}
              sx={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: {
                  xs: `translate(calc(-50% + ${x * 0.62}px), calc(-50% + ${y * 0.62}px))`,
                  sm: `translate(calc(-50% + ${x * 0.78}px), calc(-50% + ${y * 0.78}px))`,
                  md: `translate(calc(-50% + ${x * 1.32}px), calc(-50% + ${y * 1.32}px))`,
                  lg: `translate(calc(-50% + ${x*1.5}px), calc(-50% + ${y*1.5}px))`,
                },
                filter: 'drop-shadow(0 10px 18px rgba(0,0,0,0.22))',
              }}
            >
        {/* تطبيق الدوران العكسي للحفاظ على اتجاه الأيقونة والنص لأعلى */}
              <Box
                sx={{
                  animation: 'orbit-counter-spin 75s linear infinite', // 👈 نفس مدة الدوران بالعكس
                  transformOrigin: 'center center',
                }}
              >
                <OrbitModule title={module.title} icon={module.icon} href={module.href} />
              </Box>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}
