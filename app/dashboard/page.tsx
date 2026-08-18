'use client';

import type { Metadata } from 'next';
import { Dashboard, DASHBOARD_METADATA } from '@/views/dashboard';

// export const metadata: Metadata = {
//   title: DASHBOARD_METADATA.title,
//   description: DASHBOARD_METADATA.description,
// };

export default function DashboardPage() {
  return <Dashboard />;
}
