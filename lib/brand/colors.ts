// Brand colors per Aurora brand guideline (references/2026-06-15 17.15.54.jpg).
// Single source of truth — Tailwind config and components both read from here.
export const brandColors = {
  yellow: "#FFDD00",
  red: "#FF0000",
  black: "#000000",
  white: "#FFFFFF",
} as const;

export type BrandColorName = keyof typeof brandColors;
