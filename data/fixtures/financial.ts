import type { SimpleMetricsReport } from "@/types/report";

// Phase: no reference design exists for this type — built to match the
// producers/vertical visual language per explicit instruction ("схожа на
// producers, 2x2 метрики"). Numbers are plausible placeholders, not real
// figures — replace via the editor before exporting a real report.
export const financialFixture: SimpleMetricsReport = {
  type: "financial",
  period: { type: "quarterly", year: 2026, periodNumber: 1 },
  subheadline: "Фінансові показники",
  metrics: [
    { key: "revenue", icon: "coins", label: "виручка за період", value: { value: 5, prefix: ">", suffix: " млрд грн" } },
    { key: "netProfit", icon: "chartUp", label: "чистий прибуток", value: { value: 320, prefix: ">", suffix: " млн грн" } },
    { key: "taxesPaid", icon: "bank", label: "сплачено податків", value: { value: 850, prefix: ">", suffix: " млн грн" } },
    { key: "investment", icon: "target", label: "інвестовано в розвиток", value: { value: 210, prefix: ">", suffix: " млн грн" } },
  ],
};
