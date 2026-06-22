import { AuroraLogo } from "@/components/brand/AuroraLogo";
import { SimpleMetricsGrid } from "@/components/templates/SimpleMetricsGrid";
import { brandColors } from "@/lib/brand/colors";
import { formatPeriodHeadline } from "@/lib/format";
import { buildYellowCirclePanelPath } from "@/lib/templates/circlePanel";
// Reuses producers/vertical's geometry as-is (no reference design exists for
// this type — built to match producers' visual language on request).
import { producersVerticalLayout as L } from "@/lib/templates/producers.config";
import { SIMPLE_METRICS_VALUE_FONT_SIZE } from "@/lib/templates/simpleMetrics.config";
import type { SimpleMetricsReport } from "@/types/report";

const metricBlock = { ...L.metricBlock, valueFontSize: SIMPLE_METRICS_VALUE_FONT_SIZE };

interface SimpleMetricsVerticalProps {
  report: SimpleMetricsReport;
  deltas?: Record<string, number | null>;
}

export function SimpleMetricsVertical({ report, deltas }: SimpleMetricsVerticalProps) {
  const { canvas } = L;
  const [headlineLine1, headlineLine2] = formatPeriodHeadline(report.period);

  return (
    <div className="relative bg-white font-sans" style={{ width: canvas.width, height: canvas.height }}>
      <svg
        className="absolute left-0 top-0"
        width={canvas.width}
        height={canvas.height}
        viewBox={`0 0 ${canvas.width} ${canvas.height}`}
      >
        <path d={buildYellowCirclePanelPath(canvas.width, L.yellowPanel)} fill={brandColors.yellow} />
      </svg>

      <div className="absolute" style={{ top: L.logo.top, left: L.logo.left }}>
        <AuroraLogo variant="on-yellow" height={L.logo.height} />
      </div>

      <div
        className="absolute text-right font-sans font-bold uppercase text-black"
        style={{
          top: L.headline.top,
          right: L.headline.right,
          fontSize: L.headline.fontSize,
          lineHeight: L.headline.lineHeight,
          maxWidth: L.headline.maxWidth,
        }}
      >
        <div className="whitespace-nowrap">{headlineLine1}</div>
        <div className="whitespace-nowrap">{headlineLine2}</div>
      </div>

      <div
        className="absolute font-sans font-bold text-black"
        style={{
          top: L.subheadline.top,
          left: L.subheadline.left,
          right: L.subheadline.right,
          fontSize: L.subheadline.fontSize,
        }}
      >
        {report.subheadline}
      </div>

      <SimpleMetricsGrid metrics={report.metrics} grid={L.metricsGrid} block={metricBlock} deltas={deltas} />
    </div>
  );
}
