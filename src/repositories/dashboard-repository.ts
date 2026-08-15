import { prisma } from "@/lib/db";

export async function getDashboardData(userId: string, schoolId: string | null) {
  const classrooms = await prisma.classroom.findMany({
    where: {
      deletedAt: null,
      schoolId: schoolId ?? "__none__",
      teachers: { some: { userId } },
    },
    include: {
      students: true,
      lessonPlans: { where: { deletedAt: null } },
    },
  });

  const studentCount = classrooms.reduce((sum, c) => sum + c.students.length, 0);
  const todayLessons = await prisma.lessonPlan.count({
    where: {
      teacherId: userId,
      deletedAt: null,
      status: { in: ["READY", "TEACHING"] },
    },
  });

  const progressRows = await prisma.studentProgress.findMany({
    where: { classroom: { teachers: { some: { userId } } } },
  });
  const avg =
    progressRows.length > 0
      ? Math.round(progressRows.reduce((sum, row) => sum + row.value, 0) / progressRows.length)
      : 78;

  const recentLessons = await prisma.lessonPlan.findMany({
    where: { teacherId: userId, deletedAt: null },
    orderBy: { updatedAt: "desc" },
    take: 5,
    include: { classroom: true },
  });
  const recentWorksheets = await prisma.worksheet.findMany({
    where: { teacherId: userId, deletedAt: null },
    orderBy: { createdAt: "desc" },
    take: 3,
  });
  const recentQuizzes = await prisma.quiz.findMany({
    where: { teacherId: userId, deletedAt: null },
    orderBy: { createdAt: "desc" },
    take: 3,
  });
  const schedule = await prisma.scheduleItem.findMany({
    where: { teacherId: userId },
    orderBy: { startTime: "asc" },
  });
  const notifications = await prisma.notification.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    take: 6,
  });

  return {
    classrooms,
    studentCount,
    todayLessons,
    avg,
    recentLessons,
    recentWorksheets,
    recentQuizzes,
    schedule,
    notifications,
  };
}
