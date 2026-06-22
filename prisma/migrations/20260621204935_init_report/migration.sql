-- CreateTable
CREATE TABLE "Report" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "type" TEXT NOT NULL,
    "periodType" TEXT NOT NULL,
    "year" INTEGER NOT NULL,
    "periodNumber" INTEGER NOT NULL,
    "data" JSONB NOT NULL,
    "sourceFileName" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateIndex
CREATE UNIQUE INDEX "Report_type_periodType_year_periodNumber_key" ON "Report"("type", "periodType", "year", "periodNumber");
