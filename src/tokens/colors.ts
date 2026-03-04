/** Core color palette for OPEN/ design system */
export const colors = {
  background: "#0B0B0C",
  foreground: "#FFFFFF",
  muted: "#9CA3AF",
  dim: "#4B5563",
  accent: "#6B7A90",
  border: "rgba(255, 255, 255, 0.1)",

  /** Status colors */
  status: {
    live: { border: "rgba(16, 185, 129, 0.5)", text: "#34D399" },
    beta: { border: "rgba(245, 158, 11, 0.5)", text: "#FBBF24" },
    dev: { border: "#374151", text: "#6B7280" },
  },

  /** Semantic colors */
  success: "#10B981",
  warning: "#F59E0B",
} as const;
