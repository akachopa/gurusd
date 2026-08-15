import { getSessionUser } from "@/lib/auth/session";
import { prisma } from "@/lib/db";
import { Card } from "@/components/ui/card";
import { redirect } from "next/navigation";

export default async function AdminPage() {
  const user = await getSessionUser();
  if (!user || user.role !== "SUPER_ADMIN") redirect("/dashboard");

  const [teachers, lessons, worksheets, quizzes, generations] = await Promise.all([
    prisma.user.count({ where: { role: "TEACHER", deletedAt: null } }),
    prisma.lessonPlan.count({ where: { deletedAt: null } }),
    prisma.worksheet.count({ where: { deletedAt: null } }),
    prisma.quiz.count({ where: { deletedAt: null } }),
    prisma.aIGeneration.count(),
  ]);

  return (
    <div className="space-y-5">
      <h1 className="text-3xl font-extrabold text-navy">Statistik Platform</h1>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        <Card><p className="text-sm text-muted">Guru</p><p className="text-3xl font-extrabold">{teachers}</p></Card>
        <Card><p className="text-sm text-muted">Lesson Created</p><p className="text-3xl font-extrabold">{lessons}</p></Card>
        <Card><p className="text-sm text-muted">Worksheet Created</p><p className="text-3xl font-extrabold">{worksheets}</p></Card>
        <Card><p className="text-sm text-muted">Quiz Created</p><p className="text-3xl font-extrabold">{quizzes}</p></Card>
        <Card><p className="text-sm text-muted">AI Generations</p><p className="text-3xl font-extrabold">{generations}</p></Card>
      </div>
    </div>
  );
}
