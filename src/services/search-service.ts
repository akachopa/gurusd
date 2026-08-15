import { prisma } from "@/lib/db";
import type { SessionUser } from "@/types";

export class SearchService {
  async search(user: SessionUser, q: string) {
    const schoolId = user.schoolId ?? "__none__";
    const query = q.trim();
    if (query.length < 2) {
      return { lessons: [], worksheets: [], quizzes: [], activities: [], students: [] };
    }

    const [lessons, worksheets, quizzes, activities, students] = await Promise.all([
      prisma.lessonPlan.findMany({
        where: { schoolId, deletedAt: null, OR: [{ title: { contains: query } }, { topic: { contains: query } }] },
        take: 5,
      }),
      prisma.worksheet.findMany({
        where: { schoolId, deletedAt: null, OR: [{ title: { contains: query } }, { topic: { contains: query } }] },
        take: 5,
      }),
      prisma.quiz.findMany({
        where: { schoolId, deletedAt: null, OR: [{ title: { contains: query } }, { topic: { contains: query } }] },
        take: 5,
      }),
      prisma.activity.findMany({
        where: { teacherId: user.id, deletedAt: null, OR: [{ title: { contains: query } }, { topic: { contains: query } }] },
        take: 5,
      }),
      prisma.student.findMany({
        where: { schoolId, deletedAt: null, name: { contains: query } },
        take: 5,
      }),
    ]);

    return { lessons, worksheets, quizzes, activities, students };
  }
}

export const searchService = new SearchService();
