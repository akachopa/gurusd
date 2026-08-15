import { prisma } from "@/lib/db";
import type { SessionUser } from "@/types";
import { assertSchoolScope, canViewSensitiveStudent } from "@/lib/permissions";

export class StudentService {
  async get(user: SessionUser, id: string) {
    const student = await prisma.student.findFirst({
      where: { id, deletedAt: null },
      include: {
        classrooms: { include: { classroom: true } },
        progress: true,
        notes: { orderBy: { createdAt: "desc" }, take: 10 },
        assessmentResults: { include: { assessment: true }, orderBy: { assessedAt: "desc" }, take: 12 },
        parentMessages: { orderBy: { createdAt: "desc" }, take: 5 },
      },
    });
    if (!student) return null;
    assertSchoolScope(user, student.schoolId);
    if (!canViewSensitiveStudent(user)) {
      return { ...student, parentPhone: null, parentName: null };
    }
    return student;
  }

  async create(
    user: SessionUser,
    data: {
      name: string;
      nis?: string;
      gender?: string;
      parentName?: string;
      parentPhone?: string;
      classroomId: string;
    },
  ) {
    if (!user.schoolId) throw new Error("Sekolah belum terhubung");
    const classroom = await prisma.classroom.findUnique({ where: { id: data.classroomId } });
    if (!classroom) throw new Error("Kelas tidak ditemukan");
    assertSchoolScope(user, classroom.schoolId);
    const student = await prisma.student.create({
      data: {
        schoolId: user.schoolId,
        name: data.name,
        nis: data.nis,
        gender: data.gender,
        parentName: data.parentName,
        parentPhone: data.parentPhone,
        classrooms: { create: { classroomId: data.classroomId } },
      },
    });
    return student;
  }

  async search(user: SessionUser, q: string) {
    return prisma.student.findMany({
      where: {
        deletedAt: null,
        schoolId: user.schoolId ?? "__none__",
        name: { contains: q },
      },
      take: 10,
    });
  }
}

export const studentService = new StudentService();
