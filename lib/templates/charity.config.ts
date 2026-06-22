export const CHARITY_VERTICAL_CANVAS = { width: 1080, height: 1350 } as const;

/**
 * Geometry for the charity/vertical template (1080x1350). Structurally like
 * producers/vertical (logo + headline at top) but with an extra "headline
 * stats" row (82 / 832 млн грн), and a 2-column (5+4) project list instead
 * of a 2x2 metric grid. See references/Підтримка українських виробників.png
 * (the actual charity reference despite its filename — see project memory).
 */
export const charityVerticalLayout = {
  canvas: CHARITY_VERTICAL_CANVAS,
  yellowPanel: {
    // Symmetric (left/right heights match, peak dead-center at peakX 0.5) —
    // see buildYellowCirclePanelPath in lib/templates/circlePanel.ts. Sized
    // to clear only the logo/headline — must stay above headlineStats
    // (top: 240), which counts as a metric, not title.
    leftHeight: 170,
    peakHeight: 210,
    peakX: 0.5,
    rightHeight: 170,
  },
  logo: { top: 48, left: 48, height: 76 },
  headline: {
    top: 54,
    right: 48,
    fontSize: 30,
    lineHeight: 1.22,
    maxWidth: 420,
  },
  headlineStats: {
    top: 240,
    left: 48,
    right: 48,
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
  projectsHeader: { top: 540, left: 48, right: 48, fontSize: 28 },
  projectsList: {
    top: 600,
    left: 48,
    right: 48,
    columnGap: 56,
    rowGap: 40,
    logoHeight: 34,
    logoMaxWidth: 160,
    amountFontSize: 30,
    unitFontSize: 17,
    descFontSize: 16,
    descLineHeight: 1.35,
    descMaxWidth: 280,
  },
} as const;
