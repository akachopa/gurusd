import { prisma } from "@/lib/db";
import { SAFETY_SYSTEM } from "./safety";

export class PromptService {
  async getTemplate(key: string) {
    const template = await prisma.aIPromptTemplate.findFirst({
      where: { key, active: true },
      orderBy: { version: "desc" },
    });
    return template;
  }

  async render(key: string, vars: Record<string, string | number | null | undefined | string[]>) {
    const template = await this.getTemplate(key);
    const system = template ? `${SAFETY_SYSTEM}\n\n${template.systemPrompt}` : SAFETY_SYSTEM;
    let user = template?.userPromptTemplate ?? "Buatkan output JSON untuk: {{topic}}";
    for (const [name, value] of Object.entries(vars)) {
      user = user.replaceAll(`{{${name}}}`, Array.isArray(value) ? value.join(", ") : String(value ?? ""));
    }
    return { system, user, key };
  }
}

export const promptService = new PromptService();
