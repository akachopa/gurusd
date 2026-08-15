import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Email tidak valid"),
  password: z.string().min(6, "Kata sandi minimal 6 karakter"),
});

export const registerSchema = z.object({
  name: z.string().min(2, "Nama terlalu pendek"),
  email: z.string().email("Email tidak valid"),
  password: z.string().min(6, "Kata sandi minimal 6 karakter"),
});

export const onboardingSchema = z.object({
  teacherName: z.string().min(2),
  schoolName: z.string().min(2),
  className: z.string().min(1),
  grade: z.coerce.number().min(1).max(6),
  subjectName: z.string().min(2),
  studentCount: z.coerce.number().min(1).max(50),
});

export const teachingPlannerSchema = z.object({
  classroomId: z.string().optional(),
  subjectId: z.string().optional(),
  grade: z.coerce.number().min(1).max(6),
  subject: z.string().min(2),
  topic: z.string().min(2, "Topik wajib diisi"),
  objective: z.string().optional(),
  durationMinutes: z.coerce.number().min(10).max(180).default(70),
  studentCount: z.coerce.number().min(1).max(50).default(28),
  activityType: z.string().optional(),
});

export const explainSchema = z.object({
  topic: z.string().min(2),
  grade: z.coerce.number().min(1).max(6),
});

export const activitySchema = z.object({
  grade: z.coerce.number().min(1).max(6),
  subject: z.string().optional(),
  topic: z.string().min(2),
  durationMinutes: z.coerce.number().default(10),
  participant: z.enum(["INDIVIDUAL", "GROUP", "WHOLE_CLASS"]).default("WHOLE_CLASS"),
  location: z.enum(["INDOOR", "OUTDOOR"]).default("INDOOR"),
  tools: z.enum(["none", "simple"]).default("none"),
  type: z
    .enum(["GAME", "ICE_BREAKER", "EXPERIMENT", "DISCUSSION", "ROLEPLAY", "PUZZLE", "CHALLENGE"])
    .default("GAME"),
});

export const worksheetSchema = z.object({
  grade: z.coerce.number().min(1).max(6),
  subject: z.string().min(2),
  topic: z.string().min(2),
  count: z.coerce.number().min(3).max(20).default(8),
  difficulty: z.enum(["EASY", "MEDIUM", "HARD"]).default("MEDIUM"),
  questionType: z
    .enum(["MULTIPLE_CHOICE", "FILL", "MATCHING", "TRUE_FALSE", "STORY", "MIXED"])
    .default("MIXED"),
});

export const quizSchema = z.object({
  grade: z.coerce.number().min(1).max(6),
  subject: z.string().min(2),
  topic: z.string().min(2),
  count: z.coerce.number().min(3).max(15).default(6),
});

export const classSchema = z.object({
  name: z.string().min(1),
  grade: z.coerce.number().min(1).max(6),
});

export const studentSchema = z.object({
  name: z.string().min(2),
  nis: z.string().optional(),
  gender: z.string().optional(),
  parentName: z.string().optional(),
  parentPhone: z.string().optional(),
  classroomId: z.string(),
});

export const noteSchema = z.object({
  studentId: z.string(),
  rawText: z.string().min(8, "Tuliskan pengamatan Anda"),
});

export const assessmentInputSchema = z.object({
  classroomId: z.string(),
  lessonPlanId: z.string().optional(),
  title: z.string().min(2),
  topic: z.string().min(2),
  source: z.string().default("manual"),
  results: z.array(
    z.object({
      studentId: z.string(),
      score: z.coerce.number().min(0).max(100),
      teacherNote: z.string().optional(),
    }),
  ),
});
