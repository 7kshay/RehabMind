export const theme = {
  colors: {
    background: "#F8FAFC",
    card: "#FFFFFF",
    primary: "#2563EB",
    text: "#0F172A",
    secondary: "#64748B",
    success: "#22C55E",
    warning: "#F59E0B",
    error: "#EF4444",
  },
  radius: "1rem",
  fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif",
  spacing: {
    xs: "0.25rem",
    sm: "0.5rem",
    md: "1rem",
    lg: "1.5rem",
    xl: "2rem",
    "2xl": "3rem",
  },
  shadow: {
    soft: "0 1px 2px rgb(15 23 42 / 0.04), 0 4px 12px rgb(15 23 42 / 0.06)",
    card: "0 1px 3px rgb(15 23 42 / 0.05), 0 8px 24px rgb(15 23 42 / 0.06)",
  },
} as const

export type Theme = typeof theme
