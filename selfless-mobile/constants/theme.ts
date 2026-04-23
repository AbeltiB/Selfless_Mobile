export const Colors = {
  primary: '#1A5C38',
  primaryLight: '#2A7A4E',
  primaryDark: '#0F3B23',
  primaryMuted: '#EAF2EC',

  gold: '#C8A435',
  goldLight: '#F0DFA0',
  goldMuted: '#FBF5E0',

  red: '#D64535',
  redMuted: '#FDECEA',

  background: '#F7F5F0',
  surface: '#FFFFFF',
  surfaceElevated: '#FDFCF9',

  ink: '#1A1A2E',
  inkSecondary: '#4A4A6A',
  inkTertiary: '#9090A8',
  inkDisabled: '#C5C5D5',

  border: '#E8E4DC',
  borderLight: '#F0EDE8',

  success: '#1A5C38',
  warning: '#C8A435',
  error: '#D64535',

  white: '#FFFFFF',
  black: '#000000',

  overlay: 'rgba(26, 26, 46, 0.5)',
  overlayLight: 'rgba(26, 26, 46, 0.15)',
} as const;

export const Typography = {
  // Display — Playfair feel via Plus Jakarta Bold
  display: {
    fontSize: 36,
    fontFamily: 'PlusJakartaSans_800ExtraBold',
    lineHeight: 42,
    letterSpacing: -0.5,
  },
  heading1: {
    fontSize: 28,
    fontFamily: 'PlusJakartaSans_700Bold',
    lineHeight: 34,
    letterSpacing: -0.3,
  },
  heading2: {
    fontSize: 22,
    fontFamily: 'PlusJakartaSans_700Bold',
    lineHeight: 28,
    letterSpacing: -0.2,
  },
  heading3: {
    fontSize: 18,
    fontFamily: 'PlusJakartaSans_600SemiBold',
    lineHeight: 24,
  },
  body: {
    fontSize: 15,
    fontFamily: 'PlusJakartaSans_400Regular',
    lineHeight: 22,
  },
  bodyMedium: {
    fontSize: 15,
    fontFamily: 'PlusJakartaSans_500Medium',
    lineHeight: 22,
  },
  caption: {
    fontSize: 12,
    fontFamily: 'PlusJakartaSans_400Regular',
    lineHeight: 16,
    letterSpacing: 0.2,
  },
  captionBold: {
    fontSize: 12,
    fontFamily: 'PlusJakartaSans_600SemiBold',
    lineHeight: 16,
    letterSpacing: 0.4,
  },
  label: {
    fontSize: 13,
    fontFamily: 'PlusJakartaSans_500Medium',
    lineHeight: 18,
    letterSpacing: 0.1,
  },
} as const;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 20,
  xl: 24,
  '2xl': 32,
  '3xl': 40,
  '4xl': 48,
  '5xl': 64,
} as const;

export const Radius = {
  sm: 6,
  md: 10,
  lg: 16,
  xl: 20,
  '2xl': 28,
  full: 9999,
} as const;

export const Shadows = {
  sm: {
    shadowColor: Colors.ink,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  md: {
    shadowColor: Colors.ink,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  lg: {
    shadowColor: Colors.ink,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 24,
    elevation: 8,
  },
  gold: {
    shadowColor: Colors.gold,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  green: {
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 6,
  },
} as const;