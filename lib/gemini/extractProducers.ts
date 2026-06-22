import type { Part } from "@google/genai";
import { GEMINI_MODEL, getGeminiClient } from "@/lib/gemini/client";
import { PRODUCERS_EXTRACTION_PROMPT, producersResponseSchema } from "@/lib/gemini/producersSchema";
import type { ExtractedProducersReport } from "@/types/report";

/** PDFs go to Gemini as inline file data (vision); Word docs are converted to plain text upstream (lib/docx.ts) since there's no layout to preserve. */
export type ProducersSource = { kind: "file"; mimeType: string; data: Buffer } | { kind: "text"; text: string };

/** Extracts a producers report from a source PDF or Word-derived text via Gemini structured output. */
export async function extractProducersReport(source: ProducersSource): Promise<ExtractedProducersReport> {
  const ai = getGeminiClient();

  const sourcePart: Part =
    source.kind === "file"
      ? { inlineData: { mimeType: source.mimeType, data: source.data.toString("base64") } }
      : { text: source.text };

  const response = await ai.models.generateContent({
    model: GEMINI_MODEL,
    contents: [{ text: PRODUCERS_EXTRACTION_PROMPT }, sourcePart],
    config: {
      responseMimeType: "application/json",
      responseSchema: producersResponseSchema,
    },
  });

  const text = response.text;
  if (!text) {
    throw new Error("Gemini повернув порожню відповідь");
  }

  const parsed = JSON.parse(text) as ExtractedProducersReport;
  return { ...parsed, type: "producers" };
}
