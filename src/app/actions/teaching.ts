"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth/session";
import { teachingPlannerSchema } from "@/lib/validation/schemas";
import { lessonService } from "@/services/lesson-service";

export async function createLessonAction(formData: FormData) {
  const user = await requireUser();
  const parsed = teachingPlannerSchema.safeParse({
    classroomId: formData.get("classroomId") || undefined,
    subjectId: formData.get("subjectId") || undefined,
    grade: formData.get("grade"),
    subject: formData.get("subject"),
    topic: formData.get("topic"),
    objective: formData.get("objective") || undefined,
    durationMinutes: formData.get("durationMinutes") || 70,
    studentCount: formData.get("studentCount") || 28,
    activityType: formData.get("activityType") || undefined,
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Lengkapi data materi." };
  }
  try {
    const lesson = await lessonService.createFromAI(user, parsed.data);
    revalidatePath("/dashboard");
    redirect(`/lessons/${lesson.id}`);
  } catch (error) {
    if (error instanceof Error && error.message.includes("NEXT_REDIRECT")) throw error;
    return {
      error:
        error instanceof Error && error.message.includes("aman")
          ? error.message
          : "Materi belum berhasil dibuat. Coba lagi atau ubah topik pembelajaran.",
    };
  }
}

export async function updateStepAction(formData: FormData) {
  const user = await requireUser();
  const id = String(formData.get("stepId") ?? "");
  await lessonService.updateStep(user, id, {
    title: String(formData.get("title") ?? ""),
    content: String(formData.get("content") ?? ""),
    teacherInstruction: String(formData.get("teacherInstruction") ?? ""),
    question: String(formData.get("question") ?? ""),
    tips: String(formData.get("tips") ?? ""),
    visual: String(formData.get("visual") ?? ""),
  });
  const lessonId = String(formData.get("lessonId") ?? "");
  revalidatePath(`/lessons/${lessonId}`);
  revalidatePath(`/teach/${lessonId}`);
}

export async function startTeachAction(lessonId: string) {
  const user = await requireUser();
  await lessonService.startTeaching(user, lessonId);
  redirect(`/teach/${lessonId}`);
}

export async function saveLessonAction(formData: FormData) {
  const user = await requireUser();
  const id = String(formData.get("lessonId") ?? "");
  await lessonService.updateLesson(user, id, {
    title: String(formData.get("title") ?? ""),
    objective: String(formData.get("objective") ?? ""),
    status: "READY",
  });
  revalidatePath(`/lessons/${id}`);
}
