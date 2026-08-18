import PageWrapper from '@/shared/components/layout/PageWrapper';

interface LayoutProps {
  children: React.ReactNode;
}

export default function DashboardRouteLayout({ children }: LayoutProps) {
  return <PageWrapper disablePadding>{children}</PageWrapper>;
}
