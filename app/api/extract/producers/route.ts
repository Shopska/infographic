import { NextResponse } from "next/server";
import { extractTextFromDocx } from "@/lib/docx";
import { extractProducersReport } from "@/lib/gemini/extractProducers";

const DOCX_MIME = "application/vnd.openxmlformats-officedocument.wordprocessingml.document";

export async function POST(request: Request) {
  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: "Очікується multipart/form-data з полем 'file'." }, { status: 400 });
  }
  const file = formData.get("file");

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "Файл не передано (поле 'file')." }, { status: 400 });
  }

  const isPdf = file.type === "application/pdf";
  const isDocx = file.type === DOCX_MIME || file.name.toLowerCase().endsWith(".docx");
  if (!isPdf && !isDocx) {
    return NextResponse.json(
      { error: `Підтримуються тільки PDF і Word (.docx). Отримано "${file.type || file.name}".` },
      { status: 400 },
    );
  }

  const buffer = Buffer.from(await file.arrayBuffer());

  try {
    const report = isPdf
      ? await extractProducersReport({ kind: "file", mimeType: file.type, data: buffer })
      : await extractProducersReport({ kind: "text", text: await extractTextFromDocx(buffer) });
    return NextResponse.json(report);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Невідома помилка екстракції.";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
