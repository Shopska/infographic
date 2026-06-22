import { NextResponse } from "next/server";
import { getPreviousReport } from "@/lib/db/reports";
import type { PeriodType } from "@/types/report";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const type = url.searchParams.get("type");
  const periodType = url.searchParams.get("periodType") as PeriodType | null;
  const year = Number(url.searchParams.get("year"));
  const periodNumber = Number(url.searchParams.get("periodNumber"));

  if (!type || !periodType || !Number.isFinite(year) || !Number.isFinite(periodNumber)) {
    return NextResponse.json(
      { error: "Потрібні параметри: type, periodType, year, periodNumber." },
      { status: 400 },
    );
  }

  const previous = await getPreviousReport({ type, periodType, year, periodNumber });
  return NextResponse.json({ data: previous?.data ?? null });
}
