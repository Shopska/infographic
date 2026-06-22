import mammoth from "mammoth";

/** Plain text from a .docx file — fed to Gemini as text content (no PDF/vision step needed for Word docs). */
export async function extractTextFromDocx(buffer: Buffer): Promise<string> {
  const { value } = await mammoth.extractRawText({ buffer });
  return value;
}
