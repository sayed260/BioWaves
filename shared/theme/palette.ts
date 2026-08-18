import type { PaletteOptions } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface Palette {
    sidebar: {
      background: string;
      activeBackground: string;
      activeBorder: string;
      text: string;
      activeText: string;
      hoverBackground: string;
      divider: string;
    };
    dashboard: {
      background: string;
      orbitModuleBackground: string;
      orbitModuleBorder: string;
      orbitModuleHover: string;
      centerRing: string;
      centerOuterRing: string;  // <-- تمت الإضافة
      centerInner: string;
      fingerprintBadge: string; // <-- تمت الإضافة
      labelText: string;
      subLabelText: string;     // <-- تمت الإضافة
      particle: string;
      particleLine: string;
    };
    header: {
      background: string;
      border: string;
      breadcrumb: string;
      notificationDot: string;
    };
  }

  interface PaletteOptions {
    sidebar?: {
      background: string;
      activeBackground: string;
      activeBorder: string;
      text: string;
      activeText: string;
      hoverBackground: string;
      divider: string;
    };
    dashboard?: {
      background: string;
      orbitModuleBackground: string;
      orbitModuleBorder: string;
      orbitModuleHover: string;
      centerRing: string;
      centerOuterRing: string;  // <-- تمت الإضافة
      centerInner: string;
      fingerprintBadge: string; // <-- تمت الإضافة
      labelText: string;
      subLabelText: string;     // <-- تمت الإضافة
      particle: string;
      particleLine: string;
    };
    header?: {
      background: string;
      border: string;
      breadcrumb: string;
      notificationDot: string;
    };
  }
}

const sharedBrand = {
  primaryMain: '#193351',
  primaryLight: '#0C5F79',
  primaryDark: '#0F2438',
};

export const lightPalette: PaletteOptions = {
  mode: 'light',
  primary: {
    main: sharedBrand.primaryMain,
    light: sharedBrand.primaryLight,
    dark: sharedBrand.primaryDark,
    contrastText: '#FFFFFF',
  },
  secondary: {
    main: '#A8B5D2',
    light: '#C5CEE0',
    dark: '#7A8BA8',
    contrastText: '#193351',
  },
  background: {
    default: '#F6F7F8',
    paper: '#FFFFFF',
  },
  text: {
    primary: '#193351',
    secondary: '#5A6169',
  },
  divider: '#E4E7EB',
  sidebar: {
    background: '#F6F7F8',
    activeBackground: '#E8EEF7',
    activeBorder: '#193351',
    text: '#5A6169',
    activeText: '#193351',
    hoverBackground: '#EEF1F5',
    divider: '#E4E7EB',
  },
  dashboard: {
    // تم الدمج هنا بالألوان المطلوبة من الصورة
    background: '#142944',            // Deep Navy Background
    orbitModuleBackground: '#FFFFFF', // Outer Floating Circles
    orbitModuleBorder: '#FFFFFF',
    orbitModuleHover: '#F4F8FC',
    centerRing: '#AEC2DA',            // Divider Lines & Inner Borders
    centerOuterRing: '#E6EEF8',       // Light Ice Blue Outer Ring
    centerInner: '#FFFFFF',           // White Central Area
    fingerprintBadge: '#162C4E',      // Dark Badge around Fingerprint
    labelText: '#1C3252',             // Dark Navy Text ("Identity Management")
    subLabelText: '#2C3E5B',          // Section Links ("Reports", "Users", "Devices")
    particle: '#4A6FA5',              // من الكود القديم
    particleLine: '#2E4A73',          // من الكود القديم
  },
  header: {
    background: '#FFFFFF',
    border: '#E4E7EB',
    breadcrumb: '#5A6169',
    notificationDot: '#E53935',
  },
};

export const darkPalette: PaletteOptions = {
  mode: 'dark',
  primary: {
    main: '#6FA8C7',
    light: '#9BC4DB',
    dark: '#0C5F79',
    contrastText: '#0F2438',
  },
  secondary: {
    main: '#A8B5D2',
    light: '#C5CEE0',
    dark: '#7A8BA8',
    contrastText: '#0F2438',
  },
  background: {
    default: '#0F1724',
    paper: '#162032',
  },
  text: {
    primary: '#E8EDF5',
    secondary: '#A8B5D2',
  },
  divider: '#2A3A52',
  sidebar: {
    background: '#162032',
    activeBackground: '#1E3054',
    activeBorder: '#6FA8C7',
    text: '#A8B5D2',
    activeText: '#E8EDF5',
    hoverBackground: '#1A2740',
    divider: '#2A3A52',
  },
  dashboard: {
    background: '#0B1422',
    orbitModuleBackground: '#162032',
    orbitModuleBorder: '#3D5A8A',
    orbitModuleHover: '#1E3054',
    centerRing: '#6FA8C7',
    centerOuterRing: '#1E3054',     // لون متناسق مع الوضع المظلم
    centerInner: '#121D30',
    fingerprintBadge: '#0B1422',    // لون متناسق مع الوضع المظلم
    labelText: '#E8EDF5',
    subLabelText: '#A8B5D2',        // لون متناسق مع الوضع المظلم
    particle: '#4A6FA5',
    particleLine: '#2E4A73',
  },
  header: {
    background: '#162032',
    border: '#2A3A52',
    breadcrumb: '#A8B5D2',
    notificationDot: '#EF5350',
  },
};