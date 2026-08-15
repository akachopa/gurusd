import { prisma } from "@/lib/db";
import { aiService } from "@/lib/ai";
import type { TeachingPlan } from "@/lib/ai/schemas";
import { analyticsService } from "./analytics-service";
import { libraryService } from "./library-service";
import type { SessionUser } from "@/types";
import { assertSchoolScope } from "@/lib/permissions";
import type { StepType } from "@prisma/client";

const STEP_MAP: Record<string, StepType> = {
  hook: "hook",
  explain: "explain",
  visual: "visual",
  question: "question",
  activity: "activity",
  quiz: "quiz",
  summary: "summary",
};

export class LessonService {
  async list(user: SessionUser) {
    return prisma.lessonPlan.findMany({
      where: {
        deletedAt: null,
        ...(user.role === "SUPER_ADMIN" ? {} : { schoolId: user.schoolId ?? "__none__" }),
        ...(user.role === "TEACHER" ? { teacherId: user.id } : {}),
      },
      include: { classroom: true, subject: true, steps: { orderBy: { order: "asc" } } },
      orderBy: { updatedAt: "desc" },
    });
  }

  async get(user: SessionUser, id: string) {
    const lesson = await prisma.lessonPlan.findFirst({
      where: { id, deletedAt: null },
      include: { classroom: true, subject: true, steps: { orderBy: { order: "asc" } }, teacher: true },
    });
    if (!lesson) return null;
    assertSchoolScope(user, lesson.schoolId);
    return lesson;
  }

  async createFromAI(
    user: SessionUser,
    input: {
      classroomId?: string;
      subjectId?: string;
      grade: number;
      subject: string;
      topic: string;
      objective?: string;
      durationMinutes: number;
      studentCount: number;
      activityType?: string;
    },
  ) {
    if (!user.schoolId && user.role !== "SUPER_ADMIN") {
      throw new Error("Lengkapi onboarding sekolah terlebih dahulu.");
    }
    const schoolId = user.schoolId ?? (await this.ensureDemoSchool());
    const plan = await aiService.generateTeachingPlan({
      teacherId: user.id,
      schoolId,
      ...input,
    });
    const lesson = await this.persistPlan(user, schoolId, input, plan);
    await analyticsService.track("lesson_created", user.id, schoolId, { topic: input.topic });
    await analyticsService.track("ai_generation", user.id, schoolId, { kind: "TEACHING_PLAN" });
    return lesson;
  }

  async persistPlan(
    user: SessionUser,
    schoolId: string,
    input: {
      classroomId?: string;
      subjectId?: string;
      topic: string;
      objective?: string;
      durationMinutes: number;
      studentCount: number;
      activityType?: string;
    },
    plan: TeachingPlan,
  ) {
    const lesson = await prisma.lessonPlan.create({
      data: {
        schoolId,
        teacherId: user.id,
        classroomId: input.classroomId || null,
        subjectId: input.subjectId || null,
        topic: input.topic,
        title: plan.title,
        objective: input.objective || plan.objectives.join(" "),
        durationMinutes: input.durationMinutes,
        studentCount: input.studentCount,
        activityType: input.activityType,
        status: "READY",
        aiGenerated: true,
        indicators: JSON.stringify(plan.indicators),
        concepts: JSON.stringify(plan.concepts),
        worksheetJson: JSON.stringify(plan.worksheet),
        quizJson: JSON.stringify(plan.quiz),
        remedialJson: JSON.stringify(plan.remedial),
        enrichmentJson: JSON.stringify(plan.enrichment),
        mediaJson: JSON.stringify(plan.media),
        steps: {
          create: plan.steps.map((step, index) => ({
            stepType: STEP_MAP[step.type] ?? "explain",
            order: index + 1,
            title: step.title,
            objective: step.teacher_instruction,
            content: step.content,
            teacherInstruction: step.teacher_instruction,
            question: step.questions.join("\n"),
            visual: step.visual,
            tips: step.tips.join("\n"),
            durationMinutes: step.duration,
          })),
        },
      },
      include: { steps: { orderBy: { order: "asc" } }, classroom: true, subject: true },
    });
    await libraryService.addLesson(user, lesson.id, lesson.title);
    return lesson;
  }

  async updateStep(
    user: SessionUser,
    stepId: string,
    data: Partial<{
      title: string;
      content: string;
      teacherInstruction: string;
      question: string;
      tips: string;
      visual: string;
    }>,
  ) {
    const step = await prisma.lessonStep.findUnique({
      where: { id: stepId },
      include: { lessonPlan: true },
    });
    if (!step) throw new Error("Langkah tidak ditemukan");
    assertSchoolScope(user, step.lessonPlan.schoolId);
    return prisma.lessonStep.update({ where: { id: stepId }, data });
  }

  async updateLesson(
    user: SessionUser,
    id: string,
    data: Partial<{ title: string; objective: string; status: "DRAFT" | "READY" | "TEACHING" | "COMPLETED" }>,
  ) {
    const lesson = await this.get(user, id);
    if (!lesson) throw new Error("Materi tidak ditemukan");
    return prisma.lessonPlan.update({ where: { id }, data });
  }

  async startTeaching(user: SessionUser, id: string) {
    const lesson = await this.updateLesson(user, id, { status: "TEACHING" });
    await analyticsService.track("teaching_session_started", user.id, user.schoolId, { lessonId: id });
    return lesson;
  }

  private async ensureDemoSchool() {
    const school = await prisma.school.findFirst({ where: { deletedAt: null } });
    if (!school) throw new Error("Sekolah belum tersedia");
    return school.id;
  }
}

export const lessonService = new LessonService();
