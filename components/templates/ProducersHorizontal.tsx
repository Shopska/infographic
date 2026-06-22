import { AuroraLogo } from "@/components/brand/AuroraLogo";
import { ProducersMetricsGrid } from "@/components/templates/ProducersMetricsGrid";
import { brandColors } from "@/lib/brand/colors";
import { buildLeftYellowCirclePanelPath } from "@/lib/templates/circlePanel";
import type { ProducersMetricDeltas } from "@/lib/delta";
import { formatPeriodHeadline } from "@/lib/format";
import { producersHorizontalLayout as L } from "@/lib/templates/producersHorizontal.config";
import type { ProducersReport } from "@/types/report";

interface ProducersHorizontalProps {
  report: ProducersReport;
  deltas?: ProducersMetricDeltas;
}

export function ProducersHorizontal({ report, deltas }: ProducersHorizontalProps) {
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
        <path d={buildLeftYellowCirclePanelPath(canvas.height, L.yellowPanel.anchors)} fill={brandColors.yellow} />
      </svg>

      <div className="absolute" style={{ top: L.logo.top, left: L.logo.left }}>
        <AuroraLogo variant="on-yellow" height={L.logo.height} />
      </div>

      <div
        className="absolute font-sans font-bold uppercase text-black"
        style={{
          top: L.headline.top,
          left: L.headline.left,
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
          maxWidth: L.subheadline.maxWidth,
          fontSize: L.subheadline.fontSize,
        }}
      >
        Підтримка українських виробників
      </div>

      <ProducersMetricsGrid report={report} grid={L.metricsGrid} block={L.metricBlock} deltas={deltas} />
    </div>
  );
}
