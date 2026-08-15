import type { ZodType } from "zod";
import { prisma } from "@/lib/db";
import { createAIProvider } from "./factory";
import { promptService } from "./prompt-service";
import { assertSafePrompt } from "./safety";
import {
  activityResultSchema,
  explainKidsSchema,
  parentMessageSchema,
  quizResultSchema,
  remedialSchema,
  studentNoteAISchema,
  teachingPlanSchema,
  worksheetResultSchema,
  type ActivityResult,
  type ExplainKids,
  type ParentMessageAI,
  type QuizResult,
  type RemedialResult,
  type StudentNoteAI,
  type TeachingPlan,
  type WorksheetResult,
} from "./schemas";
import {
  fallbackActivity,
  fallbackExplain,
  fallbackQuiz,
  fallbackTeachingPlan,
  fallbackWorksheet,
} from "./fallback";

async function parseWithRetry<T>(
  schema: ZodType<T>,
  produce: () => Promise<unknown>,
  fallback: T,
): Promise<T> {
  for (let i = 0; i < 2; i += 1) {
    try {
      const raw = await produce();
      const parsed = schema.safeParse(raw);
      if (parsed.success) return parsed.data;
    } catch {
      // retry
    }
  }
  return fallback;
}

export class AIService {
  private provider = createAIProvider();

  async generateTeachingPlan(input: {
    teacherId: string;
    schoolId?: string | null;
    topic: string;
    subject: string;
    grade: number;
    objective?: string;
    durationMinutes: number;
    studentCount: number;
    activityType?: string;
  }): Promise<TeachingPlan> {
    assertSafePrompt(`${input.topic} ${input.subject}`);
    const fallback = fallbackTeachingPlan(input);
    const prompt = await promptService.render("TEACHING_PLAN", input);

    const result = await parseWithRetry(
      teachingPlanSchema,
      async () =>
        this.provider.generateStructured<TeachingPlan>({
          system: `${prompt.system}\nBalas HANYA JSON sesuai schema teaching plan.`,
          user: `${prompt.user}\n\nSchema keys: title, objectives, indicators, concepts, steps, worksheet, quiz, remedial, enrichment, media`,
        }),
      fallback,
    );

    await this.log(input.teacherId, input.schoolId, "TEACHING_PLAN", input, result);
    return result;
  }

  async explainForKids(input: {
    teacherId: string;
    schoolId?: string | null;
    topic: string;
    grade: number;
  }): Promise<ExplainKids> {
    assertSafePrompt(input.topic);
    const fallback = fallbackExplain(input.topic, input.grade);
    const prompt = await promptService.render("EXPLAIN_KIDS", input);
    const result = await parseWithRetry(
      explainKidsSchema,
      async () =>
        this.provider.generateStructured<ExplainKids>({
          system: `${prompt.system}\nBalas JSON: explanation, analogy, dailyExample, hookQuestions, miniActivity, visualVersion`,
          user: prompt.user,
        }),
      fallback,
    );
    await this.log(input.teacherId, input.schoolId, "EXPLAIN_KIDS", input, result);
    return result;
  }

  async generateActivity(input: {
    teacherId: string;
    schoolId?: string | null;
    topic: string;
    durationMinutes: number;
    grade: number;
    type?: string;
  }): Promise<ActivityResult> {
    assertSafePrompt(input.topic);
    const fallback = fallbackActivity(input.topic, input.durationMinutes);
    const prompt = await promptService.render("ACTIVITY_GENERATOR", input);
    const result = await parseWithRetry(
      activityResultSchema,
      async () =>
        this.provider.generateStructured<ActivityResult>({
          system: `${prompt.system}\nBalas JSON activity.`,
          user: prompt.user,
        }),
      fallback,
    );
    await this.log(input.teacherId, input.schoolId, "ACTIVITY_GENERATOR", input, result);
    return result;
  }

  async generateWorksheet(input: {
    teacherId: string;
    schoolId?: string | null;
    topic: string;
    subject: string;
    count: number;
    grade: number;
  }): Promise<WorksheetResult> {
    assertSafePrompt(input.topic);
    const fallback = fallbackWorksheet(input.topic, input.subject, input.count);
    const prompt = await promptService.render("WORKSHEET", input);
    const result = await parseWithRetry(
      worksheetResultSchema,
      async () =>
        this.provider.generateStructured<WorksheetResult>({
          system: `${prompt.system}\nBalas JSON worksheet.`,
          user: prompt.user,
        }),
      fallback,
    );
    await this.log(input.teacherId, input.schoolId, "WORKSHEET", input, result);
    return result;
  }

  async generateQuiz(input: {
    teacherId: string;
    schoolId?: string | null;
    topic: string;
    subject: string;
    count: number;
    grade: number;
  }): Promise<QuizResult> {
    assertSafePrompt(input.topic);
    const fallback = fallbackQuiz(input.topic, input.subject, input.count);
    const prompt = await promptService.render("QUIZ", input);
    const result = await parseWithRetry(
      quizResultSchema,
      async () =>
        this.provider.generateStructured<QuizResult>({
          system: `${prompt.system}\nBalas JSON quiz.`,
          user: prompt.user,
        }),
      fallback,
    );
    await this.log(input.teacherId, input.schoolId, "QUIZ", input, result);
    return result;
  }

  async generateRemedial(input: {
    teacherId: string;
    schoolId?: string | null;
    studentName: string;
    topic: string;
    mastered: string[];
    notMastered: string[];
  }): Promise<RemedialResult> {
    const fallback = {
      title: `Latihan untuk ${input.studentName}`,
      mastered: input.mastered,
      notMastered: input.notMastered,
      recommendation: `Fokus pada ${input.notMastered.join(", ") || input.topic} dengan contoh yang lebih sederhana.`,
      exercises: [
        `Jelaskan ${input.topic} memakai 1 benda nyata.`,
        "Kerjakan 3 soal yang lebih mudah.",
        "Ceritakan kembali ide utama kepada guru.",
      ],
    };
    const prompt = await promptService.render("REMEDIAL", input);
    const result = await parseWithRetry(
      remedialSchema,
      async () =>
        this.provider.generateStructured<RemedialResult>({
          system: `${prompt.system}\nBalas JSON remedial.`,
          user: prompt.user,
        }),
      fallback,
    );
    await this.log(input.teacherId, input.schoolId, "REMEDIAL", input, result);
    return result;
  }

  async structureNote(input: {
    teacherId: string;
    schoolId?: string | null;
    rawText: string;
  }): Promise<StudentNoteAI> {
    assertSafePrompt(input.rawText);
    const fallback = {
      aspect: "Perkembangan belajar",
      progress: "Meningkat",
      strength: "Usaha dan keberanian mencoba",
      needsImprovement: "Latihan yang lebih teratur",
      recommendation: "Pendampingan singkat 10 menit di rumah atau di kelas.",
    };
    const prompt = await promptService.render("STUDENT_NOTE", { rawText: input.rawText });
    const result = await parseWithRetry(
      studentNoteAISchema,
      async () =>
        this.provider.generateStructured<StudentNoteAI>({
          system: `${prompt.system}\nBalas JSON catatan murid.`,
          user: prompt.user,
        }),
      fallback,
    );
    await this.log(input.teacherId, input.schoolId, "STUDENT_NOTE", input, result);
    return result;
  }

  async parentMessage(input: {
    teacherId: string;
    schoolId?: string | null;
    studentName: string;
    note: string;
  }): Promise<ParentMessageAI> {
    const fallback = {
      body: `Hari ini ${input.studentName} menunjukkan perkembangan yang baik. ${input.note}\n\nDi rumah, Ayah/Bunda dapat membantu dengan latihan singkat 10 menit yang menyenangkan.`,
    };
    const prompt = await promptService.render("PARENT_MESSAGE", input);
    const result = await parseWithRetry(
      parentMessageSchema,
      async () =>
        this.provider.generateStructured<ParentMessageAI>({
          system: `${prompt.system}\nBalas JSON { body }. Jangan mengirim otomatis.`,
          user: prompt.user,
        }),
      fallback,
    );
    await this.log(input.teacherId, input.schoolId, "PARENT_MESSAGE", input, result);
    return result;
  }

  async chat(input: {
    teacherId: string;
    schoolId?: string | null;
    message: string;
    context?: string;
  }) {
    assertSafePrompt(input.message);
    const prompt = await promptService.render("AI_TEACHER_CHAT", {
      message: input.message,
      context: input.context ?? "",
    });
    const provider = createAIProvider();
    if (provider.name === "local") {
      const text = `Saya bantu merancang pembelajaran yang sederhana.\n\nUntuk pertanyaan: "${input.message}"\n\nSaran praktis:\n1. Mulai dari contoh yang anak kenal.\n2. Jelaskan dalam 3 langkah.\n3. Ajak siswa mencoba, bukan hanya mendengar.\n4. Tutup dengan 1 pertanyaan pemantik.\n\n${input.context ? `Konteks kelas: ${input.context}` : ""}`;
      await this.log(input.teacherId, input.schoolId, "AI_TEACHER_CHAT", input, { text });
      return text;
    }
    const result = await provider.generateText({
      system: prompt.system,
      user: prompt.user,
    });
    await this.log(input.teacherId, input.schoolId, "AI_TEACHER_CHAT", input, result);
    return result.text;
  }

  private async log(
    teacherId: string,
    schoolId: string | null | undefined,
    kind: string,
    input: unknown,
    output: unknown,
  ) {
    await prisma.aIGeneration.create({
      data: {
        teacherId,
        schoolId: schoolId ?? undefined,
        kind,
        promptKey: kind,
        inputJson: JSON.stringify(input),
        outputJson: JSON.stringify(output),
        provider: this.provider.name,
        model: process.env.AI_MODEL ?? "local",
        success: true,
      },
    });
    await prisma.usageLog.create({
      data: {
        userId: teacherId,
        schoolId: schoolId ?? undefined,
        event: "ai_generation",
        metaJson: JSON.stringify({ kind }),
      },
    });
  }
}

export const aiService = new AIService();
