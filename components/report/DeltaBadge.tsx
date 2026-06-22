import { brandColors } from "@/lib/brand/colors";
import { formatDeltaPercent } from "@/lib/delta";

interface DeltaBadgeProps {
  /** Null means "no previous report to compare against" — render nothing, per spec. */
  delta: number | null;
  size?: number;
}

/**
 * Solid red CIRCLE (fixed width = height, never a pill/oval), white bold
 * text, no arrows — the sign carries the direction. Positioned by the
 * caller: wrap the metric in a `relative` container so this (absolute,
 * top-right offset) lands in the metric's top-right corner.
 */
export function DeltaBadge({ delta, size = 64 }: DeltaBadgeProps) {
  if (delta == null) return null;

  return (
    <div
      className="absolute flex items-center justify-center rounded-full font-heading font-black leading-none"
      style={{
        width: size,
        height: size,
        top: -size * 0.4,
        right: -size * 0.4,
        backgroundColor: brandColors.red,
        color: brandColors.white,
        fontSize: size * 0.32,
      }}
    >
      {formatDeltaPercent(delta)}
    </div>
  );
}
