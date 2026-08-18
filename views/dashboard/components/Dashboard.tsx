'use client';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import DashboardBackground from '@/views/dashboard/components/DashboardBackground';
import DashboardCenter from '@/views/dashboard/components/DashboardCenter';
import DashboardOrbit from '@/views/dashboard/components/DashboardOrbit';
import OrbitModule from '@/views/dashboard/components/OrbitModule';
import { DASHBOARD_MODULES } from '@/views/dashboard/constants';

export default function Dashboard() {
  return (
    <Box
      sx={{
        position: 'relative',
        flex: 1,
        minHeight: { xs: 'calc(100vh - 56px)', md: 'calc(100vh - 56px)' },
        overflow: 'hidden',
      }}
    >
      <DashboardBackground />

      <Box
        sx={{
          position: 'relative',
          zIndex: 1,
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          px: { xs: 1.5, sm: 2, md: 3 },
          py: { xs: 2, md: 3 },
        }}
      >
        <Box
          sx={{
            display: { xs: 'none', md: 'block' },
            width: '100%',
            maxWidth: 920,
          }}
        >
          <Box sx={{ position: 'relative', width: '100%', minHeight: 640 }}>
            <DashboardOrbit />
            <DashboardCenter />
          </Box>
        </Box>

        <Stack
          spacing={2}
          sx={{
            display: { xs: 'flex', md: 'none' },
            width: '100%',
            maxWidth: 480,
            py: 1,
          }}
        >
          <Typography
            variant="h5"
            sx={(theme) => ({
              color: theme.palette.dashboard.labelText,
              textAlign: 'center',
              fontWeight: 600,
            })}
          >
            Identity Management
          </Typography>

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
              gap: 1.5,
            }}
          >
            {DASHBOARD_MODULES.map((module) => (
              <Box key={module.id} sx={{ display: 'flex', justifyContent: 'center' }}>
                <OrbitModule title={module.title} icon={module.icon} href={module.href} />
              </Box>
            ))}
          </Box>

          <Stack direction="row" spacing={2} sx={{ justifyContent: 'center', flexWrap: 'wrap', gap: 2 }}>
            <Typography
              component="a"
              href="/all/logs"
              variant="body2"
              sx={(theme) => ({
                color: theme.palette.dashboard.labelText,
                textDecoration: 'none',
                fontWeight: 600,
              })}
            >
              Reports
            </Typography>
            <Typography
              component="a"
              href="/users"
              variant="body2"
              sx={(theme) => ({
                color: theme.palette.dashboard.labelText,
                textDecoration: 'none',
                fontWeight: 600,
              })}
            >
              Users
            </Typography>
            <Typography
              component="a"
              href="/devices"
              variant="body2"
              sx={(theme) => ({
                color: theme.palette.dashboard.labelText,
                textDecoration: 'none',
                fontWeight: 600,
              })}
            >
              Devices
            </Typography>
          </Stack>
        </Stack>
      </Box>
    </Box>
  );
}

