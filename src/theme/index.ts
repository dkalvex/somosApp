import { MD3DarkTheme, configureFonts } from 'react-native-paper';
import { colors } from './colors';

// Font families: replace 'System' with 'Kiona' / 'Garet' once
// the .ttf/.otf files are added to assets/fonts/ and linked.
const HEADING_FONT = 'System';  // → 'Kiona'
const BODY_FONT = 'System';     // → 'Garet'

const fontConfig = {
  displayLarge: { fontFamily: HEADING_FONT, fontWeight: '400' as const },
  displayMedium: { fontFamily: HEADING_FONT, fontWeight: '400' as const },
  displaySmall: { fontFamily: HEADING_FONT, fontWeight: '400' as const },
  headlineLarge: { fontFamily: HEADING_FONT, fontWeight: '400' as const },
  headlineMedium: { fontFamily: HEADING_FONT, fontWeight: '400' as const },
  headlineSmall: { fontFamily: HEADING_FONT, fontWeight: '400' as const },
  titleLarge: { fontFamily: HEADING_FONT, fontWeight: '600' as const },
  titleMedium: { fontFamily: HEADING_FONT, fontWeight: '600' as const },
  titleSmall: { fontFamily: HEADING_FONT, fontWeight: '500' as const },
  bodyLarge: { fontFamily: BODY_FONT, fontWeight: '400' as const },
  bodyMedium: { fontFamily: BODY_FONT, fontWeight: '400' as const },
  bodySmall: { fontFamily: BODY_FONT, fontWeight: '400' as const },
  labelLarge: { fontFamily: BODY_FONT, fontWeight: '500' as const },
  labelMedium: { fontFamily: BODY_FONT, fontWeight: '500' as const },
  labelSmall: { fontFamily: BODY_FONT, fontWeight: '500' as const },
};

export const theme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    primary: colors.cream,
    primaryContainer: colors.secondary,
    secondary: colors.secondary,
    secondaryContainer: colors.secondaryLight,
    tertiary: colors.accent,
    background: colors.background,
    surface: colors.surface,
    surfaceVariant: colors.surfaceVariant,
    error: colors.error,
    onPrimary: colors.background,
    onSecondary: colors.cream,
    onBackground: colors.text,
    onSurface: colors.text,
    onSurfaceVariant: colors.textSecondary,
    outline: colors.border,
  },
  fonts: configureFonts({ config: fontConfig }),
};

export type AppTheme = typeof theme;
export { colors } from './colors';
export { spacing, borderRadius } from './spacing';
