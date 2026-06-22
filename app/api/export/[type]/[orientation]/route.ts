import { NextResponse } from "next/server";
import { screenshotPage } from "@/lib/export/screenshot";
import { CHARITY_VERTICAL_CANVAS } from "@/lib/templates/charity.config";
import { CHARITY_HORIZONTAL_CANVAS } from "@/lib/templates/charityHorizontal.config";
import { PRODUCERS_VERTICAL_CANVAS } from "@/lib/templates/producers.config";
import { PRODUCERS_HORIZONTAL_CANVAS } from "@/lib/templates/producersHorizontal.config";
import type { CharityReport, ProducersReport, ReportPeriod, SimpleMetricsReport } from "@/types/report";

const CANVAS_BY_TYPE_ORIENTATION = {
  producers: { vertical: PRODUCERS_VERTICAL_CANVAS, horizontal: PRODUCERS_HORIZONTAL_CANVAS },
  charity: { vertical: CHARITY_VERTICAL_CANVAS, horizontal: CHARITY_HORIZONTAL_CANVAS },
  // key_figures/financial reuse producers' canvas+geometry (no dedicated reference design — see SimpleMetricsVertical/Horizontal).
  key_figures: { vertical: PRODUCERS_VERTICAL_CANVAS, horizontal: PRODUCERS_HORIZONTAL_CANVAS },
  financial: { vertical: PRODUCERS_VERTICAL_CANVAS, horizontal: PRODUCERS_HORIZONTAL_CANVAS },
} as const;

interface RouteParams {
  params: { type: string; orientation: string };
}

function filenamePrefix(type: string, period: ReportPeriod): string {
  return `${type}_${period.year}-Q${period.periodNumber}`;
}

export async function POST(request: Request, { params }: RouteParams) {
  const canvasByOrientation = CANVAS_BY_TYPE_ORIENTATION[params.type as keyof typeof CANVAS_BY_TYPE_ORIENTATION];
  if (!canvasByOrientation) {
    return NextResponse.json({ error: `Тип звіту "${params.type}" ще не реалізовано.` }, { status: 501 });
  }
  const canvas = canvasByOrientation[params.orientation as keyof typeof canvasByOrientation];
  if (!canvas) {
    return NextResponse.json({ error: `Орієнтація "${params.orientation}" не підтримується.` }, { status: 400 });
  }

  const report = (await request.json()) as ProducersReport | CharityReport | SimpleMetricsReport;
  const origin = new URL(request.url).origin;
  const renderUrl = `${origin}/render/${params.type}/${params.orientation}?data=${encodeURIComponent(JSON.stringify(report))}`;

  try {
    const png = await screenshotPage({ url: renderUrl, width: canvas.width, height: canvas.height });
    const filename = `${filenamePrefix(params.type, report.period)}_${params.orientation}.png`;
    return new NextResponse(new Uint8Array(png), {
      headers: {
        "Content-Type": "image/png",
        "Content-Disposition": `attachment; filename="${filename}"`,
      },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Невідома помилка рендеру.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
