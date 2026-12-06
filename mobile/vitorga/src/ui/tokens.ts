import type { TextStyle } from 'react-native';

export const colors = {
  background: '#EEEDE7',
  surface: '#FFFFFF',
  text: '#161C22',
  textMuted: '#616569',
  separator: '#E8E8E9',
  primary: '#1F5F8B',
  primarySoft: '#E4ECF1',
  onPrimary: '#FFFFFF',
  alert: '#C8482F',
  // Le rouge d'alerte du design n'atteint que 4,05:1 sur le fond : ce ton plus foncé
  // garde le texte au niveau WCAG AA (4,5:1) sur le fond, les cartes et alertSoft.
  alertText: '#B4412A',
  alertSoft: '#F8E7E4',
} as const;

export type ColorToken = keyof typeof colors;

const fontFamily = 'Figtree';

export const typography = {
  display: { fontFamily, fontSize: 38, lineHeight: 42, fontWeight: '800', letterSpacing: -0.76 },
  title: { fontFamily, fontSize: 32, lineHeight: 38, fontWeight: '800', letterSpacing: -0.64 },
  titleSmall: { fontFamily, fontSize: 28, lineHeight: 34, fontWeight: '800', letterSpacing: -0.56 },
  stat: { fontFamily, fontSize: 26, lineHeight: 30, fontWeight: '800' },
  section: { fontFamily, fontSize: 20, lineHeight: 26, fontWeight: '700' },
  headline: { fontFamily, fontSize: 18, lineHeight: 24, fontWeight: '700' },
  button: { fontFamily, fontSize: 17, lineHeight: 22, fontWeight: '700' },
  bodyStrong: { fontFamily, fontSize: 17, lineHeight: 22, fontWeight: '600' },
  bodyLarge: { fontFamily, fontSize: 17, lineHeight: 22, fontWeight: '400' },
  bodyEmphasis: { fontFamily, fontSize: 16, lineHeight: 22, fontWeight: '600' },
  body: { fontFamily, fontSize: 16, lineHeight: 22, fontWeight: '400' },
  caption: { fontFamily, fontSize: 14, lineHeight: 18, fontWeight: '600' },
  tabLabel: { fontFamily, fontSize: 14, lineHeight: 18, fontWeight: '500' },
  tabLabelActive: { fontFamily, fontSize: 14, lineHeight: 18, fontWeight: '700' },
} as const satisfies Record<string, TextStyle>;

export type TypographyVariant = keyof typeof typography;

export const spacing = {
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
} as const;

export const radius = {
  sm: 14,
  md: 16,
  lg: 20,
  tabBar: 26,
  pill: 999,
} as const;

export const sizes = {
  touchTarget: 48,
  button: 56,
  input: 54,
  tabBar: 72,
  tabIndicatorWidth: 52,
  tabIndicatorHeight: 30,
  icon: 22,
  iconSmall: 16,
  statusIndicator: 26,
  progressBar: 8,
} as const;

export const shadows = {
  floating: '0 8px 28px rgba(0, 0, 0, 0.14)',
} as const;

export const pressedOpacity = 0.7;
export const disabledOpacity = 0.5;
