import { prisma } from "@/lib/db";
import type { SessionUser } from "@/types";
import { assertSchoolScope } from "@/lib/permissions";

export class ClassService {
  async list(user: SessionUser) {
    return prisma.classroom.findMany({
      where: {
        deletedAt: null,
        schoolId: user.role === "SUPER_ADMIN" ? undefined : user.schoolId ?? "__none__",
        ...(user.role === "TEACHER" ? { teachers: { some: { userId: user.id } } } : {}),
      },
      include: {
        students: { include: { student: true } },
        teachers: { include: { user: true } },
        _count: { select: { students: true, lessonPlans: true } },
      },
      orderBy: [{ grade: "asc" }, { name: "asc" }],
    });
  }

  async get(user: SessionUser, id: string) {
    const classroom = await prisma.classroom.findFirst({
      where: { id, deletedAt: null },
      include: {
        students: { include: { student: true }, orderBy: { student: { name: "asc" } } },
        teachers: { include: { user: true } },
        lessonPlans: { where: { deletedAt: null }, orderBy: { updatedAt: "desc" }, take: 8 },
        academicYear: true,
      },
    });
    if (!classroom) return null;
    assertSchoolScope(user, classroom.schoolId);
    return classroom;
  }

  async create(user: SessionUser, data: { name: string; grade: number }) {
    if (!user.schoolId) throw new Error("Sekolah belum terhubung");
    const year = await prisma.academicYear.findFirst({
      where: { schoolId: user.schoolId, isActive: true },
    });
    if (!year) throw new Error("Tahun ajaran belum diatur");
    const classroom = await prisma.classroom.create({
      data: {
        schoolId: user.schoolId,
        academicYearId: year.id,
        name: data.name,
        grade: data.grade,
        teachers: { create: { userId: user.id, isHomeroom: true } },
      },
    });
    return classroom;
  }
}

export const classService = new ClassService();
