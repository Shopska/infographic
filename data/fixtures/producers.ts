import type { ProducersReport } from "@/types/report";

// Phase 1 test fixture — matches the values used on references/Tewbc.png
// (and the prompt's Type A schema example) so the rendered output is
// directly comparable to the reference image.
export const producersFixture: ProducersReport = {
  type: "producers",
  period: { type: "quarterly", year: 2026, periodNumber: 1 },
  metrics: {
    producersSupplying: { value: 670, prefix: ">" },
    storesCount: { value: 1800, suffix: "+" },
    ukrainianSharePercent: { value: 50, suffix: "%" },
    producersInRomania: { value: 36 },
    romaniaStores: { value: 60, suffix: "+" },
    employees: { value: 16500, prefix: ">", display: "16,5 тис." },
  },
};
