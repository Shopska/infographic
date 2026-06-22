// Content shared between charity/vertical and charity/horizontal — only
// geometry differs between orientations, so it lives in their own config
// files (charity.config.ts, charityHorizontal.config.ts).

/** Partner logo per project name — files live in public/brand, already cropped/treated by design, used as-is. */
export const CHARITY_PROJECT_LOGOS: Record<string, string> = {
  "Повернись Живим": "/brand/partner-povernys-zhyvym.png",
  Суперлюди: "/brand/partner-superhumans.png",
  United24: "/brand/partner-united24.png",
  RePower: "/brand/partner-repower.png",
  Землячки: "/brand/partner-zemliachky.png",
  Ветерани: "/brand/partner-veterany.png",
  "Дія.Бізнес Полтава": "/brand/partner-diia-biznes.png",
  "Хід Юристів": "/brand/partner-khid-yurystiv.png",
  "Спільна основа": "/brand/partner-spilna-osnova.png",
};

/**
 * The reference layout splits the 9 projects into two uneven columns (5
 * left, 4 right) rather than a uniform grid — see
 * references/Підтримка українських виробників.png (actually the charity
 * reference, see project memory on misleading reference filenames).
 */
export const CHARITY_COLUMN_SPLIT = 5;
