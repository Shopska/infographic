import { NextResponse } from "next/server";
import { saveReport } from "@/lib/db/reports";
import type { CharityReport, ProducersReport } from "@/types/report";

export async function POST(request: Request) {
  const report = (await request.json()) as ProducersReport | CharityReport;

  try {
    const saved = await saveReport(
      {
        type: report.type,
        periodType: report.period.type,
        year: report.period.year,
        periodNumber: report.period.periodNumber,
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any -- the report shapes are plain JSON-serializable data
      report as any,
    );
    return NextResponse.json({ id: saved.id });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Невідома помилка збереження.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
