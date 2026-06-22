import type { CharityReport, ProducersMetrics, ProducersReport, SimpleMetricsReport } from "@/types/report";

export type ProducersMetricDeltas = Partial<Record<keyof ProducersMetrics, number | null>>;

export interface CharityDeltas {
  periodDonations?: number | null;
  cumulativeSinceInvasion?: number | null;
  /** Keyed by project name — matches the previous report's project with the same name, if any. */
  projects?: Record<string, number | null>;
}

/**
 * Δ% = (current - previous) / previous * 100, rounded to 1 decimal.
 * Returns null when there's nothing sensible to compare against (no
 * previous value, or previous is 0 — division by zero) so callers can
 * render no badge at all, per spec.
 */
export function computeDeltaPercent(current: number, previous: number | null | undefined): number | null {
  if (previous == null || previous === 0) return null;
  return Math.round(((current - previous) / previous) * 1000) / 10;
}

/** Renders a delta as the badge text, e.g. 12.3 -> "+12.3%", -8 -> "-8%". */
export function formatDeltaPercent(delta: number): string {
  const sign = delta > 0 ? "+" : delta < 0 ? "" : "+";
  return `${sign}${delta}%`;
}

/** Per-block headline metrics vs. the previous producers report of the same period type — empty object when there's no previous report. */
export function computeProducersDeltas(
  current: ProducersReport,
  previous: ProducersReport | null,
): ProducersMetricDeltas {
  if (!previous) return {};
  const deltas: ProducersMetricDeltas = {};
  for (const key of Object.keys(current.metrics) as (keyof ProducersMetrics)[]) {
    deltas[key] = computeDeltaPercent(current.metrics[key].value, previous.metrics[key]?.value);
  }
  return deltas;
}

/** Headline stats + per-project amount (matched by project name) vs. the previous charity report — empty object when there's no previous report. */
export function computeCharityDeltas(current: CharityReport, previous: CharityReport | null): CharityDeltas {
  if (!previous) return {};
  const projects: Record<string, number | null> = {};
  for (const project of current.projects) {
    const prevProject = previous.projects.find((p) => p.name === project.name);
    projects[project.name] = computeDeltaPercent(project.amount, prevProject?.amount);
  }
  return {
    periodDonations: computeDeltaPercent(
      current.headline.periodDonations.value,
      previous.headline.periodDonations.value,
    ),
    cumulativeSinceInvasion: computeDeltaPercent(
      current.headline.cumulativeSinceInvasion.value,
      previous.headline.cumulativeSinceInvasion.value,
    ),
    projects,
  };
}

/** Per-metric deltas (matched by SimpleMetric.key) vs. the previous report of the same type — empty object when there's no previous report. */
export function computeSimpleMetricsDeltas(
  current: SimpleMetricsReport,
  previous: SimpleMetricsReport | null,
): Record<string, number | null> {
  if (!previous) return {};
  const deltas: Record<string, number | null> = {};
  for (const metric of current.metrics) {
    const prevMetric = previous.metrics.find((m) => m.key === metric.key);
    deltas[metric.key] = computeDeltaPercent(metric.value.value, prevMetric?.value.value);
  }
  return deltas;
}
