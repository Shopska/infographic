import Link from "next/link";
import { listReports } from "@/lib/db/reports";
import { REPORT_TYPE_LABELS, formatPeriodShort } from "@/lib/format";
import type { PeriodType } from "@/types/report";

export const dynamic = "force-dynamic";

export default async function ArchivePage() {
  const reports = await listReports();

  return (
    <main className="mx-auto flex max-w-4xl flex-col gap-6 p-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Архів звітів</h1>
        <Link className="rounded bg-black px-3 py-1.5 text-sm text-white" href="/reports">
          + Новий звіт
        </Link>
      </div>

      {reports.length === 0 ? (
        <p className="text-neutral-600">
          Поки що жодного збереженого звіту. Збережи звіт на сторінці{" "}
          <Link className="underline" href="/reports">
            /reports
          </Link>{" "}
          — і він з&apos;явиться тут.
        </p>
      ) : (
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b">
              <th className="py-2 pr-4">Тип</th>
              <th className="py-2 pr-4">Період</th>
              <th className="py-2 pr-4">Збережено</th>
              <th className="py-2 pr-4">Перегляд</th>
              <th className="py-2"></th>
            </tr>
          </thead>
          <tbody>
            {reports.map((report) => {
              const period = {
                type: report.periodType as PeriodType,
                year: report.year,
                periodNumber: report.periodNumber,
              };
              const dataParam = encodeURIComponent(JSON.stringify(report.data));
              return (
                <tr key={report.id} className="border-b">
                  <td className="py-2 pr-4">{REPORT_TYPE_LABELS[report.type] ?? report.type}</td>
                  <td className="py-2 pr-4">{formatPeriodShort(period)}</td>
                  <td className="py-2 pr-4 text-neutral-500">
                    {new Date(report.createdAt).toLocaleString("uk-UA")}
                  </td>
                  <td className="py-2 pr-4">
                    <a
                      className="text-blue-600 underline"
                      target="_blank"
                      rel="noopener noreferrer"
                      href={`/render/${report.type}/vertical?data=${dataParam}`}
                    >
                      вертикальний
                    </a>
                    {" / "}
                    <a
                      className="text-blue-600 underline"
                      target="_blank"
                      rel="noopener noreferrer"
                      href={`/render/${report.type}/horizontal?data=${dataParam}`}
                    >
                      горизонтальний
                    </a>
                  </td>
                  <td className="py-2">
                    <Link className="text-blue-600 underline" href={`/reports?id=${report.id}`}>
                      Редагувати
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </main>
  );
}
