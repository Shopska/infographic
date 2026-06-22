/**
 * key_figures/financial reuse producers' grid geometry (see
 * SimpleMetricsVertical/Horizontal) but override the value font size:
 * producers' numbers are short ("670", "36"), while these often carry long
 * unit suffixes ("млн грн", "млрд грн") that overflow the column width at
 * producers' size — measured: ">850 млн грн" at fontSize 58 ran ~23px past
 * the column's right edge.
 */
export const SIMPLE_METRICS_VALUE_FONT_SIZE = 46;
