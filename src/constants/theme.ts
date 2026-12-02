import palette from './colors.json';

/** Brand palette, shared with tailwind.config.js. Mirrors the web app's theme.js. */
export const colors = palette;

/** Web equivalent: GRADIENT_PRIMARY. */
export const primaryGradient = [palette.primary.DEFAULT, palette.primary.light] as const;
