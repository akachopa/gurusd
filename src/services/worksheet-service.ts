import { prisma } from "@/lib/db";
import { aiService } from "@/lib/ai";
import type { SessionUser } from "@/types";
import { analyticsService } from "./analytics-service";
import { libraryService } from "./library-service";
import type { Difficulty, QuestionType } from "@prisma/client";

export class WorksheetService {
  async list(user: SessionUser) {
    return prisma.worksheet.findMany({
      where: {
        deletedAt: null,
        schoolId: user.schoolId ?? "__none__",
        ...(user.role === "TEACHER" ? { teacherId: user.id } : {}),
      },
      include: { questions: { orderBy: { order: "asc" } } },
      orderBy: { updatedAt: "desc" },
    });
  }

  async get(id: string) {
    return prisma.worksheet.findFirst({
      where: { id, deletedAt: null },
      include: { questions: { orderBy: { order: "asc" } } },
    });
  }

  async createFromAI(
    user: SessionUser,
    input: {
      grade: number;
      subject: string;
      topic: string;
      count: number;
      difficulty: Difficulty;
      questionType: QuestionType;
    },
  ) {
    if (!user.schoolId) throw new Error("Sekolah belum terhubung");
    const generated = await aiService.generateWorksheet({
      teacherId: user.id,
      schoolId: user.schoolId,
      topic: input.topic,
      subject: input.subject,
      count: input.count,
      grade: input.grade,
    });
    const worksheet = await prisma.worksheet.create({
      data: {
        schoolId: user.schoolId,
        teacherId: user.id,
        title: generated.title,
        subject: input.subject,
        topic: input.topic,
        grade: input.grade,
        difficulty: input.difficulty,
        questionType: input.questionType,
        questions: {
          create: generated.questions.map((q, index) => ({
            order: index + 1,
            type: (q.type as QuestionType) || "MIXED",
            prompt: q.prompt,
            optionsJson: q.options ? JSON.stringify(q.options) : null,
            answer: q.answer,
            hint: q.hint,
          })),
        },
      },
      include: { questions: { orderBy: { order: "asc" } } },
    });
    await libraryService.addWorksheet(user, worksheet.id, worksheet.title);
    await analyticsService.track("worksheet_created", user.id, user.schoolId, { topic: input.topic });
    return worksheet;
  }

  async updateQuestion(id: string, prompt: string, answer?: string) {
    return prisma.worksheetQuestion.update({ where: { id }, data: { prompt, answer } });
  }
}

export const worksheetService = new WorksheetService();
