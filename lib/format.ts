import type { MetricValue, ReportPeriod } from "@/types/report";

export const REPORT_TYPE_LABELS: Record<string, string> = {
  producers: "Підтримка українських виробників",
  charity: "Благодійність",
  key_figures: "Ключові цифри",
  financial: "Фінансові показники",
};

/** Renders a MetricValue as the string a template should print, e.g. ">670", "1800+", ">16,5 тис." */
export function formatMetricValue(metric: MetricValue): string {
  const body = metric.display ?? String(metric.value);
  const suffix = metric.display ? "" : (metric.suffix ?? "");
  return `${metric.prefix ?? ""}${body}${suffix}`;
}

/** Renders a charity amount with a Ukrainian decimal comma, e.g. 22.6 -> "22,6". */
export function formatAmount(value: number): string {
  return String(value).replace(".", ",");
}

const QUARTER_WORDS = ["перший", "другий", "третій", "четвертий"];
const MONTH_WORDS = [
  "січень", "лютий", "березень", "квітень", "травень", "червень",
  "липень", "серпень", "вересень", "жовтень", "листопад", "грудень",
];

/** Renders the two-line headline used on every template, e.g. ["ЗВІТ ЗА ПЕРШИЙ", "КВАРТАЛ 2026 РОКУ"]. */
export function formatPeriodHeadline(period: ReportPeriod): [string, string] {
  switch (period.type) {
    case "quarterly": {
      const word = QUARTER_WORDS[period.periodNumber - 1] ?? `${period.periodNumber}-й`;
      return [`ЗВІТ ЗА ${word.toUpperCase()}`, `КВАРТАЛ ${period.year} РОКУ`];
    }
    case "monthly": {
      const word = MONTH_WORDS[period.periodNumber - 1] ?? "";
      return ["ЗВІТ ЗА", `${word.toUpperCase()} ${period.year} РОКУ`];
    }
    case "annual":
      return ["ЗВІТ ЗА", `${period.year} РІК`];
  }
}

/** Compact one-line period label for lists/tables, e.g. "Q1 2026", "Березень 2026", "2026". */
export function formatPeriodShort(period: ReportPeriod): string {
  switch (period.type) {
    case "quarterly":
      return `Q${period.periodNumber} ${period.year}`;
    case "monthly": {
      const word = MONTH_WORDS[period.periodNumber - 1] ?? String(period.periodNumber);
      return `${word[0].toUpperCase()}${word.slice(1)} ${period.year}`;
    }
    case "annual":
      return String(period.year);
  }
}
