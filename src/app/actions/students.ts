"use server";

import { revalidatePath } from "next/cache";
import { requireUser } from "@/lib/auth/session";
import { assessmentInputSchema, classSchema, noteSchema, studentSchema } from "@/lib/validation/schemas";
import { classService } from "@/services/class-service";
import { studentService } from "@/services/student-service";
import { assessmentService } from "@/services/assessment-service";
import { noteService } from "@/services/note-service";
import { parentMessageService } from "@/services/parent-message-service";
import { redirect } from "next/navigation";

export async function createClassAction(formData: FormData) {
  const user = await requireUser();
  const parsed = classSchema.safeParse({
    name: formData.get("name"),
    grade: formData.get("grade"),
  });
  if (!parsed.success) return { error: "Nama kelas dan jenjang wajib diisi." };
  const classroom = await classService.create(user, parsed.data);
  revalidatePath("/classes");
  redirect(`/classes/${classroom.id}`);
}

export async function createStudentAction(formData: FormData) {
  const user = await requireUser();
  const parsed = studentSchema.safeParse({
    name: formData.get("name"),
    nis: formData.get("nis") || undefined,
    gender: formData.get("gender") || undefined,
    parentName: formData.get("parentName") || undefined,
    parentPhone: formData.get("parentPhone") || undefined,
    classroomId: formData.get("classroomId"),
  });
  if (!parsed.success) return { error: "Nama murid wajib diisi." };
  await studentService.create(user, parsed.data);
  revalidatePath(`/classes/${parsed.data.classroomId}`);
}

export async function createAssessmentAction(formData: FormData) {
  const user = await requireUser();
  const classroomId = String(formData.get("classroomId") ?? "");
  const raw = String(formData.get("results") ?? "[]");
  let results: { studentId: string; score: number; teacherNote?: string }[] = [];
  try {
    results = JSON.parse(raw);
  } catch {
    return { error: "Data nilai belum lengkap." };
  }
  const parsed = assessmentInputSchema.safeParse({
    classroomId,
    lessonPlanId: formData.get("lessonPlanId") || undefined,
    title: formData.get("title"),
    topic: formData.get("topic"),
    source: formData.get("source") || "manual",
    results,
  });
  if (!parsed.success) return { error: "Lengkapi asesmen kelas." };
  const assessment = await assessmentService.create(user, parsed.data);
  redirect(`/assessment/${assessment.id}`);
}

export async function createNoteAction(formData: FormData) {
  const user = await requireUser();
  const parsed = noteSchema.safeParse({
    studentId: formData.get("studentId"),
    rawText: formData.get("rawText"),
  });
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? "Catatan terlalu singkat." };
  const note = await noteService.create(user, parsed.data.studentId, parsed.data.rawText);
  revalidatePath(`/students/${parsed.data.studentId}`);
  return { id: note.id, note };
}

export async function parentMessageAction(formData: FormData) {
  const user = await requireUser();
  const studentId = String(formData.get("studentId") ?? "");
  const note = String(formData.get("note") ?? "");
  const message = await parentMessageService.draft(user, studentId, note);
  revalidatePath(`/students/${studentId}`);
  return { id: message.id, body: message.body };
}

export async function sendParentMessageAction(id: string) {
  await requireUser();
  await parentMessageService.send(id);
}

export async function generateRemedialAction(studentName: string, topic: string) {
  const user = await requireUser();
  return assessmentService.remedialForStudent(user, studentName, topic);
}
