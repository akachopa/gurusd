import { prisma } from "@/lib/db";
import { aiService } from "@/lib/ai";
import { generateRoomCode } from "@/lib/utils";
import type { SessionUser } from "@/types";
import { analyticsService } from "./analytics-service";
import { libraryService } from "./library-service";
import type { QuestionType } from "@prisma/client";

export class QuizService {
  async list(user: SessionUser) {
    return prisma.quiz.findMany({
      where: {
        deletedAt: null,
        schoolId: user.schoolId ?? "__none__",
        ...(user.role === "TEACHER" ? { teacherId: user.id } : {}),
      },
      include: { questions: { orderBy: { order: "asc" } }, sessions: true },
      orderBy: { updatedAt: "desc" },
    });
  }

  async get(id: string) {
    return prisma.quiz.findFirst({
      where: { id, deletedAt: null },
      include: { questions: { orderBy: { order: "asc" } }, sessions: true },
    });
  }

  async createFromAI(
    user: SessionUser,
    input: { grade: number; subject: string; topic: string; count: number },
  ) {
    if (!user.schoolId) throw new Error("Sekolah belum terhubung");
    const generated = await aiService.generateQuiz({
      teacherId: user.id,
      schoolId: user.schoolId,
      ...input,
    });
    const quiz = await prisma.quiz.create({
      data: {
        schoolId: user.schoolId,
        teacherId: user.id,
        title: generated.title,
        subject: input.subject,
        topic: input.topic,
        grade: input.grade,
        published: true,
        questions: {
          create: generated.questions.map((q, index) => ({
            order: index + 1,
            type: (q.type as QuestionType) || "MULTIPLE_CHOICE",
            prompt: q.prompt,
            optionsJson: q.options ? JSON.stringify(q.options) : null,
            answer: q.answer,
            imageHint: q.imageHint,
          })),
        },
      },
      include: { questions: { orderBy: { order: "asc" } } },
    });
    await libraryService.addQuiz(user, quiz.id, quiz.title);
    await analyticsService.track("quiz_created", user.id, user.schoolId, { topic: input.topic });
    return quiz;
  }

  async startSession(quizId: string) {
    return prisma.quizSession.create({
      data: {
        quizId,
        roomCode: generateRoomCode(),
        status: "live",
        startedAt: new Date(),
      },
    });
  }

  async join(roomCode: string, nickname: string) {
    const session = await prisma.quizSession.findUnique({ where: { roomCode } });
    if (!session) throw new Error("Kode kuis tidak ditemukan");
    return prisma.quizParticipant.create({
      data: { sessionId: session.id, nickname },
    });
  }
}

export const quizService = new QuizService();
