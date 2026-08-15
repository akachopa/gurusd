import { prisma } from "@/lib/db";
import type { SessionUser } from "@/types";
import { assertSchoolScope } from "@/lib/permissions";
import type { LibraryCategory } from "@prisma/client";

export class LibraryService {
  async getOrCreate(user: SessionUser) {
    if (!user.schoolId) throw new Error("Sekolah belum terhubung");
    const existing = await prisma.library.findFirst({
      where: { teacherId: user.id, schoolId: user.schoolId },
    });
    if (existing) return existing;
    return prisma.library.create({
      data: { teacherId: user.id, schoolId: user.schoolId, name: "Library Saya" },
    });
  }

  async list(user: SessionUser, category?: LibraryCategory | "ALL") {
    const library = await this.getOrCreate(user);
    return prisma.libraryItem.findMany({
      where: {
        libraryId: library.id,
        archived: false,
        ...(category && category !== "ALL" ? { category } : {}),
      },
      include: { lessonPlan: true, worksheet: true, quiz: true },
      orderBy: { updatedAt: "desc" },
    });
  }

  async addLesson(user: SessionUser, lessonPlanId: string, title: string) {
    const library = await this.getOrCreate(user);
    return prisma.libraryItem.create({
      data: {
        libraryId: library.id,
        category: "LESSON_PLAN",
        title,
        itemType: "lesson",
        lessonPlanId,
        refId: lessonPlanId,
      },
    });
  }

  async addWorksheet(user: SessionUser, worksheetId: string, title: string) {
    const library = await this.getOrCreate(user);
    return prisma.libraryItem.create({
      data: {
        libraryId: library.id,
        category: "WORKSHEET",
        title,
        itemType: "worksheet",
        worksheetId,
        refId: worksheetId,
      },
    });
  }

  async addQuiz(user: SessionUser, quizId: string, title: string) {
    const library = await this.getOrCreate(user);
    return prisma.libraryItem.create({
      data: {
        libraryId: library.id,
        category: "QUIZ",
        title,
        itemType: "quiz",
        quizId,
        refId: quizId,
      },
    });
  }

  async toggleFavorite(user: SessionUser, id: string) {
    const item = await prisma.libraryItem.findUnique({
      where: { id },
      include: { library: true },
    });
    if (!item) throw new Error("Item tidak ditemukan");
    assertSchoolScope(user, item.library.schoolId);
    return prisma.libraryItem.update({
      where: { id },
      data: { favorite: !item.favorite, category: !item.favorite ? "FAVORITE" : item.category },
    });
  }

  async archive(user: SessionUser, id: string) {
    const item = await prisma.libraryItem.findUnique({
      where: { id },
      include: { library: true },
    });
    if (!item) throw new Error("Item tidak ditemukan");
    assertSchoolScope(user, item.library.schoolId);
    return prisma.libraryItem.update({ where: { id }, data: { archived: true } });
  }

  async sharedBank(user: SessionUser) {
    return prisma.libraryItem.findMany({
      where: {
        shared: true,
        archived: false,
        library: user.role === "SUPER_ADMIN" ? undefined : { schoolId: user.schoolId ?? "__none__" },
      },
      include: { lessonPlan: true, worksheet: true, quiz: true, library: true },
      orderBy: { updatedAt: "desc" },
    });
  }
}

export const libraryService = new LibraryService();
