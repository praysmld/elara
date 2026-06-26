// Shared style tokens for inline component styles.
// Fonts resolve to the next/font CSS variables set in layout.tsx.

export const fontDisplay = "var(--font-display), Georgia, serif";
export const fontBody = "var(--font-body), system-ui, sans-serif";

export const color = {
  bg: "#F8F6F2",
  ink: "#1A1714",
  stone: "#9E8572",
  stoneHover: "#8A7260",
  linen: "#EDE8E0",
  champagne: "#C9A97A",
  dark: "#120F0D",
  error: "#9E1A1A",
} as const;
