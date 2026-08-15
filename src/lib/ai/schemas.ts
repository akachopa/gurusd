import { z } from "zod";

export const lessonStepSchema = z.object({
  type: z.enum(["hook", "explain", "visual", "question", "activity", "quiz", "summary"]),
  title: z.string(),
  duration: z.number().default(5),
  teacher_instruction: z.string(),
  content: z.string(),
  questions: z.array(z.string()).default([]),
  tips: z.array(z.string()).default([]),
  visual: z.string().optional(),
});

export const teachingPlanSchema = z.object({
  title: z.string(),
  objectives: z.array(z.string()),
  indicators: z.array(z.string()),
  concepts: z.array(z.string()),
  steps: z.array(lessonStepSchema).min(5),
  worksheet: z.array(z.string()),
  quiz: z.array(
    z.object({
      question: z.string(),
      options: z.array(z.string()).optional(),
      answer: z.string(),
    }),
  ),
  remedial: z.array(z.string()),
  enrichment: z.array(z.string()),
  media: z.array(z.string()).default([]),
});

export const explainKidsSchema = z.object({
  explanation: z.string(),
  analogy: z.string(),
  dailyExample: z.string(),
  hookQuestions: z.array(z.string()),
  miniActivity: z.string(),
  visualVersion: z.string(),
});

export const activityResultSchema = z.object({
  title: z.string(),
  goal: z.string(),
  durationMinutes: z.number(),
  steps: z.array(z.string()),
  teacherTips: z.array(z.string()),
  materials: z.array(z.string()),
});

export const worksheetResultSchema = z.object({
  title: z.string(),
  instructions: z.string(),
  questions: z.array(
    z.object({
      type: z.string(),
      prompt: z.string(),
      options: z.array(z.string()).optional(),
      answer: z.string(),
      hint: z.string().optional(),
    }),
  ),
});

export const quizResultSchema = z.object({
  title: z.string(),
  questions: z.array(
    z.object({
      type: z.string(),
      prompt: z.string(),
      options: z.array(z.string()).optional(),
      answer: z.string(),
      imageHint: z.string().optional(),
    }),
  ),
});

export const assessmentAnalysisSchema = z.object({
  summary: z.string(),
  groupA: z.object({
    title: z.string(),
    studentIds: z.array(z.string()),
    recommendation: z.string(),
  }),
  groupB: z.object({
    title: z.string(),
    studentIds: z.array(z.string()),
    recommendation: z.string(),
  }),
  groupC: z.object({
    title: z.string(),
    studentIds: z.array(z.string()),
    recommendation: z.string(),
  }),
});

export const remedialSchema = z.object({
  title: z.string(),
  mastered: z.array(z.string()),
  notMastered: z.array(z.string()),
  recommendation: z.string(),
  exercises: z.array(z.string()),
});

export const studentNoteAISchema = z.object({
  aspect: z.string(),
  progress: z.string(),
  strength: z.string(),
  needsImprovement: z.string(),
  recommendation: z.string(),
});

export const parentMessageSchema = z.object({
  body: z.string(),
});

export type TeachingPlan = z.infer<typeof teachingPlanSchema>;
export type ExplainKids = z.infer<typeof explainKidsSchema>;
export type ActivityResult = z.infer<typeof activityResultSchema>;
export type WorksheetResult = z.infer<typeof worksheetResultSchema>;
export type QuizResult = z.infer<typeof quizResultSchema>;
export type AssessmentAnalysis = z.infer<typeof assessmentAnalysisSchema>;
export type RemedialResult = z.infer<typeof remedialSchema>;
export type StudentNoteAI = z.infer<typeof studentNoteAISchema>;
export type ParentMessageAI = z.infer<typeof parentMessageSchema>;
