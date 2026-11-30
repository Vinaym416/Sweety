import themes from './colors';
// Active theme. Switch to themes.dark to use the dark palette.
export const activeTheme = themes.light;
// Maps colors.js onto the CSS variables that Tailwind classes read
// (bg-primary, text-muted-foreground, border-border, ...).
export function buildThemeVariables(c = activeTheme) {
    return {
        background: c.background,
        foreground: c.text.primary,
        card: c.surface,
        'card-foreground': c.text.primary,
        popover: c.surface,
        'popover-foreground': c.text.primary,
        primary: c.primary,
        'primary-hover': c.primaryHover,
        'primary-soft': c.primarySoft,
        'primary-foreground': c.text.inverse,
        secondary: c.secondary,
        'secondary-hover': c.secondaryHover,
        'secondary-soft': c.secondarySoft,
        'secondary-foreground': c.text.inverse,
        muted: c.surfaceAlt,
        'muted-foreground': c.text.secondary,
        subtle: c.text.muted,
        accent: c.primarySoft,
        'accent-foreground': c.primaryHover,
        border: c.border,
        input: c.border,
        ring: c.borderFocus,
        divider: c.divider,
        destructive: c.status.error,
        'destructive-foreground': c.text.inverse,
        success: c.status.success,
        warning: c.status.warning,
        info: c.status.info,
        overlay: c.overlay,
    };
}
export function buildThemeCss(c = activeTheme) {
    const vars = Object.entries(buildThemeVariables(c))
        .map(([name, value]) => `--${name}:${value};`)
        .join('');
    return `:root{${vars}color-scheme:${c.mode};}`;
}
