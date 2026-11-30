// colors.js — the single source of truth for every color in Sweety.
// Change a value here and the whole app updates (it is turned into CSS
// variables in src/constants/theme.js and used through Tailwind classes).
const palette = {
    green: {
        50: '#ECFDF5',
        100: '#D1FAE5',
        400: '#34D399',
        500: '#10B981',
        600: '#059669',
        700: '#047857',
    },
    teal: {
        400: '#2DD4BF',
        500: '#14B8A6',
        600: '#0D9488',
        700: '#0F766E',
    },
    slate: {
        50: '#F8FAFC',
        100: '#F1F5F9',
        200: '#E2E8F0',
        300: '#CBD5E1',
        400: '#94A3B8',
        500: '#64748B',
        600: '#475569',
        700: '#334155',
        800: '#1E293B',
        900: '#0F172A',
        950: '#020617',
    },
    semantic: {
        successLight: '#16A34A',
        successDark: '#4ADE80',
        warningLight: '#D97706',
        warningDark: '#FBBF24',
        errorLight: '#DC2626',
        errorDark: '#F87171',
        infoLight: '#0284C7',
        infoDark: '#38BDF8',
    },
    common: {
        white: '#FFFFFF',
        black: '#000000',
        transparent: 'transparent',
    },
};
export const lightColors = {
    mode: 'light',
    // Brand
    primary: palette.green[600],
    primaryHover: palette.green[700],
    primarySoft: palette.green[50], // Tinted backgrounds for badges / active nav
    secondary: palette.teal[600],
    secondaryHover: palette.teal[700],
    secondarySoft: '#F0FDFA',
    // Backgrounds & Surfaces
    background: palette.common.white, // Main app canvas
    surface: palette.common.white, // Cards, modals
    surfaceAlt: palette.slate[50], // Sidebar, inputs, subtle panels
    // Typography
    text: {
        primary: palette.slate[900],
        secondary: palette.slate[600],
        muted: palette.slate[400],
        inverse: palette.common.white,
    },
    // Borders & Dividers
    border: palette.slate[200],
    borderFocus: palette.green[600],
    divider: palette.slate[300],
    // Status
    status: {
        success: palette.semantic.successLight,
        warning: palette.semantic.warningLight,
        error: palette.semantic.errorLight,
        info: palette.semantic.infoLight,
    },
    overlay: 'rgba(15, 23, 42, 0.5)', // Modal backdrop
    common: palette.common,
};
export const darkColors = {
    mode: 'dark',
    primary: palette.green[500],
    primaryHover: palette.green[400],
    primarySoft: 'rgba(16, 185, 129, 0.15)',
    secondary: palette.teal[500],
    secondaryHover: palette.teal[400],
    secondarySoft: 'rgba(20, 184, 166, 0.15)',
    background: palette.slate[950],
    surface: palette.slate[900],
    surfaceAlt: palette.slate[800],
    text: {
        primary: palette.slate[50],
        secondary: palette.slate[300],
        muted: palette.slate[500],
        inverse: palette.slate[950],
    },
    border: palette.slate[800],
    borderFocus: palette.green[500],
    divider: palette.slate[700],
    status: {
        success: palette.semantic.successDark,
        warning: palette.semantic.warningDark,
        error: palette.semantic.errorDark,
        info: palette.semantic.infoDark,
    },
    overlay: 'rgba(2, 6, 23, 0.75)',
    common: palette.common,
};
export const themes = {
    light: lightColors,
    dark: darkColors,
};
export default themes;
