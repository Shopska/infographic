"use client";

import { useEffect, useMemo, useState } from "react";
import { ExportPngButton } from "@/components/report/ExportPngButton";
import { ReportPreview, type Orientation } from "@/components/report/ReportPreview";
import { computeSimpleMetricsDeltas } from "@/lib/delta";
import { fetchPreviousReportData } from "@/lib/fetchPreviousReport";
import type { MetricValue, PeriodType, SimpleMetricsReport, SimpleMetricsType } from "@/types/report";

interface SimpleMetricsEditorProps {
  type: SimpleMetricsType;
  orientation: Orientation;
  fixture: SimpleMetricsReport;
  initialReport?: SimpleMetricsReport;
}

function updateMetricField(
  report: SimpleMetricsReport,
  index: number,
  field: keyof MetricValue,
  raw: string,
): SimpleMetricsReport {
  const metrics = [...report.metrics] as SimpleMetricsReport["metrics"];
  const value = { ...metrics[index].value };
  if (field === "value") {
    value.value = raw === "" ? 0 : Number(raw);
  } else {
    (value[field] as string | undefined) = raw === "" ? undefined : raw;
  }
  metrics[index] = { ...metrics[index], value };
  return { ...report, metrics };
}

function updateMetricLabel(report: SimpleMetricsReport, index: number, label: string): SimpleMetricsReport {
  const metrics = [...report.metrics] as SimpleMetricsReport["metrics"];
  metrics[index] = { ...metrics[index], label };
  return { ...report, metrics };
}

// Generic editor for the 4-metric 2x2-grid report types (key_figures,
// financial) — same shape, same producers-style layout, just different
// content, so one editor covers both instead of duplicating the form.
export function SimpleMetricsEditor({ type, orientation, fixture, initialReport }: SimpleMetricsEditorProps) {
  const [report, setReport] = useState<SimpleMetricsReport>(initialReport ?? fixture);
  const [previousReport, setPreviousReport] = useState<SimpleMetricsReport | null>(null);
  const [saveStatus, setSaveStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");

  const { type: periodType, year, periodNumber } = report.period;
  useEffect(() => {
    let cancelled = false;
    fetchPreviousReportData(type, { type: periodType, year, periodNumber }).then((data) => {
      if (!cancelled) setPreviousReport(data as SimpleMetricsReport | null);
    });
    return () => {
      cancelled = true;
    };
  }, [type, periodType, year, periodNumber]);

  const deltas = useMemo(() => computeSimpleMetricsDeltas(report, previousReport), [report, previousReport]);

  async function handleSave() {
    setSaveStatus("saving");
    try {
      const res = await fetch("/api/reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(report),
      });
      if (!res.ok) throw new Error();
      setSaveStatus("saved");
    } catch {
      setSaveStatus("error");
    }
  }

  return (
    <div className="flex flex-col gap-6 lg:flex-row">
      <div className="flex flex-1 flex-col gap-6">
        <fieldset className="flex flex-wrap items-end gap-3">
          <legend className="mb-2 font-semibold">Період</legend>
          <label className="flex flex-col text-sm">
            Тип
            <select
              className="border px-2 py-1"
              value={report.period.type}
              onChange={(e) =>
                setReport({ ...report, period: { ...report.period, type: e.target.value as PeriodType } })
              }
            >
              <option value="quarterly">квартал</option>
              <option value="monthly">місяць</option>
              <option value="annual">рік</option>
            </select>
          </label>
          <label className="flex flex-col text-sm">
            Рік
            <input
              type="number"
              className="w-24 border px-2 py-1"
              value={report.period.year}
              onChange={(e) => setReport({ ...report, period: { ...report.period, year: Number(e.target.value) } })}
            />
          </label>
          <label className="flex flex-col text-sm">
            № кварталу/місяця
            <input
              type="number"
              className="w-24 border px-2 py-1"
              value={report.period.periodNumber}
              onChange={(e) =>
                setReport({ ...report, period: { ...report.period, periodNumber: Number(e.target.value) } })
              }
            />
          </label>
        </fieldset>

        <label className="flex flex-col text-sm">
          Підзаголовок
          <input
            type="text"
            className="w-72 border px-2 py-1"
            value={report.subheadline}
            onChange={(e) => setReport({ ...report, subheadline: e.target.value })}
          />
        </label>

        {report.metrics.map((metric, i) => (
          <fieldset key={metric.key} className="flex flex-wrap items-end gap-3 border-t pt-4">
            <legend className="mb-2 font-semibold">{metric.label}</legend>
            <label className="flex flex-col text-sm">
              Назва
              <input
                type="text"
                className="w-56 border px-2 py-1"
                value={metric.label}
                onChange={(e) => setReport(updateMetricLabel(report, i, e.target.value))}
              />
            </label>
            <label className="flex flex-col text-sm">
              Значення
              <input
                type="number"
                className="w-28 border px-2 py-1"
                value={metric.value.value}
                onChange={(e) => setReport(updateMetricField(report, i, "value", e.target.value))}
              />
            </label>
            <label className="flex flex-col text-sm">
              Префікс
              <input
                type="text"
                className="w-20 border px-2 py-1"
                placeholder=">"
                value={metric.value.prefix ?? ""}
                onChange={(e) => setReport(updateMetricField(report, i, "prefix", e.target.value))}
              />
            </label>
            <label className="flex flex-col text-sm">
              Суфікс
              <input
                type="text"
                className="w-24 border px-2 py-1"
                placeholder="напр. млн грн"
                value={metric.value.suffix ?? ""}
                onChange={(e) => setReport(updateMetricField(report, i, "suffix", e.target.value))}
              />
            </label>
            <label className="flex flex-col text-sm">
              Особливий формат
              <input
                type="text"
                className="w-36 border px-2 py-1"
                placeholder="напр. 16,5 тис."
                value={metric.value.display ?? ""}
                onChange={(e) => setReport(updateMetricField(report, i, "display", e.target.value))}
              />
            </label>
          </fieldset>
        ))}
      </div>

      <div className="flex flex-col items-start gap-4 lg:sticky lg:top-8 lg:h-fit">
        <ReportPreview type={type} report={report} orientation={orientation} deltas={deltas} />
        <ExportPngButton type={type} report={report} orientation={orientation} />
        <div className="flex items-center gap-2">
          <button
            className="rounded border border-black px-4 py-2 disabled:opacity-40"
            disabled={saveStatus === "saving"}
            onClick={handleSave}
          >
            {saveStatus === "saving" ? "Зберігаємо…" : "Зберегти звіт"}
          </button>
          {saveStatus === "saved" && <span className="text-sm text-green-700">Збережено</span>}
          {saveStatus === "error" && <span className="text-sm text-red-600">Помилка збереження</span>}
        </div>
        <p className="max-w-xs text-xs text-neutral-500">
          Збереження робить цей звіт «попереднім» для наступного звіту цього типу — звідти беруться дельта-бейджі.
        </p>
      </div>
    </div>
  );
}
