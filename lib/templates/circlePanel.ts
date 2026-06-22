interface Point {
  x: number;
  y: number;
}

/** Circumcircle (center + radius) of three non-collinear points. */
function circumcircle(p1: Point, p2: Point, p3: Point): { cx: number; cy: number; r: number } {
  const d = 2 * (p1.x * (p2.y - p3.y) + p2.x * (p3.y - p1.y) + p3.x * (p1.y - p2.y));
  const sq = (p: Point) => p.x * p.x + p.y * p.y;
  const cx = (sq(p1) * (p2.y - p3.y) + sq(p2) * (p3.y - p1.y) + sq(p3) * (p1.y - p2.y)) / d;
  const cy = (sq(p1) * (p3.x - p2.x) + sq(p2) * (p1.x - p3.x) + sq(p3) * (p2.x - p1.x)) / d;
  const r = Math.hypot(p1.x - cx, p1.y - cy);
  return { cx, cy, r };
}

/** SVG elliptical-arc command (using a circular radius) from `from` to `to`, along the circle centered at (cx, cy). Always takes the minor (short) arc. */
function arcTo(from: Point, to: Point, cx: number, cy: number, r: number): string {
  const a0 = Math.atan2(from.y - cy, from.x - cx);
  const a1 = Math.atan2(to.y - cy, to.x - cx);
  let delta = a1 - a0;
  while (delta <= -Math.PI) delta += 2 * Math.PI;
  while (delta > Math.PI) delta -= 2 * Math.PI;
  const sweepFlag = delta > 0 ? 1 : 0;
  return `A ${r},${r} 0 0,${sweepFlag} ${to.x},${to.y}`;
}

export interface CirclePanelConfig {
  leftHeight: number;
  peakHeight: number;
  /** Horizontal position of the third fit point, as a fraction of width (0-1). */
  peakX: number;
  rightHeight: number;
}

/**
 * Builds the SVG path for the curved-bottom yellow header panel (vertical
 * template), where the curve is a true arc of one circle — fit through the
 * left edge, peak, and right edge heights — rather than an arbitrary bezier.
 */
export function buildYellowCirclePanelPath(width: number, cfg: CirclePanelConfig): string {
  const p1: Point = { x: 0, y: cfg.leftHeight };
  const p2: Point = { x: width * cfg.peakX, y: cfg.peakHeight };
  const p3: Point = { x: width, y: cfg.rightHeight };
  const { cx, cy, r } = circumcircle(p1, p2, p3);

  return [
    `M 0,0`,
    `H ${width}`,
    `V ${p3.y}`,
    arcTo(p3, p2, cx, cy, r),
    arcTo(p2, p1, cx, cy, r),
    `L 0,${p1.y}`,
    `Z`,
  ].join(" ");
}

export interface LeftCirclePanelAnchor {
  /** Vertical position, as a fraction of canvas height (0-1), top to bottom. */
  y: number;
  /** How far the yellow panel extends right at this height, in px. */
  width: number;
}

/**
 * Builds the SVG path for the curved-right-edge yellow side panel
 * (horizontal template) as a true circular arc through an ordered list of
 * anchors (expects exactly 3: top, a middle bulge point, bottom).
 */
export function buildLeftYellowCirclePanelPath(height: number, anchors: readonly LeftCirclePanelAnchor[]): string {
  const points = anchors.map((a) => ({ x: a.width, y: a.y * height }));
  const [p1, p2, p3] = points;
  const { cx, cy, r } = circumcircle(p1, p2, p3);

  return [`M 0,0`, `L ${p1.x},${p1.y}`, arcTo(p1, p2, cx, cy, r), arcTo(p2, p3, cx, cy, r), `L 0,${height}`, `Z`].join(
    " ",
  );
}
