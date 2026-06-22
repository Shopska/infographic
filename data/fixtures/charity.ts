import type { CharityReport } from "@/types/report";

// Phase 4 test fixture — matches the values used on references/Підтримка
// українських виробників.png (actually the charity reference; reference
// filenames in this repo don't match their content) and the prompt's Type B
// schema example, so rendered output is directly comparable to it.
export const charityFixture: CharityReport = {
  type: "charity",
  period: { type: "quarterly", year: 2026, periodNumber: 1 },
  headline: {
    periodDonations: { value: 82, unit: "млн грн" },
    cumulativeSinceInvasion: { value: 832, unit: "млн грн", asOf: "2026-04-31" },
  },
  projects: [
    { name: "Повернись Живим", amount: 22.6, unit: "млн грн", description: 'На підтримку БФ «Повернись Живим»' },
    { name: "Суперлюди", amount: 12, unit: "млн грн", description: 'На підтримку БФ «Суперлюди»' },
    { name: "United24", amount: 10.4, unit: "млн грн", description: 'На підтримку ініціатив «United24»' },
    { name: "RePower", amount: 6, unit: "млн грн", description: "На підтримку діяльності БФ" },
    { name: "Землячки", amount: 1.8, unit: "млн грн", description: 'На підтримку ГО «Землячки»' },
    { name: "Ветерани", amount: 1, unit: "млн грн", description: "Спортивно-реабілітаційні заходи для ветеранів" },
    { name: "Дія.Бізнес Полтава", amount: 744, unit: "тис грн", description: 'На підтримку «Дія.Бізнес» у Полтаві' },
    { name: "Хід Юристів", amount: 300, unit: "тис грн", description: "На медеваки для військових" },
    { name: "Спільна основа", amount: 250, unit: "тис грн", description: "Переобладнання авто в кейевак" },
  ],
};
