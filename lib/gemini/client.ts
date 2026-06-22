import { GoogleGenAI } from "@google/genai";

let client: GoogleGenAI | null = null;

/** Lazily-created singleton so the API key is only required once a request actually needs Gemini. */
export function getGeminiClient(): GoogleGenAI {
  if (!client) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not set. Copy .env.example to .env.local and add your key.");
    }
    client = new GoogleGenAI({ apiKey });
  }
  return client;
}

export const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-flash-latest";
