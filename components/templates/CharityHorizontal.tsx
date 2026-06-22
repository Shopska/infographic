import { AuroraLogo } from "@/components/brand/AuroraLogo";
import { CharityHeadlineStats } from "@/components/templates/CharityHeadlineStats";
import { CharityProjectsList } from "@/components/templates/CharityProjectsList";
import { brandColors } from "@/lib/brand/colors";
import { buildLeftYellowCirclePanelPath } from "@/lib/templates/circlePanel";
import type { CharityDeltas } from "@/lib/delta";
import { formatPeriodHeadline } from "@/lib/format";
import { charityHorizontalLayout as L } from "@/lib/templates/charityHorizontal.config";
import type { CharityReport } from "@/types/report";

interface CharityHorizontalProps {
  report: CharityReport;
  deltas?: CharityDeltas;
}

export function CharityHorizontal({ report, deltas }: CharityHorizontalProps) {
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

      <CharityHeadlineStats report={report} geometry={L.headlineStats} deltas={deltas} />

      <div
        className="absolute font-sans font-bold text-black"
        style={{
          top: L.projectsHeader.top,
          left: L.projectsHeader.left,
          right: L.projectsHeader.right,
          fontSize: L.projectsHeader.fontSize,
        }}
      >
        Найбільші благодійні проєкти за 1 квартал 2026:
      </div>

      <CharityProjectsList projects={report.projects} geometry={L.projectsList} deltas={deltas} />
    </div>
  );
}
