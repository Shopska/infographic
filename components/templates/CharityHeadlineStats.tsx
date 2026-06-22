import { WalletIcon } from "@/components/icons/MetricIcons";
import { DeltaBadge } from "@/components/report/DeltaBadge";
import { brandColors } from "@/lib/brand/colors";
import type { CharityDeltas } from "@/lib/delta";
import type { CharityReport } from "@/types/report";

interface StatsGeometry {
  top: number;
  left: number;
  right: number;
  columnGap: number;
  iconSize: number;
  iconGap: number;
  numberFontSize: number;
  unitFontSize: number;
  descFontSize: number;
  descLineHeight: number;
  descMaxWidth: number;
  rowGap: number;
}

interface CharityHeadlineStatsProps {
  report: CharityReport;
  geometry: StatsGeometry;
  deltas?: CharityDeltas;
}

/** The two red-on-yellow stats (period donations + cumulative since invasion) — identical content/style in both orientations, only position differs. */
export function CharityHeadlineStats({ report, geometry: g, deltas }: CharityHeadlineStatsProps) {
  const stats = [
    {
      value: report.headline.periodDonations.value,
      unit: report.headline.periodDonations.unit,
      description: "сума благодійних внесків за I квартал 2026 року",
      delta: deltas?.periodDonations ?? null,
    },
    {
      value: report.headline.cumulativeSinceInvasion.value,
      unit: report.headline.cumulativeSinceInvasion.unit,
      description: "загальна сума початку повномасштабного вторгнення до 31.04.2026",
      delta: deltas?.cumulativeSinceInvasion ?? null,
    },
  ];

  return (
    <div
      className="absolute grid grid-cols-2"
      style={{ top: g.top, left: g.left, right: g.right, columnGap: g.columnGap }}
    >
      {stats.map((stat, i) => (
        <div key={i}>
          <div className="relative flex w-fit items-start" style={{ gap: g.iconGap, marginBottom: g.rowGap }}>
            <WalletIcon size={g.iconSize} />
            <div>
              <div
                className="font-heading font-black leading-none"
                style={{ fontSize: g.numberFontSize, color: brandColors.red }}
              >
                {stat.value}
              </div>
              <div className="font-sans" style={{ fontSize: g.unitFontSize, color: brandColors.red }}>
                {stat.unit}
              </div>
            </div>
            <DeltaBadge delta={stat.delta} size={g.numberFontSize * 0.95} />
          </div>
          <p
            className="font-sans text-black"
            style={{ fontSize: g.descFontSize, lineHeight: g.descLineHeight, maxWidth: g.descMaxWidth }}
          >
            {stat.description}
          </p>
        </div>
      ))}
    </div>
  );
}
