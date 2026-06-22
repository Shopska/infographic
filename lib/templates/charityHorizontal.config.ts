export const CHARITY_HORIZONTAL_CANVAS = { width: 1920, height: 1080 } as const;

/**
 * Geometry for the charity/horizontal template (1920x1080). Left column
 * holds logo + headline + the two headline stats (matches
 * references/ЗВІТ ЗА ПЕРШИЙ КВАРТАЛ 2026 РОКУ.pdf); right side holds the
 * project list header + 2-column (5+4) list.
 */
export const charityHorizontalLayout = {
  canvas: CHARITY_HORIZONTAL_CANVAS,
  yellowPanel: {
    // Unlike the other templates, this panel can't span the full canvas
    // height symmetrically: headlineStats (top: 560, a metric) sits in the
    // same left column as the logo/headline, so the panel must collapse to
    // 0 width well above that — it tapers to a point at y 0.42 (≈454px),
    // clearing logo + headline (bottom ≈373px) with margin to spare.
    anchors: [
      { y: 0, width: 480 },
      { y: 0.28, width: 520 },
      { y: 0.42, width: 0 },
    ],
  },
  logo: { top: 48, left: 48, height: 76 },
  headline: {
    left: 48,
    top: 300,
    fontSize: 30,
    lineHeight: 1.22,
    maxWidth: 420,
  },
  headlineStats: {
    top: 560,
    left: 48,
    right: 1180,
    columnGap: 56,
    iconSize: 60,
    iconGap: 14,
    numberFontSize: 40,
    unitFontSize: 18,
    descFontSize: 18,
    descLineHeight: 1.35,
    descMaxWidth: 380,
    rowGap: 10,
  },
  projectsHeader: { top: 100, left: 820, right: 48, fontSize: 28 },
  projectsList: {
    top: 170,
    left: 820,
    right: 48,
    columnGap: 90,
    rowGap: 52,
    logoHeight: 34,
    logoMaxWidth: 160,
    amountFontSize: 30,
    unitFontSize: 17,
    descFontSize: 16,
    descLineHeight: 1.35,
    descMaxWidth: 300,
  },
} as const;
