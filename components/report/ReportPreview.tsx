import { CharityHorizontal } from "@/components/templates/CharityHorizontal";
import { CharityVertical } from "@/components/templates/CharityVertical";
import { ProducersHorizontal } from "@/components/templates/ProducersHorizontal";
import { ProducersVertical } from "@/components/templates/ProducersVertical";
import { SimpleMetricsHorizontal } from "@/components/templates/SimpleMetricsHorizontal";
import { SimpleMetricsVertical } from "@/components/templates/SimpleMetricsVertical";
import type { CharityDeltas, ProducersMetricDeltas } from "@/lib/delta";
import { CHARITY_VERTICAL_CANVAS } from "@/lib/templates/charity.config";
import { CHARITY_HORIZONTAL_CANVAS } from "@/lib/templates/charityHorizontal.config";
import { PRODUCERS_VERTICAL_CANVAS } from "@/lib/templates/producers.config";
import { PRODUCERS_HORIZONTAL_CANVAS } from "@/lib/templates/producersHorizontal.config";
import type { CharityReport, ProducersReport, SimpleMetricsReport } from "@/types/report";

export type Orientation = "vertical" | "horizontal";

const CANVAS = {
  producers: { vertical: PRODUCERS_VERTICAL_CANVAS, horizontal: PRODUCERS_HORIZONTAL_CANVAS },
  charity: { vertical: CHARITY_VERTICAL_CANVAS, horizontal: CHARITY_HORIZONTAL_CANVAS },
  key_figures: { vertical: PRODUCERS_VERTICAL_CANVAS, horizontal: PRODUCERS_HORIZONTAL_CANVAS },
  financial: { vertical: PRODUCERS_VERTICAL_CANVAS, horizontal: PRODUCERS_HORIZONTAL_CANVAS },
} as const;

const PREVIEW_SCALE = 0.4;

type ReportPreviewProps =
  | { type: "producers"; report: ProducersReport; orientation: Orientation; deltas?: ProducersMetricDeltas }
  | { type: "charity"; report: CharityReport; orientation: Orientation; deltas?: CharityDeltas }
  | {
      type: "key_figures" | "financial";
      report: SimpleMetricsReport;
      orientation: Orientation;
      deltas?: Record<string, number | null>;
    };

/** Scaled-down live preview — same template components the PNG export uses, so what you see here is what you get (deltas included). */
export function ReportPreview(props: ReportPreviewProps) {
  const canvas = CANVAS[props.type][props.orientation];
  return (
    <div
      style={{
        width: canvas.width * PREVIEW_SCALE,
        height: canvas.height * PREVIEW_SCALE,
        overflow: "hidden",
      }}
    >
      <div style={{ transform: `scale(${PREVIEW_SCALE})`, transformOrigin: "top left" }}>
        {props.type === "producers" ? (
          props.orientation === "vertical" ? (
            <ProducersVertical report={props.report} deltas={props.deltas} />
          ) : (
            <ProducersHorizontal report={props.report} deltas={props.deltas} />
          )
        ) : props.type === "charity" ? (
          props.orientation === "vertical" ? (
            <CharityVertical report={props.report} deltas={props.deltas} />
          ) : (
            <CharityHorizontal report={props.report} deltas={props.deltas} />
          )
        ) : props.orientation === "vertical" ? (
          <SimpleMetricsVertical report={props.report} deltas={props.deltas} />
        ) : (
          <SimpleMetricsHorizontal report={props.report} deltas={props.deltas} />
        )}
      </div>
    </div>
  );
}
