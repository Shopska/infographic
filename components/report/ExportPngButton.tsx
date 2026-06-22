"use client";

import { useState } from "react";
import type { Orientation } from "@/components/report/ReportPreview";
import type { CharityReport, ProducersReport, SimpleMetricsReport } from "@/types/report";

type ExportPngButtonProps =
  | { type: "producers"; report: ProducersReport; orientation: Orientation }
  | { type: "charity"; report: CharityReport; orientation: Orientation }
  | { type: "key_figures" | "financial"; report: SimpleMetricsReport; orientation: Orientation };

/** Posts the report to /api/export/[type]/[orientation] (pure render, no AI involved) and downloads the resulting PNG. */
export function ExportPngButton(props: ExportPngButtonProps) {
  const [exporting, setExporting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleExport() {
    setExporting(true);
    setError(null);
    try {
      const res = await fetch(`/api/export/${props.type}/${props.orientation}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(props.report),
      });
      if (!res.ok) {
        const json = await res.json().catch(() => ({}));
        throw new Error(json.error ?? "Помилка експорту");
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${props.type}_${props.report.period.year}-Q${props.report.period.periodNumber}_${props.orientation}.png`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Невідома помилка експорту");
    } finally {
      setExporting(false);
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <button
        className="w-fit rounded bg-black px-4 py-2 text-white disabled:opacity-40"
        disabled={exporting}
        onClick={handleExport}
      >
        {exporting ? "Готуємо PNG…" : "Завантажити PNG"}
      </button>
      {error && <p className="text-red-600">{error}</p>}
    </div>
  );
}
