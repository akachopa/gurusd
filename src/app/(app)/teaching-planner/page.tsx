import { prisma } from "@/lib/db";
import { getSessionUser } from "@/lib/auth/session";
import { PlannerForm } from "@/features/lessons/planner-form";

export default async function TeachingPlannerPage() {
  const user = await getSessionUser();
  if (!user) return null;
  const classrooms = await prisma.classroom.findMany({
    where: {
      deletedAt: null,
      schoolId: user.schoolId ?? "__none__",
      teachers: { some: { userId: user.id } },
    },
    orderBy: { name: "asc" },
  });
  const subjects = await prisma.subject.findMany({
    where: { deletedAt: null, OR: [{ schoolId: user.schoolId }, { isSystem: true }] },
    orderBy: { name: "asc" },
  });

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div>
        <p className="text-sm font-bold text-blue">Siapkan Materi</p>
        <h1 className="text-3xl font-extrabold text-navy">Apa yang ingin Ibu/Bapak ajarkan?</h1>
        <p className="mt-2 text-muted">
          Isi kelas, mapel, dan topik. AI menyusun sesi siap mengajar. Anda tetap bisa mengedit semuanya.
        </p>
      </div>
      <PlannerForm classrooms={classrooms} subjects={subjects} />
    </div>
  );
}
