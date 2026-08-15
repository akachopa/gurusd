"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth/session";
import { activitySchema, explainSchema, quizSchema, worksheetSchema } from "@/lib/validation/schemas";
import { activityService } from "@/services/activity-service";
import { worksheetService } from "@/services/worksheet-service";
import { quizService } from "@/services/quiz-service";
import { aiService } from "@/lib/ai";
import { prisma } from "@/lib/db";

export async function explainAction(formData: FormData) {
  const user = await requireUser();
  const parsed = explainSchema.safeParse({
    topic: formData.get("topic"),
    grade: formData.get("grade"),
  });
  if (!parsed.success) return { error: "Tulis topik yang ingin dijelaskan." };
  try {
    const result = await aiService.explainForKids({
      teacherId: user.id,
      schoolId: user.schoolId,
      ...parsed.data,
    });
    return { result };
  } catch {
    return { error: "Penjelasan belum berhasil dibuat. Coba lagi atau ubah topiknya." };
  }
}

export async function createActivityAction(formData: FormData) {
  const user = await requireUser();
  const parsed = activitySchema.safeParse({
    grade: formData.get("grade"),
    subject: formData.get("subject") || undefined,
    topic: formData.get("topic"),
    durationMinutes: formData.get("durationMinutes") || 10,
    participant: formData.get("participant") || "WHOLE_CLASS",
    location: formData.get("location") || "INDOOR",
    tools: formData.get("tools") || "none",
    type: formData.get("type") || "GAME",
  });
  if (!parsed.success) return { error: "Lengkapi filter aktivitas." };
  try {
    const activity = await activityService.createFromAI(user, parsed.data);
    revalidatePath("/activities");
    return { id: activity.id };
  } catch {
    return { error: "Aktivitas belum berhasil dibuat. Coba lagi." };
  }
}

export async function boredClassAction(topic: string, grade = 4) {
  const user = await requireUser();
  try {
    const activity = await activityService.createFromAI(user, {
      grade,
      topic: topic || "materi hari ini",
      durationMinutes: 4,
      participant: "WHOLE_CLASS",
      location: "INDOOR",
      tools: "none",
      type: "ICE_BREAKER",
      isBoredRescue: true,
    });
    revalidatePath("/activities");
    return { id: activity.id };
  } catch {
    return { error: "Aktivitas penyegar belum berhasil dibuat." };
  }
}

export async function createWorksheetAction(formData: FormData) {
  const user = await requireUser();
  const parsed = worksheetSchema.safeParse({
    grade: formData.get("grade"),
    subject: formData.get("subject"),
    topic: formData.get("topic"),
    count: formData.get("count") || 8,
    difficulty: formData.get("difficulty") || "MEDIUM",
    questionType: formData.get("questionType") || "MIXED",
  });
  if (!parsed.success) return { error: "Lengkapi data worksheet." };
  try {
    const worksheet = await worksheetService.createFromAI(user, parsed.data);
    redirect(`/worksheets/${worksheet.id}`);
  } catch (error) {
    if (error instanceof Error && error.message.includes("NEXT_REDIRECT")) throw error;
    return { error: "Worksheet belum berhasil dibuat. Coba lagi atau ubah topik." };
  }
}

export async function createQuizAction(formData: FormData) {
  const user = await requireUser();
  const parsed = quizSchema.safeParse({
    grade: formData.get("grade"),
    subject: formData.get("subject"),
    topic: formData.get("topic"),
    count: formData.get("count") || 6,
  });
  if (!parsed.success) return { error: "Lengkapi data kuis." };
  try {
    const quiz = await quizService.createFromAI(user, parsed.data);
    redirect(`/quizzes/${quiz.id}`);
  } catch (error) {
    if (error instanceof Error && error.message.includes("NEXT_REDIRECT")) throw error;
    return { error: "Kuis belum berhasil dibuat. Coba lagi." };
  }
}

export async function startQuizAction(quizId: string) {
  await requireUser();
  const session = await quizService.startSession(quizId);
  redirect(`/quizzes/${quizId}?room=${session.roomCode}`);
}

export async function chatAction(message: string) {
  const user = await requireUser();
  const lesson = await prisma.lessonPlan.findFirst({
    where: { teacherId: user.id, deletedAt: null },
    orderBy: { updatedAt: "desc" },
  });
  const text = await aiService.chat({
    teacherId: user.id,
    schoolId: user.schoolId,
    message,
    context: lesson ? `${user.name}, ${user.schoolName}, ${lesson.topic}` : `${user.name}`,
  });
  return { text };
}
