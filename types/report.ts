export type PeriodType = "monthly" | "quarterly" | "annual";

export interface ReportPeriod {
  type: PeriodType;
  year: number;
  /** Quarter (1-4) or month (1-12). Ignored when type is "annual". */
  periodNumber: number;
}

/**
 * A single extracted number plus optional display formatting.
 * `display` overrides the raw value for cases like "16,5 тис." that aren't a
 * plain prefix/suffix around the number.
 */
export interface MetricValue {
  value: number;
  prefix?: string;
  suffix?: string;
  display?: string;
}

export interface ProducersMetrics {
  producersSupplying: MetricValue;
  storesCount: MetricValue;
  ukrainianSharePercent: MetricValue;
  producersInRomania: MetricValue;
  romaniaStores: MetricValue;
  employees: MetricValue;
}

export interface ProducersReport {
  type: "producers";
  period: ReportPeriod;
  metrics: ProducersMetrics;
}

/**
 * What AI extraction actually returns: any metric can be `null` when the
 * source document doesn't contain it — extraction must never invent a
 * number. A render-ready ProducersReport requires every metric to be
 * resolved (filled in or corrected) first, e.g. in the review step.
 */
export interface ExtractedProducersMetrics {
  producersSupplying: MetricValue | null;
  storesCount: MetricValue | null;
  ukrainianSharePercent: MetricValue | null;
  producersInRomania: MetricValue | null;
  romaniaStores: MetricValue | null;
  employees: MetricValue | null;
}

export interface ExtractedProducersReport {
  type: "producers";
  period: ReportPeriod;
  metrics: ExtractedProducersMetrics;
}

export interface CharityProject {
  name: string;
  amount: number;
  unit: string;
  description: string;
}

export interface CharityReport {
  type: "charity";
  period: ReportPeriod;
  headline: {
    periodDonations: { value: number; unit: string };
    cumulativeSinceInvasion: { value: number; unit: string; asOf: string };
  };
  projects: CharityProject[];
}

/**
 * Generic 2x2-metric report (used by `key_figures` and `financial`) — same
 * visual shape as producers' grid (icon + big number + label) but with no
 * cross-metric description text, so one schema/template covers both types.
 * `key` is a stable id used to match metrics across periods for delta
 * badges (independent of `label`, which is editable).
 */
export interface SimpleMetric {
  key: string;
  icon: string;
  label: string;
  value: MetricValue;
}

export type SimpleMetricsType = "key_figures" | "financial";

export interface SimpleMetricsReport {
  type: SimpleMetricsType;
  period: ReportPeriod;
  subheadline: string;
  /** Always exactly 4 — the template lays them out as a 2x2 grid. */
  metrics: [SimpleMetric, SimpleMetric, SimpleMetric, SimpleMetric];
}

export type Report = ProducersReport | CharityReport | SimpleMetricsReport;
