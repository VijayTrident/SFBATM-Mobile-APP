import palette from "./colors.json";

/** Brand palette, shared with tailwind.config.js. Mirrors the web app's theme.js. */
export const colors = palette;

/** Web equivalent: GRADIENT_PRIMARY. */
export const primaryGradient = [
  palette.primary.DEFAULT,
  palette.primary.light,
];

/** Rich, premium maroon gradient for small accent surfaces (icon buttons, badges). Use white content on it. */
export const premiumGradient = [
  palette.primary.dark,
  palette.primary.DEFAULT,
  palette.primary.light,
];

/** Soft brand gradient for light cards (pale pink → white); use dark `ink` text on it. */
export const tintGradient = [palette.primary.tint, palette.surface];

export const recentGradient = [palette.background, palette.surface];
