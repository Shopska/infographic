export const PRODUCERS_HORIZONTAL_CANVAS = { width: 1920, height: 1080 } as const;

/**
 * Geometry for the producers/horizontal template (1920x1080 — presentation
 * slide). Mirrors producers.config.ts but laid out for a wide canvas:
 * logo/headline/subheadline stack vertically in the left column, and the
 * metric grid fills the right side. See references/Дизайн без назви.pdf.
 */
export const producersHorizontalLayout = {
  canvas: PRODUCERS_HORIZONTAL_CANVAS,
  yellowPanel: {
    // Anchors trace the right edge of the left yellow panel, top to bottom —
    // see buildLeftYellowCirclePanelPath in lib/templates/circlePanel.ts.
    // Symmetric: top/bottom widths match and the peak sits at y 0.5.
    anchors: [
      { y: 0, width: 690 },
      { y: 0.5, width: 980 },
      { y: 1, width: 690 },
    ],
  },
  logo: { top: 64, left: 64, height: 84 },
  headline: {
    left: 64,
    top: 430,
    fontSize: 34,
    lineHeight: 1.25,
    maxWidth: 460,
  },
  subheadline: {
    left: 64,
    top: 760,
    fontSize: 30,
    maxWidth: 460,
  },
  metricsGrid: {
    left: 1060,
    top: 140,
    right: 64,
    columnGap: 90,
    rowGap: 170,
  },
  metricBlock: {
    valueFontSize: 58,
    labelFontSize: 25,
    labelLineHeight: 1.4,
    labelMaxWidth: 320,
    iconSize: 50,
    iconGap: 14,
    valueLabelGap: 18,
  },
} as const;
