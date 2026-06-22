import type { ProducersMetrics } from "@/types/report";
import { formatMetricValue } from "@/lib/format";

export const PRODUCERS_VERTICAL_CANVAS = { width: 1080, height: 1350 } as const;

/**
 * All geometry for the producers/vertical template lives here so the
 * component reads named values instead of scattering pixel numbers through
 * JSX. Tune these against the reference (references/Tewbc.png) instead of
 * editing the component.
 */
export const producersVerticalLayout = {
  canvas: PRODUCERS_VERTICAL_CANVAS,
  yellowPanel: {
    // Bottom edge is a true circular arc (see buildYellowCirclePanelPath in
    // lib/templates/circlePanel.ts) fit through these three heights. Symmetric
    // (left/right heights match, peak dead-center at peakX 0.5) and sized to
    // clear the logo/headline/subheadline only — must stay above metricsGrid
    // (top: 540) so the panel never touches the metric numbers.
    leftHeight: 360,
    peakHeight: 420,
    peakX: 0.5,
    rightHeight: 360,
  },
  logo: { top: 64, left: 64, height: 84 },
  headline: {
    top: 80,
    right: 64,
    fontSize: 34,
    lineHeight: 1.25,
    maxWidth: 460,
  },
  subheadline: {
    top: 270,
    left: 64,
    right: 64,
    fontSize: 32,
  },
  metricsGrid: {
    top: 540,
    left: 64,
    right: 64,
    columnGap: 60,
    rowGap: 220,
  },
  metricBlock: {
    valueFontSize: 58,
    labelFontSize: 27,
    labelLineHeight: 1.4,
    labelMaxWidth: 320,
    iconSize: 50,
    iconGap: 14,
    valueLabelGap: 22,
  },
} as const;

// Human-readable label per metric — shared by the upload review list and the
// manual-entry form so both describe the same six fields identically.
export const producersMetricLabels: Record<keyof ProducersMetrics, string> = {
  producersSupplying: "Українських виробників постачають товари",
  storesCount: "Магазинів мережі отримують ці товари",
  ukrainianSharePercent: "Частка українських товарів в асортименті",
  producersInRomania: "Виробників представлено в Румунії",
  romaniaStores: "Магазинів мережі в Румунії",
  employees: "Працівників у компанії",
};

export type ProducersIconName = "package-ua" | "gift-ro" | "ua-flag" | "person";

export interface ProducersMetricBlockConfig {
  key: keyof ProducersMetrics;
  icon: ProducersIconName;
  description: (m: ProducersMetrics) => string;
}

// Four visual blocks in reading order (2x2 grid). Each carries one headline
// metric (the one a delta badge will attach to in Phase 3); some blocks
// reference a second metric inline in their description text, matching the
// copy on references/Tewbc.png.
export const producersMetricBlocks: ProducersMetricBlockConfig[] = [
  {
    key: "producersSupplying",
    icon: "package-ua",
    description: (m) =>
      `українських виробників постачають товари для ${formatMetricValue(m.storesCount)} магазинів`,
  },
  {
    key: "producersInRomania",
    icon: "gift-ro",
    description: (m) =>
      `товари ${formatMetricValue(m.producersInRomania)} українських виробників представлені в ${formatMetricValue(
        m.romaniaStores,
      )} магазинах мережі Аврора в Румунії`,
  },
  {
    key: "ukrainianSharePercent",
    icon: "ua-flag",
    description: () => `українських товарів в асортименті`,
  },
  {
    key: "employees",
    icon: "person",
    description: () => `працівників у компанії`,
  },
];
