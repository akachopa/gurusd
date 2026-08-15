import type { AIInput, AIProvider, AIResponse } from "../types";

function extractJson(text: string) {
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  if (start >= 0 && end > start) {
    return JSON.parse(text.slice(start, end + 1));
  }
  throw new Error("JSON tidak ditemukan");
}

export class LocalFallbackProvider implements AIProvider {
  name = "local";

  async generateText(input: AIInput): Promise<AIResponse> {
    return {
      text: `Berikut rekomendasi singkat untuk guru:\n\n${input.user.slice(0, 280)}\n\nGunakan bahasa sederhana, contoh nyata, dan beri siswa kesempatan mencoba sendiri.`,
      provider: this.name,
      model: "local-fallback",
      tokens: 0,
    };
  }

  async generateStructured<T>(input: AIInput): Promise<T> {
    try {
      return extractJson(input.user) as T;
    } catch {
      const text = await this.generateText(input);
      return { message: text.text } as T;
    }
  }
}
