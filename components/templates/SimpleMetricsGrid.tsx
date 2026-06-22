import {
  BankIcon,
  CalendarIcon,
  ChartUpIcon,
  CoinsIcon,
  PeopleIcon,
  StoreIcon,
  TagIcon,
  TargetIcon,
} from "@/components/icons/MetricIcons";
import { DeltaBadge } from "@/components/report/DeltaBadge";
import { formatMetricValue } from "@/lib/format";
import type { SimpleMetric } from "@/types/report";

const ICONS: Record<string, (props: { size: number }) => JSX.Element> = {
  store: StoreIcon,
  calendar: CalendarIcon,
  tag: TagIcon,
  people: PeopleIcon,
  coins: CoinsIcon,
  chartUp: ChartUpIcon,
  bank: BankIcon,
  target: TargetIcon,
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

interface SimpleMetricsGridProps {
  metrics: readonly SimpleMetric[];
  grid: GridGeometry;
  block: BlockGeometry;
  /** Δ% per metric, keyed by SimpleMetric.key — absent/null means no badge. */
  deltas?: Record<string, number | null>;
}

/** Generic 2x2 metric grid (icon + big number + label) — reused by key_figures and financial, same visual language as producers' grid. */
export function SimpleMetricsGrid({ metrics, grid, block, deltas }: SimpleMetricsGridProps) {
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
      {metrics.map((metric) => {
        const Icon = ICONS[metric.icon];
        return (
          <div key={metric.key}>
            <div
              className="relative flex w-fit items-center"
              style={{ gap: block.iconGap, marginBottom: block.valueLabelGap }}
            >
              <span
                className="font-heading font-black leading-none text-black"
                style={{ fontSize: block.valueFontSize, whiteSpace: "nowrap" }}
              >
                {formatMetricValue(metric.value)}
              </span>
              {Icon && <Icon size={block.iconSize} />}
              <DeltaBadge delta={deltas?.[metric.key] ?? null} size={block.valueFontSize * 0.95} />
            </div>
            <p
              className="font-sans text-black"
              style={{ fontSize: block.labelFontSize, lineHeight: block.labelLineHeight, maxWidth: block.labelMaxWidth }}
            >
              {metric.label}
            </p>
          </div>
        );
      })}
    </div>
  );
}
