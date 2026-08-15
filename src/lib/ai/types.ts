export type AIInput = {
  system: string;
  user: string;
  temperature?: number;
};

export type AIResponse = {
  text: string;
  tokens?: number;
  provider: string;
  model?: string;
};

export interface AIProvider {
  name: string;
  generateText(input: AIInput): Promise<AIResponse>;
  generateStructured<T>(input: AIInput): Promise<T>;
}
