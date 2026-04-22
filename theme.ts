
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
  // Core M3-ish roles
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

  // Glassmorphism specific
  glassBg: string;
  glassBorder: string;
  glassTextPrimary: string; // For text ON glass cards
  glassTextSecondary: string; // For text ON glass cards
  glassTextMuted: string; // For text ON glass cards
  glassHeadingColor: string; // For headings ON glass cards

  // Standard surface/background for non-glass elements or page background fallback
  surface: string; // General purpose surface
  onSurface: string; // Text on general surface
  surfaceDim: string;
  surfaceBright: string;
  surfaceContainerLowest: string;
  surfaceContainerLow: string;
  surfaceContainer: string;
  surfaceContainerHigh: string;
  surfaceContainerHighest: string;

  surfaceVariant: string;
  onSurfaceVariant: string;

  background: string; // Page background
  onBackground: string; // Default text on page background

  outline: string;
  outlineVariant: string;

  // Specific for portfolio (potentially for non-glass text)
  headingColor: string; // For titles NOT on glass cards (e.g. Hero, Section main titles)
  textColorPrimary: string; // For primary text NOT on glass cards
  textColorSecondary: string; // For secondary text NOT on glass cards
  textColorMuted: string; // For muted text NOT on glass cards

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
  quoteTextColor: string; // Text color for quotes on glass

  shadows: ProjectThemeShadows;
  // Pixel Specific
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

// --- LIGHT THEME DEFINITIONS ---

const lightPageBackground = '#F8F9FA'; // Tailwind gray-50
const darkTextPrimary = '#212529';   // Tailwind gray-900
const darkTextSecondary = '#495057'; // Tailwind gray-700
const darkTextMuted = '#6C757D';     // Tailwind gray-600
const darkHeading = '#212529';  // Tailwind gray-900 for headings on page

const lightGlassBg = 'rgba(255, 255, 255, 0.65)';
const lightGlassBorder = 'rgba(255, 255, 255, 0.3)';
const subtleDarkGlassBorder = 'rgba(0, 0, 0, 0.05)';

const textOnLightGlassPrimary = '#1F2937'; // Tailwind gray-800
const textOnLightGlassSecondary = '#4B5563'; // Tailwind gray-600
const textOnLightGlassMuted = '#6B7280'; // Tailwind gray-500
const headingOnLightGlass = '#374151'; // Tailwind gray-700

export const defaultLightTheme: ProjectThemeColors = {
  name: 'Default Light Theme',
  primary: '#4285F4', // Google Blue
  onPrimary: '#FFFFFF',
  primaryContainer: '#D2E3FC',
  onPrimaryContainer: '#174EA6',

  secondary: '#FF4081', // Pink accent
  onSecondary: '#FFFFFF',
  secondaryContainer: '#FCE4EC',
  onSecondaryContainer: '#C2185B',

  tertiary: '#A0AEC0', // Light Slate Gray (Tailwind gray-400)
  onTertiary: '#2D3748',
  tertiaryContainer: '#E2E8F0', // Tailwind slate-200
  onTertiaryContainer: '#2D3748',

  glassBg: lightGlassBg,
  glassBorder: lightGlassBorder,
  glassTextPrimary: textOnLightGlassPrimary,
  glassTextSecondary: textOnLightGlassSecondary,
  glassTextMuted: textOnLightGlassMuted,
  glassHeadingColor: headingOnLightGlass,

  surface: '#FFFFFF',
  onSurface: darkTextPrimary,
  surfaceDim: '#F7FAFC', // Tailwind gray-50
  surfaceBright: '#FFFFFF',
  surfaceContainerLowest: '#FFFFFF',
  surfaceContainerLow: '#F7FAFC', // Tailwind gray-50
  surfaceContainer: '#EDF2F7',    // Tailwind gray-100
  surfaceContainerHigh: '#E2E8F0', // Tailwind gray-200
  surfaceContainerHighest: '#CBD5E0', // Tailwind gray-300

  surfaceVariant: '#E2E8F0', // Tailwind gray-200
  onSurfaceVariant: darkTextPrimary,

  background: lightPageBackground,
  onBackground: darkTextPrimary,

  outline: '#A0AEC0', // Light Slate (Tailwind gray-400)
  outlineVariant: '#CBD5E0', // Lighter Slate (Tailwind gray-300)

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

// --- DARK THEME DEFINITIONS ---
// Based on Tailwind CSS v3 Slate palette for a monochrome "black" theme
export const defaultDarkTheme: ProjectThemeColors = {
  name: 'Default Dark Theme',
  primary: '#94a3b8', // slate-400 (Light gray accent)
  onPrimary: '#0f172a', // slate-900 (Dark text on light gray accent)
  primaryContainer: '#1e293b', // slate-800 (Darker container)
  onPrimaryContainer: '#e2e8f0', // slate-200 (Light text on dark container)

  secondary: '#64748b', // slate-500 (Medium gray accent)
  onSecondary: '#FFFFFF', // White text on medium gray
  secondaryContainer: '#334155', // slate-700 (Dark gray container - used for skills chips)
  onSecondaryContainer: '#e2e8f0', // slate-200 (Light text on skill chips)

  tertiary: '#475569', // slate-600 (Another gray accent)
  onTertiary: '#FFFFFF', // White text
  tertiaryContainer: '#1e293b', // slate-800
  onTertiaryContainer: '#e2e8f0', // slate-200

  glassBg: 'rgba(15, 23, 42, 0.70)', // slate-900 with 70% opacity (darker, blacker glass)
  glassBorder: 'rgba(51, 65, 85, 0.5)', // slate-700 with 50% opacity
  glassTextPrimary: '#e2e8f0', // slate-200
  glassTextSecondary: '#94a3b8', // slate-400
  glassTextMuted: '#64748b', // slate-500
  glassHeadingColor: '#cbd5e1', // slate-300 (Slightly lighter heading on glass)

  surface: '#1e293b', // slate-800
  onSurface: '#e2e8f0', // slate-200
  surfaceDim: '#0f172a', // slate-900 (very dark)
  surfaceBright: '#334155', // slate-700
  surfaceContainerLowest: '#0f172a', // slate-900
  surfaceContainerLow: '#1e293b', // slate-800
  surfaceContainer: '#334155', // slate-700
  surfaceContainerHigh: '#475569', // slate-600
  surfaceContainerHighest: '#64748b', // slate-500

  surfaceVariant: '#334155', // slate-700
  onSurfaceVariant: '#cbd5e1', // slate-300

  background: '#0f172a', // slate-900 (Page background - very dark)
  onBackground: '#e2e8f0', // slate-200 (Default text on page)

  outline: '#475569', // slate-600
  outlineVariant: '#334155', // slate-700 (Softer outlines)

  headingColor: '#e2e8f0', // slate-200 (For page headings not on glass)
  textColorPrimary: '#cbd5e1', // slate-300 (For page text not on glass)
  textColorSecondary: '#94a3b8', // slate-400
  textColorMuted: '#64748b', // slate-500

  tagBackground: '#1e293b', // slate-800 (Uses primaryContainer logic effectively)
  tagText: '#e2e8f0', // slate-200 (Uses onPrimaryContainer logic)

  ctaGradientFrom: '#94a3b8', // slate-400
  ctaGradientTo: '#64748b', // slate-500
  ctaTextColor: '#0f172a', // slate-900

  imagePlaceholderBackground: 'rgba(51, 65, 85, 0.5)', // slate-700 with opacity
  imagePlaceholderIconColor: '#94a3b8', // slate-400
  imageBorderColor: 'rgba(71, 85, 105, 0.3)', // slate-600 with opacity
  bulletPointColor: '#94a3b8', // slate-400 (primary accent)

  quoteBackgroundColor: 'rgba(30, 41, 59, 0.6)', // slate-800 with opacity
  quoteBorderColor: '#94a3b8', // slate-400 (primary accent)
  quoteTextColor: '#cbd5e1', // slate-300

  shadows: defaultShadows,
  pixelShadowSm: pixelShadows.sm,
  pixelShadowMd: pixelShadows.md,
  pixelShadowLg: pixelShadows.lg,
  pixelShadowXl: pixelShadows.xl,
  pixelBorderWidth: '4px',
};


// --- BRAND THEMES (Light Mode Definitions) ---
// These define the light mode appearance and unique brand accents.
// Dark mode will merge these accents onto defaultDarkTheme.

const indihoodLightTheme: ProjectThemeColors = {
  ...defaultLightTheme,
  name: 'Indihood Theme',
  primary: '#8D6E63', // brown-400
  onPrimary: '#FFFFFF',
  primaryContainer: '#D7CCC8', // brown-100
  onPrimaryContainer: '#5D4037', // brown-700
  secondary: '#BCAAA4', // brown-200
  onSecondary: '#3E2723', // brown-900
  secondaryContainer: '#EFEBE9', // brown-50
  onSecondaryContainer: '#5D4037', // brown-700
  tagBackground: '#8D6E63',
  tagText: '#FFFFFF',
  bulletPointColor: '#8D6E63',
  ctaGradientFrom: '#8D6E63',
  ctaGradientTo: '#795548', // brown-500
  quoteBorderColor: '#8D6E63',
};

const flipkartLightTheme: ProjectThemeColors = {
  ...defaultLightTheme,
  name: 'Flipkart Theme',
  primary: '#2874F0',
  onPrimary: '#FFFFFF',
  primaryContainer: '#D1E3FF',
  onPrimaryContainer: '#0C3C83',
  secondary: '#FFC200',
  onSecondary: '#000000',
  secondaryContainer: '#FFF3CC',
  onSecondaryContainer: '#5A4400',
  tagBackground: '#2874F0',
  tagText: '#FFFFFF',
  bulletPointColor: '#2874F0',
  ctaGradientFrom: '#2874F0',
  ctaGradientTo: '#1A5FCE',
  quoteBorderColor: '#2874F0',
};

const uberLightTheme: ProjectThemeColors = {
  ...defaultLightTheme,
  name: 'Uber Theme',
  primary: '#000000', // Black
  onPrimary: '#FFFFFF', // White
  primaryContainer: '#D1D1D1', // Light Gray
  onPrimaryContainer: '#000000', // Black
  secondary: '#333333', // Dark Gray
  onSecondary: '#FFFFFF', // White
  secondaryContainer: '#E0E0E0', // Very Light Gray
  onSecondaryContainer: '#000000', // Black
  tagBackground: '#000000',
  tagText: '#FFFFFF',
  bulletPointColor: '#000000',
  ctaGradientFrom: '#222222',
  ctaGradientTo: '#000000',
  quoteBorderColor: '#000000',
};

const swiggyLightTheme: ProjectThemeColors = {
  ...defaultLightTheme,
  name: 'Swiggy Theme',
  primary: '#F97F29',
  onPrimary: '#FFFFFF',
  primaryContainer: '#FFEEDB',
  onPrimaryContainer: '#8B420B',
  secondary: '#E07015',
  onSecondary: '#FFFFFF',
  secondaryContainer: '#FADFC5',
  onSecondaryContainer: '#8B420B',
  tagBackground: '#F97F29',
  tagText: '#FFFFFF',
  bulletPointColor: '#F97F29',
  ctaGradientFrom: '#F97F29',
  ctaGradientTo: '#E07015',
  quoteBorderColor: '#F97F29',
};

const googleLightTheme: ProjectThemeColors = {
  ...defaultLightTheme,
  name: 'Google Theme',
  primary: '#1A73E8',
  onPrimary: '#FFFFFF',
  primaryContainer: '#D1E3FF',
  onPrimaryContainer: '#0C3C83',
  secondary: '#34A853',
  onSecondary: '#FFFFFF',
  secondaryContainer: '#D0EFD7',
  onSecondaryContainer: '#134A23',
  tagBackground: '#1A73E8',
  tagText: '#FFFFFF',
  bulletPointColor: '#1A73E8',
  ctaGradientFrom: '#1A73E8',
  ctaGradientTo: '#0D5EC6',
  quoteBorderColor: '#1A73E8',
};

const foresiteLightTheme: ProjectThemeColors = {
  ...defaultLightTheme,
  name: 'Foresite Theme',
  primary: '#6366F1', // Indigo-500
  onPrimary: '#FFFFFF',
  primaryContainer: '#EEF2FF', // Indigo-50
  onPrimaryContainer: '#3730A3', // Indigo-800
  secondary: '#10B981', // Emerald-500
  onSecondary: '#FFFFFF',
  secondaryContainer: '#ECFDF5',
  onSecondaryContainer: '#065F46',
  tagBackground: '#6366F1',
  tagText: '#FFFFFF',
  bulletPointColor: '#6366F1',
  ctaGradientFrom: '#6366F1',
  ctaGradientTo: '#4F46E5',
  quoteBorderColor: '#6366F1',
};

const aiInvestingLightTheme: ProjectThemeColors = {
  ...defaultLightTheme,
  name: 'AI Investing Theme',
  primary: '#0D9488', // Teal-600
  onPrimary: '#FFFFFF',
  primaryContainer: '#CCFBF1', // Teal-50
  onPrimaryContainer: '#134E4A', // Teal-900
  secondary: '#0F766E', // Teal-700
  onSecondary: '#FFFFFF',
  secondaryContainer: '#F0FDFA',
  onSecondaryContainer: '#042F2E',
  tagBackground: '#0D9488',
  tagText: '#FFFFFF',
  bulletPointColor: '#0D9488',
  ctaGradientFrom: '#0D9488',
  ctaGradientTo: '#0F766E',
  quoteBorderColor: '#0D9488',
};


// Helper to get the light theme definition for a brand
const getBrandLightTheme = (clientId?: string): ProjectThemeColors => {
  switch (clientId?.toLowerCase().trim()) {
    case 'indihood': return indihoodLightTheme;
    case 'flipkart & axis bank':
    case 'flipkart': return flipkartLightTheme;
    case 'uber': return uberLightTheme;
    case 'swiggy': return swiggyLightTheme;
    case 'google (search product team)':
    case 'google': return googleLightTheme;
    case 'foresite': return foresiteLightTheme;
    case 'ai-investing': return aiInvestingLightTheme;
    default: return defaultLightTheme;
  }
};


// --- THEME GETTERS ---

export const getThemeByClientId = (clientId?: string, themeMode: ThemeMode = 'light'): ProjectThemeColors => {
  const brandLight = getBrandLightTheme(clientId);

  if (themeMode === 'dark') {
    // Special handling for Indihood in dark mode
    if (clientId?.toLowerCase().trim() === 'indihood') {
      return {
        ...defaultDarkTheme, 
        name: `${brandLight.name} (Dark)`,
        primary: brandLight.primary, 
        onPrimary: brandLight.onPrimary, 
        primaryContainer: '#5D4037', 
        onPrimaryContainer: '#D7CCC8', 
        secondary: '#A1887F', 
        onSecondary: '#FFFFFF', 
        secondaryContainer: '#4E342E', 
        onSecondaryContainer: '#D7CCC8', 
        tertiary: defaultDarkTheme.tertiary, 
        onTertiary: defaultDarkTheme.onTertiary,
        tertiaryContainer: defaultDarkTheme.tertiaryContainer,
        onTertiaryContainer: defaultDarkTheme.onTertiaryContainer,
        tagBackground: brandLight.primary,
        tagText: brandLight.onPrimary,
        bulletPointColor: brandLight.primary,
        ctaGradientFrom: brandLight.ctaGradientFrom,
        ctaGradientTo: brandLight.ctaGradientTo,
        ctaTextColor: brandLight.ctaTextColor,
        quoteBorderColor: brandLight.primary,
      };
    }

    // Special handling for Uber in dark mode for visibility
    if (clientId?.toLowerCase().trim() === 'uber') {
      return {
        ...defaultDarkTheme,
        name: `${brandLight.name} (Dark)`,
        primary: defaultDarkTheme.onBackground, // Use a light color like page text (e.g., slate-200) for "View Project"
        onPrimary: defaultDarkTheme.background, // Dark text if primary were a background (e.g., for buttons)
        
        // Use default dark theme's neutral containers for Uber in dark mode instead of light gray ones
        primaryContainer: defaultDarkTheme.primaryContainer,
        onPrimaryContainer: defaultDarkTheme.onPrimaryContainer,
        secondary: defaultDarkTheme.secondary, // Keep other accents neutral or define them
        onSecondary: defaultDarkTheme.onSecondary,
        secondaryContainer: defaultDarkTheme.secondaryContainer,
        onSecondaryContainer: defaultDarkTheme.onSecondaryContainer,
        
        tagBackground: defaultDarkTheme.primaryContainer, // Use neutral dark tags
        tagText: defaultDarkTheme.onPrimaryContainer,
        
        bulletPointColor: defaultDarkTheme.onBackground, // Match primary override for consistency
        ctaGradientFrom: defaultDarkTheme.ctaGradientFrom,
        ctaGradientTo: defaultDarkTheme.ctaGradientTo,
        ctaTextColor: defaultDarkTheme.ctaTextColor,
        quoteBorderColor: defaultDarkTheme.onBackground,
      };
    }

    // Default merging logic for other brands in dark mode
    return {
      ...defaultDarkTheme,
      name: `${brandLight.name} (Dark)`,
      primary: brandLight.primary,
      onPrimary: brandLight.onPrimary,
      primaryContainer: brandLight.primaryContainer, 
      onPrimaryContainer: brandLight.onPrimaryContainer,
      secondary: brandLight.secondary,
      onSecondary: brandLight.onSecondary,
      secondaryContainer: brandLight.secondaryContainer, 
      onSecondaryContainer: brandLight.onSecondaryContainer,
      tertiary: brandLight.tertiary || defaultDarkTheme.tertiary, 
      onTertiary: brandLight.onTertiary || defaultDarkTheme.onTertiary,
      tertiaryContainer: brandLight.tertiaryContainer || defaultDarkTheme.tertiaryContainer,
      onTertiaryContainer: brandLight.onTertiaryContainer || defaultDarkTheme.onTertiaryContainer,
      tagBackground: brandLight.primary, 
      tagText: brandLight.onPrimary,
      bulletPointColor: brandLight.primary,
      ctaGradientFrom: brandLight.ctaGradientFrom, 
      ctaGradientTo: brandLight.ctaGradientTo,
      ctaTextColor: brandLight.ctaTextColor,
      quoteBorderColor: brandLight.primary,
    };
  }
  return brandLight; // Light mode
};

export const getThemeByProjectId = (projectId: string, themeMode: ThemeMode = 'light'): ProjectThemeColors => {
   // Direct mapping first
   if (projectId === "project-indihood-saas-ux" || projectId === "project-avanti-banking") return getThemeByClientId("indihood", themeMode);
   if (projectId === "project-flipkart-credit-card" || projectId === "project-flipkart-fintech") return getThemeByClientId("flipkart", themeMode);
   if (projectId === "project-uber-pool-diary-study") return getThemeByClientId("uber", themeMode);
   if (projectId === "project-swiggy-hf-users" || projectId === "project-india-next-swiggy") return getThemeByClientId("swiggy", themeMode);
   if (projectId === "project-google-search-genz") return getThemeByClientId("google", themeMode);
   if (projectId === "project-foresite-command-center") return getThemeByClientId("foresite", themeMode);
   if (projectId === "project-ai-investing-report") return getThemeByClientId("ai-investing", themeMode);

   // Fallback client mapping (should ideally not be needed if direct mapping is comprehensive)
   const projectClientMapping: {[key: string]: string | undefined} = {
     "project-indihood-saas-ux": "indihood",
     "project-flipkart-credit-card": "flipkart",
     "project-uber-pool-diary-study": "uber",
     "project-swiggy-hf-users": "swiggy",
   };
   const client = projectClientMapping[projectId];
   return getThemeByClientId(client, themeMode); // Returns default light/dark if client is undefined
};

export const defaultSelectionBg = defaultLightTheme.primary;
export const defaultSelectionText = defaultLightTheme.onPrimary;
export const defaultTheme = defaultLightTheme; // Export defaultLightTheme as defaultTheme for backward compatibility if needed initially
