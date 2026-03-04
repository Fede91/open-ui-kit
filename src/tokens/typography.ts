/** Typography tokens for OPEN/ design system */
export const typography = {
  fontFamily: {
    sans: ["Inter", "sans-serif"],
    mono: ["JetBrains Mono", "monospace"],
  },

  fontSize: {
    xs: "0.75rem",
    sm: "0.875rem",
    base: "1rem",
    lg: "1.125rem",
    xl: "1.25rem",
    "2xl": "1.5rem",
    "4xl": "2.25rem",
    "6xl": "3.75rem",
  },

  fontWeight: {
    light: "300",
    normal: "400",
    medium: "500",
  },

  tracking: {
    normal: "0",
    wide: "0.025em",
    wider: "0.05em",
    widest: "0.1em",
    label: "0.2em",
  },
} as const;
