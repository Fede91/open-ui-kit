import { colors } from "../tokens/colors";

/** Dark terminal theme — default OPEN/ theme */
export const darkTerminal = {
  name: "dark-terminal",
  cssVars: {
    "--ui-background": colors.background,
    "--ui-foreground": colors.foreground,
    "--ui-muted": colors.muted,
    "--ui-dim": colors.dim,
    "--ui-accent": colors.accent,
    "--ui-border": colors.border,
  },
} as const;

export type Theme = typeof darkTerminal;
