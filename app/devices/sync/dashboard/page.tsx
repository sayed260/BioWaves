'use client';

import { useState } from 'react';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import FilterListIcon from '@mui/icons-material/FilterList';
import RefreshIcon from '@mui/icons-material/Refresh';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import StatCard from '@/shared/components/dashboard/StatCard';

type TimeWindow = '24h' | '7d' | '30d';

export default function SyncDashboardPage() {
  const [timeWindow, setTimeWindow] = useState<TimeWindow>('7d');

  return (
    <Container maxWidth="xl" sx={{ py: 3 }}>
      {/* Header */}
      <Box sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
        <Typography variant="h4" component="h1" sx={{ fontWeight: 700 }}>
          Sync Dashboard
        </Typography>
        <InfoOutlinedIcon sx={{ fontSize: 24, color: 'text.secondary' }} />
        <Chip label="3" size="small" color="error" sx={{ fontWeight: 600 }} />
      </Box>

      {/* Alert */}
      <Alert severity="warning" sx={{ mb: 3 }}>
        Some devices or sync actions need your attention. Check the lists below.
      </Alert>

      {/* Time Window Selection */}
      <Card sx={{ mb: 3, borderRadius: 2 }}>
        <CardContent sx={{ p: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
            <Typography variant="body2" sx={{ fontWeight: 600, mr: 2 }}>
              Time Window:
            </Typography>
            {[
              { value: '24h' as TimeWindow, label: 'Last 24 hours' },
              { value: '7d' as TimeWindow, label: 'Last 7 days' },
              { value: '30d' as TimeWindow, label: 'Last 30 days' },
            ].map((option) => (
              <Button
                key={option.value}
                variant={timeWindow === option.value ? 'contained' : 'outlined'}
                size="small"
                onClick={() => setTimeWindow(option.value)}
              >
                {option.label}
              </Button>
            ))}
          </Box>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <Box sx={{ mb: 3, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
        <Button variant="outlined" startIcon={<FileDownloadIcon />} size="small">
          Export to Excel
        </Button>
        <Button variant="outlined" startIcon={<FileDownloadIcon />} size="small">
          Export to PDF
        </Button>
        <Button variant="outlined" startIcon={<FilterListIcon />} size="small">
          Filter
        </Button>
        <Button variant="outlined" startIcon={<RefreshIcon />} size="small">
          Refresh
        </Button>
        <Button variant="outlined" startIcon={<RestartAltIcon />} size="small">
          Reset
        </Button>
      </Box>

      {/* Statistics Cards */}
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)', lg: 'repeat(4, 1fr)' }, gap: 2 }}>
        <StatCard
          title="Devices in Sync"
          value="2 / 3"
          subtitle="67% of tracked devices"
          progress={67}
          color="success"
        />
        <StatCard
          title="Devices Needing Attention"
          value="0"
          subtitle="Failed, out of date or waiting for a full resync"
          color="warning"
        />
        <StatCard
          title="Waiting to Reach Devices"
          value="2"
          subtitle="Oldest waiting action: 12d 2h"
          color="info"
        />
        <StatCard
          title="Failed Actions"
          value="1"
          subtitle="These will not retry on their own"
          color="error"
        />
        <StatCard
          title="Emergency Revokes Pending"
          value="2"
          subtitle="Access removals still on the way"
          color="error"
        />
        <StatCard
          title="Synced in This Window"
          value="0"
          subtitle="Success rate: 0%"
          color="success"
        />
        <StatCard
          title="Never Synced"
          value="9"
          subtitle="Sync capable devices with no sync yet"
          color="warning"
        />
      </Box>
    </Container>
  );
}
