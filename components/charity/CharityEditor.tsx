"use client";

import { useEffect, useMemo, useState } from "react";
import { ExportPngButton } from "@/components/report/ExportPngButton";
import { ReportPreview, type Orientation } from "@/components/report/ReportPreview";
import { charityFixture } from "@/data/fixtures/charity";
import { computeCharityDeltas } from "@/lib/delta";
import { fetchPreviousReportData } from "@/lib/fetchPreviousReport";
import { CHARITY_PROJECT_LOGOS } from "@/lib/templates/charityShared";
import type { CharityProject, CharityReport, PeriodType } from "@/types/report";

interface CharityEditorProps {
  orientation: Orientation;
  /** Pre-fills the form with a saved report (e.g. reopened from /archive) instead of the standard fixture. */
  initialReport?: CharityReport;
}

function updateProject(
  report: CharityReport,
  index: number,
  field: keyof CharityProject,
  raw: string,
): CharityReport {
  const projects = report.projects.slice();
  const project = { ...projects[index] };
  if (field === "amount") {
    project.amount = raw === "" ? 0 : Number(raw.replace(",", "."));
  } else {
    (project[field] as string) = raw;
  }
  projects[index] = project;
  return { ...report, projects };
}

// Manual-only editor (no AI extraction yet for this type) — period, the two
// headline stats, and the 9 project rows, all directly editable, with a
// live preview/export identical to the producers flow.
export function CharityEditor({ orientation, initialReport }: CharityEditorProps) {
  const [report, setReport] = useState<CharityReport>(initialReport ?? charityFixture);
  const [previousReport, setPreviousReport] = useState<CharityReport | null>(null);
  const [saveStatus, setSaveStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");

  const { type: periodType, year, periodNumber } = report.period;
  useEffect(() => {
    let cancelled = false;
    fetchPreviousReportData("charity", { type: periodType, year, periodNumber }).then((data) => {
      if (!cancelled) setPreviousReport(data as CharityReport | null);
    });
    return () => {
      cancelled = true;
    };
  }, [periodType, year, periodNumber]);

  const deltas = useMemo(() => computeCharityDeltas(report, previousReport), [report, previousReport]);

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

        <fieldset className="flex flex-wrap items-end gap-3 border-t pt-4">
          <legend className="mb-2 font-semibold">Сума за період</legend>
          <label className="flex flex-col text-sm">
            Значення
            <input
              type="number"
              className="w-28 border px-2 py-1"
              value={report.headline.periodDonations.value}
              onChange={(e) =>
                setReport({
                  ...report,
                  headline: {
                    ...report.headline,
                    periodDonations: { ...report.headline.periodDonations, value: Number(e.target.value) },
                  },
                })
              }
            />
          </label>
          <label className="flex flex-col text-sm">
            Одиниця
            <input
              type="text"
              className="w-28 border px-2 py-1"
              value={report.headline.periodDonations.unit}
              onChange={(e) =>
                setReport({
                  ...report,
                  headline: {
                    ...report.headline,
                    periodDonations: { ...report.headline.periodDonations, unit: e.target.value },
                  },
                })
              }
            />
          </label>
        </fieldset>

        <fieldset className="flex flex-wrap items-end gap-3 border-t pt-4">
          <legend className="mb-2 font-semibold">Загальна сума з початку вторгнення</legend>
          <label className="flex flex-col text-sm">
            Значення
            <input
              type="number"
              className="w-28 border px-2 py-1"
              value={report.headline.cumulativeSinceInvasion.value}
              onChange={(e) =>
                setReport({
                  ...report,
                  headline: {
                    ...report.headline,
                    cumulativeSinceInvasion: {
                      ...report.headline.cumulativeSinceInvasion,
                      value: Number(e.target.value),
                    },
                  },
                })
              }
            />
          </label>
          <label className="flex flex-col text-sm">
            Одиниця
            <input
              type="text"
              className="w-28 border px-2 py-1"
              value={report.headline.cumulativeSinceInvasion.unit}
              onChange={(e) =>
                setReport({
                  ...report,
                  headline: {
                    ...report.headline,
                    cumulativeSinceInvasion: { ...report.headline.cumulativeSinceInvasion, unit: e.target.value },
                  },
                })
              }
            />
          </label>
          <label className="flex flex-col text-sm">
            Станом на
            <input
              type="date"
              className="border px-2 py-1"
              value={report.headline.cumulativeSinceInvasion.asOf}
              onChange={(e) =>
                setReport({
                  ...report,
                  headline: {
                    ...report.headline,
                    cumulativeSinceInvasion: { ...report.headline.cumulativeSinceInvasion, asOf: e.target.value },
                  },
                })
              }
            />
          </label>
        </fieldset>

        {report.projects.map((project, i) => {
          const logo = CHARITY_PROJECT_LOGOS[project.name];
          return (
            <fieldset key={i} className="flex flex-wrap items-end gap-3 border-t pt-4">
              <legend className="mb-2 flex items-center gap-2 font-semibold">
                {logo && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={logo} alt="" className="h-6 w-auto object-contain" />
                )}
                {project.name}
              </legend>
              <label className="flex flex-col text-sm">
                Назва
                <input
                  type="text"
                  className="w-44 border px-2 py-1"
                  value={project.name}
                  onChange={(e) => setReport(updateProject(report, i, "name", e.target.value))}
                />
              </label>
              <label className="flex flex-col text-sm">
                Сума
                <input
                  type="text"
                  className="w-24 border px-2 py-1"
                  value={project.amount}
                  onChange={(e) => setReport(updateProject(report, i, "amount", e.target.value))}
                />
              </label>
              <label className="flex flex-col text-sm">
                Одиниця
                <input
                  type="text"
                  className="w-28 border px-2 py-1"
                  value={project.unit}
                  onChange={(e) => setReport(updateProject(report, i, "unit", e.target.value))}
                />
              </label>
              <label className="flex flex-col text-sm">
                Опис
                <input
                  type="text"
                  className="w-72 border px-2 py-1"
                  value={project.description}
                  onChange={(e) => setReport(updateProject(report, i, "description", e.target.value))}
                />
              </label>
            </fieldset>
          );
        })}
      </div>

      <div className="flex flex-col items-start gap-4 lg:sticky lg:top-8 lg:h-fit">
        <ReportPreview type="charity" report={report} orientation={orientation} deltas={deltas} />
        <ExportPngButton type="charity" report={report} orientation={orientation} />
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
