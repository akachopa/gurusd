import { prisma } from "@/lib/db";
import { aiService } from "@/lib/ai";
import type { SessionUser } from "@/types";

export class NoteService {
  async create(user: SessionUser, studentId: string, rawText: string) {
    if (!user.schoolId) throw new Error("Sekolah belum terhubung");
    const structured = await aiService.structureNote({
      teacherId: user.id,
      schoolId: user.schoolId,
      rawText,
    });
    return prisma.studentNote.create({
      data: {
        schoolId: user.schoolId,
        teacherId: user.id,
        studentId,
        rawText,
        aspect: structured.aspect,
        progressLabel: structured.progress,
        strength: structured.strength,
        needsImprovement: structured.needsImprovement,
        recommendation: structured.recommendation,
      },
    });
  }

  async update(
    id: string,
    data: Partial<{
      aspect: string;
      progressLabel: string;
      strength: string;
      needsImprovement: string;
      recommendation: string;
    }>,
  ) {
    return prisma.studentNote.update({ where: { id }, data });
  }
}

export const noteService = new NoteService();
