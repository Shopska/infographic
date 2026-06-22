import type { SimpleMetricsReport } from "@/types/report";

// Phase: no reference design exists for this type — built to match the
// producers/vertical visual language per explicit instruction ("схожа на
// producers, 2x2 метрики"). Numbers are plausible placeholders, not real
// figures — replace via the editor before exporting a real report.
export const keyFiguresFixture: SimpleMetricsReport = {
  type: "key_figures",
  period: { type: "quarterly", year: 2026, periodNumber: 1 },
  subheadline: "Ключові цифри",
  metrics: [
    { key: "stores", icon: "store", label: "магазинів мережі", value: { value: 1800, prefix: ">" } },
    { key: "yearsOnMarket", icon: "calendar", label: "років на ринку", value: { value: 15, prefix: ">" } },
    { key: "skuCount", icon: "tag", label: "товарних позицій в асортименті", value: { value: 20000, prefix: ">" } },
    { key: "customers", icon: "people", label: "клієнтів обслуговано щомісяця", value: { value: 12, prefix: ">", suffix: " млн" } },
  ],
};
