import { notFound } from "next/navigation";
import { CharityHorizontal } from "@/components/templates/CharityHorizontal";
import { CharityVertical } from "@/components/templates/CharityVertical";
import { ProducersHorizontal } from "@/components/templates/ProducersHorizontal";
import { ProducersVertical } from "@/components/templates/ProducersVertical";
import { SimpleMetricsHorizontal } from "@/components/templates/SimpleMetricsHorizontal";
import { SimpleMetricsVertical } from "@/components/templates/SimpleMetricsVertical";
import { charityFixture } from "@/data/fixtures/charity";
import { financialFixture } from "@/data/fixtures/financial";
import { keyFiguresFixture } from "@/data/fixtures/keyFigures";
import { producersFixture } from "@/data/fixtures/producers";
import { getPreviousReport } from "@/lib/db/reports";
import { computeCharityDeltas, computeProducersDeltas, computeSimpleMetricsDeltas } from "@/lib/delta";
import {
  parseCharityReportParam,
  parseProducersReportParam,
  parseSimpleMetricsReportParam,
} from "@/lib/reportParam";
import type { CharityReport, ProducersReport, SimpleMetricsReport, SimpleMetricsType } from "@/types/report";

interface PageProps {
  params: { type: string; orientation: string };
  searchParams: { data?: string };
}

const SIMPLE_METRICS_FIXTURES: Record<SimpleMetricsType, SimpleMetricsReport> = {
  key_figures: keyFiguresFixture,
  financial: financialFixture,
};

// No `data` param -> fixture (dev convenience). `data` param -> real report
// JSON passed by /api/export/[type]/[orientation]. Deltas vs. the previous
// same-type/same-period-type report are computed here, server-side, so
// export (Puppeteer hitting this route) always reflects them.
export default async function RenderPage({ params, searchParams }: PageProps) {
  if (params.orientation !== "vertical" && params.orientation !== "horizontal") notFound();

  if (params.type === "producers") {
    const report = searchParams.data ? parseProducersReportParam(searchParams.data) : producersFixture;
    const previous = await getPreviousReport({
      type: "producers",
      periodType: report.period.type,
      year: report.period.year,
      periodNumber: report.period.periodNumber,
    });
    const deltas = computeProducersDeltas(report, (previous?.data as unknown as ProducersReport | undefined) ?? null);

    return params.orientation === "vertical" ? (
      <ProducersVertical report={report} deltas={deltas} />
    ) : (
      <ProducersHorizontal report={report} deltas={deltas} />
    );
  }

  if (params.type === "charity") {
    const report = searchParams.data ? parseCharityReportParam(searchParams.data) : charityFixture;
    const previous = await getPreviousReport({
      type: "charity",
      periodType: report.period.type,
      year: report.period.year,
      periodNumber: report.period.periodNumber,
    });
    const deltas = computeCharityDeltas(report, (previous?.data as unknown as CharityReport | undefined) ?? null);

    return params.orientation === "vertical" ? (
      <CharityVertical report={report} deltas={deltas} />
    ) : (
      <CharityHorizontal report={report} deltas={deltas} />
    );
  }

  if (params.type === "key_figures" || params.type === "financial") {
    const report = searchParams.data
      ? parseSimpleMetricsReportParam(searchParams.data)
      : SIMPLE_METRICS_FIXTURES[params.type];
    const previous = await getPreviousReport({
      type: params.type,
      periodType: report.period.type,
      year: report.period.year,
      periodNumber: report.period.periodNumber,
    });
    const deltas = computeSimpleMetricsDeltas(
      report,
      (previous?.data as unknown as SimpleMetricsReport | undefined) ?? null,
    );

    return params.orientation === "vertical" ? (
      <SimpleMetricsVertical report={report} deltas={deltas} />
    ) : (
      <SimpleMetricsHorizontal report={report} deltas={deltas} />
    );
  }

  notFound();
}
