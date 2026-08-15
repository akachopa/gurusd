import type { AIProvider } from "./types";
import { LocalFallbackProvider } from "./providers/local";
import { OpenAIProvider } from "./providers/openai";

export function createAIProvider(): AIProvider {
  const provider = (process.env.AI_PROVIDER || "openai").toLowerCase();
  const apiKey = process.env.AI_API_KEY || "";
  const model = process.env.AI_MODEL || "gpt-4o-mini";

  if (!apiKey) {
    return new LocalFallbackProvider();
  }

  if (provider === "openai" || provider === "openrouter") {
    return new OpenAIProvider(apiKey, model);
  }

  return new OpenAIProvider(apiKey, model);
}
