import type { AIInput, AIProvider, AIResponse } from "../types";

function extractJson(text: string) {
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  if (start >= 0 && end > start) {
    return JSON.parse(text.slice(start, end + 1));
  }
  throw new Error("Respons AI tidak berisi JSON yang valid");
}

export class OpenAIProvider implements AIProvider {
  name = "openai";
  constructor(
    private apiKey: string,
    private model: string,
  ) {}

  private async chat(input: AIInput, json = false) {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${this.apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: this.model,
        temperature: input.temperature ?? 0.6,
        response_format: json ? { type: "json_object" } : undefined,
        messages: [
          { role: "system", content: input.system },
          { role: "user", content: input.user },
        ],
      }),
    });

    if (!response.ok) {
      const err = await response.text();
      throw new Error(err || "Layanan AI sedang sibuk.");
    }

    const data = (await response.json()) as {
      choices?: { message?: { content?: string } }[];
      usage?: { total_tokens?: number };
    };
    const text = data.choices?.[0]?.message?.content ?? "";
    return { text, tokens: data.usage?.total_tokens ?? 0 };
  }

  async generateText(input: AIInput): Promise<AIResponse> {
    const result = await this.chat(input);
    return { ...result, provider: this.name, model: this.model };
  }

  async generateStructured<T>(input: AIInput): Promise<T> {
    const result = await this.chat(input, true);
    try {
      return JSON.parse(result.text) as T;
    } catch {
      return extractJson(result.text) as T;
    }
  }
}
