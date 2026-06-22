import type { PeriodType } from "@/types/report";

/** Client-side fetch of the previous same-type/same-period-type report's raw data (or null), for live delta preview. */
export async function fetchPreviousReportData(
  type: string,
  period: { type: PeriodType; year: number; periodNumber: number },
): Promise<unknown | null> {
  const params = new URLSearchParams({
    type,
    periodType: period.type,
    year: String(period.year),
    periodNumber: String(period.periodNumber),
  });
  const res = await fetch(`/api/reports/previous?${params}`);
  if (!res.ok) return null;
  const json = await res.json();
  return json.data ?? null;
}
