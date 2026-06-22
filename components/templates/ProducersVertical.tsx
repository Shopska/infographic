import { AuroraLogo } from "@/components/brand/AuroraLogo";
import { ProducersMetricsGrid } from "@/components/templates/ProducersMetricsGrid";
import { brandColors } from "@/lib/brand/colors";
import type { ProducersMetricDeltas } from "@/lib/delta";
import { formatPeriodHeadline } from "@/lib/format";
import { buildYellowCirclePanelPath } from "@/lib/templates/circlePanel";
import { producersVerticalLayout as L } from "@/lib/templates/producers.config";
import type { ProducersReport } from "@/types/report";

interface ProducersVerticalProps {
  report: ProducersReport;
  deltas?: ProducersMetricDeltas;
}

export function ProducersVertical({ report, deltas }: ProducersVerticalProps) {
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
        Підтримка українських виробників
      </div>

      <ProducersMetricsGrid report={report} grid={L.metricsGrid} block={L.metricBlock} deltas={deltas} />
    </div>
  );
}
