import { prisma } from "@/lib/db";
import { scoreToMastery } from "@/lib/utils";
import type { SessionUser } from "@/types";
import { analyticsService } from "./analytics-service";
import { aiService } from "@/lib/ai";

export function groupByMastery<T extends { masteryLevel: "MASTERED" | "NEEDS_PRACTICE" | "NEEDS_SUPPORT"; studentId: string }>(
  results: T[],
) {
  return {
    mastered: results.filter((r) => r.masteryLevel === "MASTERED"),
    practice: results.filter((r) => r.masteryLevel === "NEEDS_PRACTICE"),
    support: results.filter((r) => r.masteryLevel === "NEEDS_SUPPORT"),
  };
}

export class AssessmentService {
  async list(user: SessionUser) {
    return prisma.assessment.findMany({
      where: {
        deletedAt: null,
        schoolId: user.schoolId ?? "__none__",
      },
      include: {
        classroom: true,
        results: { include: { student: true } },
      },
      orderBy: { createdAt: "desc" },
    });
  }

  async get(id: string) {
    return prisma.assessment.findFirst({
      where: { id, deletedAt: null },
      include: {
        classroom: true,
        results: { include: { student: true } },
      },
    });
  }

  async create(
    user: SessionUser,
    input: {
      classroomId: string;
      lessonPlanId?: string;
      title: string;
      topic: string;
      source: string;
      results: { studentId: string; score: number; teacherNote?: string }[];
    },
  ) {
    if (!user.schoolId) throw new Error("Sekolah belum terhubung");
    const assessment = await prisma.assessment.create({
      data: {
        schoolId: user.schoolId,
        teacherId: user.id,
        classroomId: input.classroomId,
        lessonPlanId: input.lessonPlanId,
        title: input.title,
        topic: input.topic,
        source: input.source,
        results: {
          create: input.results.map((r) => ({
            studentId: r.studentId,
            score: r.score,
            masteryLevel: scoreToMastery(r.score),
            teacherNote: r.teacherNote,
            topic: input.topic,
          })),
        },
      },
      include: { results: { include: { student: true } }, classroom: true },
    });
    await analyticsService.track("assessment_completed", user.id, user.schoolId, {
      assessmentId: assessment.id,
    });
    return assessment;
  }

  analyze(assessment: { results: { studentId: string; masteryLevel: "MASTERED" | "NEEDS_PRACTICE" | "NEEDS_SUPPORT" }[] }) {
    const groups = groupByMastery(assessment.results);
    return {
      total: assessment.results.length,
      mastered: groups.mastered.length,
      practice: groups.practice.length,
      support: groups.support.length,
      groupA: { title: "Pengayaan", studentIds: groups.mastered.map((r) => r.studentId) },
      groupB: { title: "Latihan tambahan", studentIds: groups.practice.map((r) => r.studentId) },
      groupC: { title: "Penjelasan ulang", studentIds: groups.support.map((r) => r.studentId) },
    };
  }

  async remedialForStudent(user: SessionUser, studentName: string, topic: string) {
    const result = await aiService.generateRemedial({
      teacherId: user.id,
      schoolId: user.schoolId,
      studentName,
      topic,
      mastered: [],
      notMastered: [topic],
    });
    await analyticsService.track("remedial_generated", user.id, user.schoolId, { studentName });
    return result;
  }
}

export const assessmentService = new AssessmentService();
