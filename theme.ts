
// theme.ts
import { ThemeMode } from './types';

export interface ProjectThemeShadows {
  xs: string;
  sm: string;
  md: string;
  lg: string;
  xl: string;
  '2xl': string;
}
export interface ProjectThemeColors {
  name: string;
  primary: string;
  onPrimary: string;
  primaryContainer: string;
  onPrimaryContainer: string;

  secondary: string;
  onSecondary: string;
  secondaryContainer: string;
  onSecondaryContainer: string;

  tertiary: string;
  onTertiary: string;
  tertiaryContainer: string;
  onTertiaryContainer: string;

  glassBg: string;
  glassBorder: string;
  glassTextPrimary: string;
  glassTextSecondary: string;
  glassTextMuted: string;
  glassHeadingColor: string;

  surface: string;
  onSurface: string;
  surfaceDim: string;
  surfaceBright: string;
  surfaceContainerLowest: string;
  surfaceContainerLow: string;
  surfaceContainer: string;
  surfaceContainerHigh: string;
  surfaceContainerHighest: string;

  surfaceVariant: string;
  onSurfaceVariant: string;

  background: string;
  onBackground: string;

  outline: string;
  outlineVariant: string;

  headingColor: string;
  textColorPrimary: string;
  textColorSecondary: string;
  textColorMuted: string;

  tagBackground: string;
  tagText: string;

  ctaGradientFrom: string;
  ctaGradientTo: string;
  ctaTextColor: string;

  imagePlaceholderBackground: string;
  imagePlaceholderIconColor: string;
  imageBorderColor: string;
  bulletPointColor: string;

  quoteBackgroundColor: string;
  quoteBorderColor: string;
  quoteTextColor: string;

  shadows: ProjectThemeShadows;
  pixelShadowSm: string;
  pixelShadowMd: string;
  pixelShadowLg: string;
  pixelShadowXl: string;
  pixelBorderWidth: string;
}

const defaultShadows: ProjectThemeShadows = {
  xs: 'shadow-[0_1px_2px_0_rgba(0,0,0,0.03)]',
  sm: 'shadow-[0_2px_4px_-1px_rgba(0,0,0,0.04),_0_1px_2px_-1px_rgba(0,0,0,0.03)]',
  md: 'shadow-[0_4px_8px_-2px_rgba(0,0,0,0.05),_0_2px_4px_-2px_rgba(0,0,0,0.04)]',
  lg: 'shadow-[0_10px_15px_-3px_rgba(0,0,0,0.06),_0_4px_6px_-4px_rgba(0,0,0,0.05)]',
  xl: 'shadow-[0_20px_25px_-5px_rgba(0,0,0,0.07),_0_8px_10px_-6px_rgba(0,0,0,0.06)]',
  '2xl': 'shadow-[0_25px_50px_-12px_rgba(0,0,0,0.1)]',
};

const pixelShadows = {
  sm: '4px 4px 0px 0px rgba(0,0,0,1)',
  md: '8px 8px 0px 0px rgba(0,0,0,1)',
  lg: '12px 12px 0px 0px rgba(0,0,0,1)',
  xl: '16px 16px 0px 0px rgba(0,0,0,1)',
};

const lightPageBackground = '#F8F9FA';
const darkTextPrimary = '#212529';
const darkTextSecondary = '#495057';
const darkTextMuted = '#6C757D';
const darkHeading = '#212529';

const lightGlassBg = 'rgba(255, 255, 255, 0.65)';
const lightGlassBorder = 'rgba(255, 255, 255, 0.3)';
const subtleDarkGlassBorder = 'rgba(0, 0, 0, 0.05)';

const textOnLightGlassPrimary = '#1F2937';
const textOnLightGlassSecondary = '#4B5563';
const textOnLightGlassMuted = '#6B7280';
const headingOnLightGlass = '#374151';

export const defaultLightTheme: ProjectThemeColors = {
  name: 'Default Light Theme',
  primary: '#0D9488', // Teal
  onPrimary: '#FFFFFF',
  primaryContainer: '#CCFBF1',
  onPrimaryContainer: '#134E4A',
  secondary: '#2563EB', // Blue
  onSecondary: '#FFFFFF',
  secondaryContainer: '#DBEAFE',
  onSecondaryContainer: '#1E40AF',
  tertiary: '#475569',
  onTertiary: '#FFFFFF',
  tertiaryContainer: '#F1F5F9',
  onTertiaryContainer: '#1E293B',
  glassBg: lightGlassBg,
  glassBorder: lightGlassBorder,
  glassTextPrimary: textOnLightGlassPrimary,
  glassTextSecondary: textOnLightGlassSecondary,
  glassTextMuted: textOnLightGlassMuted,
  glassHeadingColor: headingOnLightGlass,
  surface: '#FFFFFF',
  onSurface: darkTextPrimary,
  surfaceDim: '#F7FAFC',
  surfaceBright: '#FFFFFF',
  surfaceContainerLowest: '#FFFFFF',
  surfaceContainerLow: '#F7FAFC',
  surfaceContainer: '#EDF2F7',
  surfaceContainerHigh: '#E2E8F0',
  surfaceContainerHighest: '#CBD5E0',
  surfaceVariant: '#E2E8F0',
  onSurfaceVariant: darkTextPrimary,
  background: lightPageBackground,
  onBackground: darkTextPrimary,
  outline: '#A0AEC0',
  outlineVariant: '#CBD5E0',
  headingColor: darkHeading,
  textColorPrimary: darkTextPrimary,
  textColorSecondary: darkTextSecondary,
  textColorMuted: darkTextMuted,
  tagBackground: '#E2E8F0',
  tagText: '#4A5568',
  ctaGradientFrom: '#4A5568',
  ctaGradientTo: '#2D3748',
  ctaTextColor: '#FFFFFF',
  imagePlaceholderBackground: 'rgba(255, 255, 255, 0.4)',
  imagePlaceholderIconColor: textOnLightGlassMuted,
  imageBorderColor: subtleDarkGlassBorder,
  bulletPointColor: '#4A5568',
  quoteBackgroundColor: 'rgba(255, 255, 255, 0.5)',
  quoteBorderColor: '#4A5568',
  quoteTextColor: textOnLightGlassSecondary,
  shadows: defaultShadows,
  pixelShadowSm: pixelShadows.sm,
  pixelShadowMd: pixelShadows.md,
  pixelShadowLg: pixelShadows.lg,
  pixelShadowXl: pixelShadows.xl,
  pixelBorderWidth: '4px',
};

export const defaultDarkTheme: ProjectThemeColors = {
  ...defaultLightTheme,
  name: 'Default Dark Theme',
  primary: '#5EEAD4', // Teal 300
  onPrimary: '#042F2E',
  background: '#0F172A', // Slate 950
  onBackground: '#F1F5F9',
  surface: '#1E293B',
  onSurface: '#F1F5F9',
  glassBg: 'rgba(15, 23, 42, 0.8)',
};

const indihoodTheme: ProjectThemeColors = {
  ...defaultLightTheme,
  name: 'Indihood Theme',
  primary: '#854D0E', // Brown
  onPrimary: '#FFFFFF',
  primaryContainer: '#FEF9C3',
  onPrimaryContainer: '#422006',
};

const swiggyTheme: ProjectThemeColors = {
  ...defaultLightTheme,
  name: 'Swiggy Theme',
  primary: '#EA580C', // Orange
  onPrimary: '#FFFFFF',
  primaryContainer: '#FFEDD5',
  onPrimaryContainer: '#7C2D12',
};

const flipkartTheme: ProjectThemeColors = {
  ...defaultLightTheme,
  name: 'Flipkart Theme',
  primary: '#2563EB', // Blue
  onPrimary: '#FFFFFF',
  primaryContainer: '#DBEAFE',
  onPrimaryContainer: '#1E40AF',
};

const uberTheme: ProjectThemeColors = {
  ...defaultLightTheme,
  name: 'Uber Theme',
  primary: '#1F2937', // Gray/Black
  onPrimary: '#FFFFFF',
  primaryContainer: '#F3F4F6',
  onPrimaryContainer: '#111827',
};

const foresiteTheme: ProjectThemeColors = {
  ...defaultLightTheme,
  name: 'Foresite Theme',
  primary: '#0D9488', // Teal
  onPrimary: '#FFFFFF',
};

const aiInvestingTheme: ProjectThemeColors = {
  ...defaultLightTheme,
  name: 'AI Investing Theme',
  primary: '#0891B2', // Cyan
  onPrimary: '#FFFFFF',
};

export const getThemeByClientId = (clientId?: string, themeMode: ThemeMode = 'light'): ProjectThemeColors => {
  let theme = defaultLightTheme;
  const id = clientId?.toLowerCase().trim();
  if (id === 'indihood') theme = indihoodTheme;
  else if (id === 'swiggy') theme = swiggyTheme;
  else if (id === 'flipkart' || id === 'flipkart & axis bank') theme = flipkartTheme;
  else if (id === 'uber') theme = uberTheme;
  else if (id === 'foresite') theme = foresiteTheme;
  else if (id === 'foresite (powered research)') theme = aiInvestingTheme;

  if (themeMode === 'dark') {
    return { ...theme, background: '#0F172A', onBackground: '#F1F5F9', surface: '#1E293B', onSurface: '#F1F5F9' };
  }
  return theme;
};

export const getThemeByProjectId = (projectId: string, themeMode: ThemeMode = 'light'): ProjectThemeColors => {
  if (projectId.includes('indihood')) return getThemeByClientId('indihood', themeMode);
  if (projectId.includes('swiggy')) return getThemeByClientId('swiggy', themeMode);
  if (projectId.includes('flipkart')) return getThemeByClientId('flipkart', themeMode);
  if (projectId.includes('uber')) return getThemeByClientId('uber', themeMode);
  if (projectId.includes('foresite')) return getThemeByClientId('foresite', themeMode);
  if (projectId.includes('ai-investing')) return getThemeByClientId('foresite (powered research)', themeMode);
  return themeMode === 'light' ? defaultLightTheme : defaultDarkTheme;
};

export const defaultSelectionBg = defaultLightTheme.primary;
export const defaultSelectionText = defaultLightTheme.onPrimary;
export const defaultTheme = defaultLightTheme;
