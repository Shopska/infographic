import { prisma } from "@/lib/db/client";
import type { Prisma } from "@/lib/generated/prisma/client";
import type { PeriodType } from "@/types/report";

export interface ReportKey {
  type: string; // "producers" | "charity"
  periodType: PeriodType;
  year: number;
  periodNumber: number;
}

function isBefore(a: { year: number; periodNumber: number }, b: { year: number; periodNumber: number }): boolean {
  return a.year < b.year || (a.year === b.year && a.periodNumber < b.periodNumber);
}

/**
 * "Previous report" = same `type` and `periodType`, the most recent one
 * strictly before the given period. Comparing across periodType (e.g.
 * monthly vs quarterly) isn't meaningful, so periodType is part of the
 * match, not just `type`.
 *
 * Report counts for this internal tool are small, so fetching the
 * type+periodType set and comparing in JS is simpler than a multi-column
 * ORDER BY in SQL — revisit if that ever stops being true.
 */
export async function getPreviousReport(key: ReportKey) {
  const candidates = await prisma.report.findMany({
    where: { type: key.type, periodType: key.periodType },
  });
  const before = candidates.filter((r) => isBefore(r, key));
  before.sort((a, b) => (isBefore(a, b) ? 1 : -1));
  return before[0] ?? null;
}

/** Upserts the report for its (type, periodType, year, periodNumber) — saving the same period again overwrites it. */
export async function saveReport(key: ReportKey, data: Prisma.InputJsonValue, sourceFileName?: string) {
  return prisma.report.upsert({
    where: {
      type_periodType_year_periodNumber: {
        type: key.type,
        periodType: key.periodType,
        year: key.year,
        periodNumber: key.periodNumber,
      },
    },
    create: { ...key, data, sourceFileName },
    update: { data, sourceFileName },
  });
}

/** All saved reports, most recently created first — backs the /archive list. */
export async function listReports() {
  return prisma.report.findMany({ orderBy: { createdAt: "desc" } });
}

export async function getReportById(id: string) {
  return prisma.report.findUnique({ where: { id } });
}
