import type { CharityReport, ProducersMetrics, ProducersReport, SimpleMetricsReport } from "@/types/report";

const METRIC_KEYS: (keyof ProducersMetrics)[] = [
  "producersSupplying",
  "storesCount",
  "ukrainianSharePercent",
  "producersInRomania",
  "romaniaStores",
  "employees",
];

/**
 * Parses the `data` search param the export route passes to /render/* pages
 * and validates it's a fully-resolved ProducersReport (no null metrics —
 * those must be fixed before rendering, see ExtractedProducersReport).
 *
 * Next.js's `searchParams` already URL-decodes values before handing them
 * to the page, so `raw` here is plain JSON text — do not decode again.
 */
export function parseProducersReportParam(raw: string): ProducersReport {
  const parsed = JSON.parse(raw);

  for (const key of METRIC_KEYS) {
    if (parsed?.metrics?.[key] == null) {
      throw new Error(`Метрика "${key}" відсутня — рендер вимагає повністю заповнений звіт.`);
    }
  }

  return parsed as ProducersReport;
}

/** Charity reports are always fully manually edited (no AI-extraction-with-nulls path), so this is a plain parse. */
export function parseCharityReportParam(raw: string): CharityReport {
  return JSON.parse(raw) as CharityReport;
}

/** key_figures/financial reports are manual-only too — plain parse. */
export function parseSimpleMetricsReportParam(raw: string): SimpleMetricsReport {
  return JSON.parse(raw) as SimpleMetricsReport;
}
