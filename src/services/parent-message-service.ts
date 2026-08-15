import { prisma } from "@/lib/db";
import { aiService } from "@/lib/ai";
import type { SessionUser } from "@/types";

export class ParentMessageService {
  async draft(user: SessionUser, studentId: string, note: string) {
    if (!user.schoolId) throw new Error("Sekolah belum terhubung");
    const student = await prisma.student.findUnique({ where: { id: studentId } });
    if (!student) throw new Error("Murid tidak ditemukan");
    const generated = await aiService.parentMessage({
      teacherId: user.id,
      schoolId: user.schoolId,
      studentName: student.name,
      note,
    });
    return prisma.parentMessage.create({
      data: {
        schoolId: user.schoolId,
        teacherId: user.id,
        studentId,
        body: generated.body,
        status: "draft",
      },
    });
  }

  async update(id: string, body: string) {
    return prisma.parentMessage.update({ where: { id }, data: { body } });
  }

  async send(id: string) {
    return prisma.parentMessage.update({
      where: { id },
      data: { status: "sent", sentAt: new Date() },
    });
  }
}

export const parentMessageService = new ParentMessageService();
