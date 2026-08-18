import DashboardLayout from '@/shared/components/layout/DashboardLayout';
import PageWrapper from '@/shared/components/layout/PageWrapper';

interface LayoutProps {
  children: React.ReactNode;
}

export default function DashboardRouteLayout({ children }: LayoutProps) {
  return (
    <DashboardLayout breadcrumb="home">
      <PageWrapper disablePadding>{children}</PageWrapper>
    </DashboardLayout>
  );
}
