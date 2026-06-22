"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ExportPngButton } from "@/components/report/ExportPngButton";
import { ReportPreview, type Orientation } from "@/components/report/ReportPreview";
import { producersFixture } from "@/data/fixtures/producers";
import { computeProducersDeltas } from "@/lib/delta";
import { fetchPreviousReportData } from "@/lib/fetchPreviousReport";
import { producersMetricLabels } from "@/lib/templates/producers.config";
import type {
  ExtractedProducersReport,
  MetricValue,
  PeriodType,
  ProducersMetrics,
  ProducersReport,
} from "@/types/report";

const METRIC_KEYS = Object.keys(producersMetricLabels) as (keyof ProducersMetrics)[];

function updateMetricField(
  report: ProducersReport,
  key: keyof ProducersMetrics,
  field: keyof MetricValue,
  raw: string,
): ProducersReport {
  const metric = { ...report.metrics[key] };
  if (field === "value") {
    metric.value = raw === "" ? 0 : Number(raw);
  } else {
    (metric[field] as string | undefined) = raw === "" ? undefined : raw;
  }
  return { ...report, metrics: { ...report.metrics, [key]: metric } };
}

/** Merges AI-extracted values into the current form: found metrics overwrite, missing ones keep whatever was already typed and get flagged for manual review. */
function mergeExtracted(
  prev: ProducersReport,
  extracted: ExtractedProducersReport,
): { report: ProducersReport; missing: Set<keyof ProducersMetrics> } {
  const missing = new Set<keyof ProducersMetrics>();
  const metrics = { ...prev.metrics };
  for (const key of METRIC_KEYS) {
    const value = extracted.metrics[key];
    if (value == null) {
      missing.add(key);
    } else {
      metrics[key] = value;
    }
  }
  return { report: { ...prev, period: extracted.period, metrics }, missing };
}

interface ProducersEditorProps {
  orientation: Orientation;
  /** Pre-fills the form with a saved report (e.g. reopened from /archive) instead of the standard fixture. */
  initialReport?: ProducersReport;
}

// Upload a PDF/Word file to prefill the form via AI, or just type values in
// directly — both paths land in the same editable form, live preview, and
// export. Fields the AI couldn't find stay editable (not invented) and are
// flagged in red until filled in by hand.
export function ProducersEditor({ orientation, initialReport }: ProducersEditorProps) {
  const [report, setReport] = useState<ProducersReport>(initialReport ?? producersFixture);
  const [missing, setMissing] = useState<Set<keyof ProducersMetrics>>(new Set());
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<"idle" | "extracting" | "error">("idle");
  const [error, setError] = useState<string | null>(null);
  const [previousReport, setPreviousReport] = useState<ProducersReport | null>(null);
  const [saveStatus, setSaveStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");

  const { type: periodType, year, periodNumber } = report.period;
  useEffect(() => {
    let cancelled = false;
    fetchPreviousReportData("producers", { type: periodType, year, periodNumber }).then((data) => {
      if (!cancelled) setPreviousReport(data as ProducersReport | null);
    });
    return () => {
      cancelled = true;
    };
  }, [periodType, year, periodNumber]);

  // Recomputed on every keystroke against the already-fetched previous
  // report — no need to refetch unless the period itself changes.
  const deltas = useMemo(() => computeProducersDeltas(report, previousReport), [report, previousReport]);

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

  async function handleExtract() {
    if (!file) return;
    setStatus("extracting");
    setError(null);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/extract/producers", { method: "POST", body: formData });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Помилка екстракції");
      const { report: merged, missing: newMissing } = mergeExtracted(report, json as ExtractedProducersReport);
      setReport(merged);
      setMissing(newMissing);
      setStatus("idle");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Невідома помилка");
      setStatus("error");
    }
  }

  function handleFieldChange(key: keyof ProducersMetrics, field: keyof MetricValue, raw: string) {
    setReport(updateMetricField(report, key, field, raw));
    if (missing.has(key)) {
      const next = new Set(missing);
      next.delete(key);
      setMissing(next);
    }
  }

  return (
    <div className="flex flex-col gap-6 lg:flex-row">
      <div className="flex flex-1 flex-col gap-6">
        <fieldset className="flex flex-wrap items-center gap-3 border-b pb-6">
          <legend className="mb-2 font-semibold">Завантажити PDF або Word (необов&apos;язково)</legend>
          <input
            type="file"
            accept="application/pdf,.docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
          />
          <button
            className="rounded bg-black px-4 py-2 text-white disabled:opacity-40"
            disabled={!file || status === "extracting"}
            onClick={handleExtract}
          >
            {status === "extracting" ? "Витягуємо дані…" : "Заповнити з файлу"}
          </button>
          {error && <p className="w-full text-red-600">{error}</p>}
        </fieldset>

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

        {METRIC_KEYS.map((key) => {
          const metric = report.metrics[key];
          const isMissing = missing.has(key);
          return (
            <fieldset
              key={key}
              className={`flex flex-wrap items-end gap-3 border-t pt-4 ${isMissing ? "border-red-400" : ""}`}
            >
              <legend className={`mb-2 font-semibold ${isMissing ? "text-red-600" : ""}`}>
                {producersMetricLabels[key]}
                {isMissing && " — не знайдено в документі, заповни вручну"}
              </legend>
              <label className="flex flex-col text-sm">
                Значення
                <input
                  type="number"
                  className={`w-28 border px-2 py-1 ${isMissing ? "border-red-400" : ""}`}
                  value={metric.value}
                  onChange={(e) => handleFieldChange(key, "value", e.target.value)}
                />
              </label>
              <label className="flex flex-col text-sm">
                Префікс
                <input
                  type="text"
                  className="w-20 border px-2 py-1"
                  placeholder=">"
                  value={metric.prefix ?? ""}
                  onChange={(e) => handleFieldChange(key, "prefix", e.target.value)}
                />
              </label>
              <label className="flex flex-col text-sm">
                Суфікс
                <input
                  type="text"
                  className="w-20 border px-2 py-1"
                  placeholder="+ або %"
                  value={metric.suffix ?? ""}
                  onChange={(e) => handleFieldChange(key, "suffix", e.target.value)}
                />
              </label>
              <label className="flex flex-col text-sm">
                Особливий формат
                <input
                  type="text"
                  className="w-36 border px-2 py-1"
                  placeholder="напр. 16,5 тис."
                  value={metric.display ?? ""}
                  onChange={(e) => handleFieldChange(key, "display", e.target.value)}
                />
              </label>
            </fieldset>
          );
        })}

        <Link className="text-sm text-blue-600 underline" href="/render/producers/vertical">
          /render/producers/vertical (фікстура)
        </Link>
      </div>

      <div className="flex flex-col items-start gap-4 lg:sticky lg:top-8 lg:h-fit">
        <ReportPreview type="producers" report={report} orientation={orientation} deltas={deltas} />
        <ExportPngButton type="producers" report={report} orientation={orientation} />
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
