/**
 * Design tokens synchronized with UI.md (Design System).
 * Note: Fixed missing `#` prefixes from UI.md lines 25-26 (#646464, #3A3A3A).
 */
export const colors = {
  brand: {
    light: '#FF4757',
    normal: '#FF2E43',
    dark: '#CC1C2E',
  },
  background: {
    primary: '#000000',
    secondary: '#121212',
    tertiary: '#1E1E1E',
  },
  text: {
    primary: '#FFFFFF',
    secondary: '#A0A0A0',
    tertiary: '#646464',
    disabled: '#3A3A3A',
  },
  border: {
    light: '#2A2A2A',
    medium: '#333333',
    dark: '#3D3D3D',
  },
  accent: {
    success: '#00C853',
    warning: '#FFAB00',
    error: '#FF3D00',
    info: '#2979FF',
  },
} as const;

export const spacing = {
  xs: 4,
  s: 8,
  m: 16,
  l: 24,
  xl: 32,
  xxl: 48,
} as const;

export const radius = {
  xs: 4,
  s: 8,
  m: 12,
  l: 16,
  xl: 24,
  full: 9999,
} as const;

export const typography = {
  fontSize: {
    h1: 32,
    h2: 24,
    h3: 20,
    bodyLarge: 16,
    body: 14,
    bodySmall: 12,
    caption: 11,
  },
  fontWeight: {
    light: '300',
    regular: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  },
} as const;

export const breakpoints = {
  mobileMax: 767,
  tabletMin: 768,
  desktopMin: 1025,
} as const;

export const NAV_TABS = [
  { key: 'home', label: 'Trang chủ', webPath: '/', mobileRoute: 'index' },
  { key: 'discover', label: 'Khám phá', webPath: '/discover', mobileRoute: 'discover' },
  { key: 'upload', label: 'Tải lên', webPath: '/upload', mobileRoute: 'upload' },
  { key: 'inbox', label: 'Hộp thư', webPath: '/inbox', mobileRoute: 'inbox' },
  { key: 'profile', label: 'Hồ sơ', webPath: '/profile', mobileRoute: 'profile' },
] as const;
