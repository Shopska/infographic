import { DeltaBadge } from "@/components/report/DeltaBadge";
import { GiftRoIcon, PackageUaIcon, PersonIcon, UaFlagIcon } from "@/components/icons/MetricIcons";
import type { ProducersMetricDeltas } from "@/lib/delta";
import { formatMetricValue } from "@/lib/format";
import { producersMetricBlocks, type ProducersIconName } from "@/lib/templates/producers.config";
import type { ProducersReport } from "@/types/report";

const ICONS: Record<ProducersIconName, (props: { size: number }) => JSX.Element> = {
  "package-ua": PackageUaIcon,
  "gift-ro": GiftRoIcon,
  "ua-flag": UaFlagIcon,
  person: PersonIcon,
};

interface GridGeometry {
  top: number;
  left: number;
  right: number;
  columnGap: number;
  rowGap: number;
}

interface BlockGeometry {
  valueFontSize: number;
  labelFontSize: number;
  labelLineHeight: number;
  labelMaxWidth: number;
  iconSize: number;
  iconGap: number;
  valueLabelGap: number;
}

interface ProducersMetricsGridProps {
  report: ProducersReport;
  grid: GridGeometry;
  block: BlockGeometry;
  /** Δ% per metric vs the previous report of this type, or absent/null when there's nothing to compare against. */
  deltas?: ProducersMetricDeltas;
}

/** The 2x2 metric grid is identical content/logic in both orientations — only its position and sizing differ, passed in via `grid`/`block`. */
export function ProducersMetricsGrid({ report, grid, block, deltas }: ProducersMetricsGridProps) {
  return (
    <div
      className="absolute grid grid-cols-2"
      style={{
        top: grid.top,
        left: grid.left,
        right: grid.right,
        columnGap: grid.columnGap,
        rowGap: grid.rowGap,
      }}
    >
      {producersMetricBlocks.map((b) => {
        const Icon = ICONS[b.icon];
        const metric = report.metrics[b.key];
        return (
          <div key={b.key}>
            <div
              className="relative flex w-fit items-center"
              style={{ gap: block.iconGap, marginBottom: block.valueLabelGap }}
            >
              <span
                className="font-heading font-black leading-none text-black"
                style={{ fontSize: block.valueFontSize, whiteSpace: "nowrap" }}
              >
                {formatMetricValue(metric)}
              </span>
              <Icon size={block.iconSize} />
              <DeltaBadge delta={deltas?.[b.key] ?? null} size={block.valueFontSize * 0.95} />
            </div>
            <p
              className="font-sans text-black"
              style={{ fontSize: block.labelFontSize, lineHeight: block.labelLineHeight, maxWidth: block.labelMaxWidth }}
            >
              {b.description(report.metrics)}
            </p>
          </div>
        );
      })}
    </div>
  );
}
