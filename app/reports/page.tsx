"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CharityEditor } from "@/components/charity/CharityEditor";
import { ProducersEditor } from "@/components/producers/ProducersEditor";
import type { Orientation } from "@/components/report/ReportPreview";
import { SimpleMetricsEditor } from "@/components/simpleMetrics/SimpleMetricsEditor";
import { financialFixture } from "@/data/fixtures/financial";
import { keyFiguresFixture } from "@/data/fixtures/keyFigures";
import type { CharityReport, ProducersReport, SimpleMetricsReport, SimpleMetricsType } from "@/types/report";

type ReportType = "producers" | "charity" | SimpleMetricsType;

const SIMPLE_METRICS_FIXTURES: Record<SimpleMetricsType, SimpleMetricsReport> = {
  key_figures: keyFiguresFixture,
  financial: financialFixture,
};

// One screen: pick a report type and orientation, then edit that report's
// fields with a live preview and PNG export. Each type owns its own editor
// component (different schema, different form), switched here. A `?id=`
// param (set by /archive's "Редагувати" links) reopens a saved report
// instead of starting from the standard fixture.
export default function ReportsPage() {
  const searchParams = useSearchParams();
  const reportId = searchParams.get("id");

  const [reportType, setReportType] = useState<ReportType>("producers");
  const [orientation, setOrientation] = useState<Orientation>("vertical");
  const [initialReport, setInitialReport] = useState<ProducersReport | CharityReport | SimpleMetricsReport | null>(
    null,
  );
  const [loadStatus, setLoadStatus] = useState<"idle" | "loading" | "loaded" | "error">(
    reportId ? "loading" : "loaded",
  );

  useEffect(() => {
    if (!reportId) {
      setLoadStatus("loaded");
      return;
    }
    setLoadStatus("loading");
    fetch(`/api/reports/${reportId}`)
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then((row: { type: ReportType; data: ProducersReport | CharityReport | SimpleMetricsReport }) => {
        setReportType(row.type);
        setInitialReport(row.data);
        setLoadStatus("loaded");
      })
      .catch(() => setLoadStatus("error"));
  }, [reportId]);

  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-6 p-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Генератор звітів</h1>
        <Link className="rounded border border-black px-3 py-1.5 text-sm" href="/archive">
          Архів звітів
        </Link>
      </div>

      <fieldset className="flex flex-wrap items-end gap-6 border-b pb-6">
        <label className="flex flex-col text-sm">
          Тип звіту
          <select
            className="border px-2 py-1"
            value={reportType}
            disabled={!!reportId}
            onChange={(e) => setReportType(e.target.value as ReportType)}
          >
            <option value="producers">Підтримка українських виробників</option>
            <option value="charity">Благодійність</option>
            <option value="key_figures">Ключові цифри</option>
            <option value="financial">Фінансові показники</option>
          </select>
        </label>
        <label className="flex flex-col text-sm">
          Орієнтація
          <select
            className="border px-2 py-1"
            value={orientation}
            onChange={(e) => setOrientation(e.target.value as Orientation)}
          >
            <option value="vertical">вертикальна (Instagram, 1080×1350)</option>
            <option value="horizontal">горизонтальна (слайд, 1920×1080)</option>
          </select>
        </label>
      </fieldset>

      {loadStatus === "loading" && <p className="text-neutral-600">Завантажуємо звіт…</p>}
      {loadStatus === "error" && <p className="text-red-600">Не вдалося завантажити звіт.</p>}

      {loadStatus === "loaded" &&
        (reportType === "producers" ? (
          <ProducersEditor
            key={reportId ?? "new-producers"}
            orientation={orientation}
            initialReport={(initialReport as ProducersReport) ?? undefined}
          />
        ) : reportType === "charity" ? (
          <CharityEditor
            key={reportId ?? "new-charity"}
            orientation={orientation}
            initialReport={(initialReport as CharityReport) ?? undefined}
          />
        ) : (
          <SimpleMetricsEditor
            key={reportId ?? `new-${reportType}`}
            type={reportType}
            orientation={orientation}
            fixture={SIMPLE_METRICS_FIXTURES[reportType]}
            initialReport={(initialReport as SimpleMetricsReport) ?? undefined}
          />
        ))}
    </main>
  );
}
