export interface DashboardModule {
  id: string;
  title: string;
  icon: string;
  href?: string;
  angle: number;
}

export interface DashboardCenterSection {
  id: string;
  label: string;
  href: string;
  position: 'top' | 'bottom-left' | 'bottom-right';
}

export const DASHBOARD_MODULES: DashboardModule[] = [
  {
    id: 'anpr',
    title: 'ANPR',
    icon: '/images/SVG/cctv-camera.svg',
    href: '/anpr/dashboard',
    angle: -90,
  },
  {
    id: 'time-attendance',
    title: 'Time Attendance',
    icon: '/images/SVG/timeAttendance.svg',
    href: '/attendance/dashboard',
    angle: -45,
  },
  {
    id: 'access-control',
    title: 'Access Control',
    icon: '/images/SVG/key-chain.svg',
    href: '/access/control/dashboard',
    angle: 0,
  },
  {
    id: 'payment-module',
    title: 'Payment Module',
    icon: '/images/SVG/validating-ticket.svg',
    href: '/payment/dashboard',
    angle: 45,
  },
  {
    id: 'identity-management-orbit',
    title: 'Identity Management',
    icon: '/images/SVG/palm-scanner.svg',
    href: '/identity-management/dashboard',
    angle: 90,
  },
  {
    id: 'visitor-management',
    title: 'Visitor Management',
    icon: '/images/SVG/cardVM.svg',
    href: '/visitor-management/dashboard',
    angle: 135,
  },
  {
    id: 'keyless-module',
    title: 'Keyless Module',
    icon: '/images/SVG/keyless.svg',
    href: '/keyless/dashboard',
    angle: 180,
  },
  {
    id: 'safety-deposit-box',
    title: 'Safety Deposit Box',
    icon: '/images/SVG/bank2.svg',
    href: '/identity/dashboard',
    angle: -135,
  },
];

export const DASHBOARD_CENTER_SECTIONS: DashboardCenterSection[] = [
  {
    id: 'reports',
    label: 'Reports',
    href: '/identity-management/reports',
    position: 'top',
  },
  {
    id: 'users',
    label: 'Users',
    href: '/identity-management/users',
    position: 'bottom-right',
  },
  {
    id: 'devices',
    label: 'Devices',
    href: '/identity-management/devices',
    position: 'bottom-left',
  },
];

export const DASHBOARD_CENTER_TITLE = 'Identity Management';
export const DASHBOARD_FINGERPRINT_ICON = '/images/SVG/biowaveIcon.svg';

export const DASHBOARD_METADATA = {
  title: 'BioWave Portal - Main Dashboard',
  description: 'BioWave identity and access management dashboard',
};
