import { getSessionUser } from "@/lib/auth/session";
import { prisma } from "@/lib/db";
import { Card } from "@/components/ui/card";

export default async function SchoolPage() {
  const user = await getSessionUser();
  if (!user?.schoolId) return <p>Sekolah belum terhubung.</p>;
  const school = await prisma.school.findUnique({
    where: { id: user.schoolId },
    include: {
      _count: { select: { classrooms: true, students: true, users: true } },
    },
  });
  if (!school) return null;
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-extrabold text-navy">Sekolah</h1>
      <Card>
        <p className="text-2xl font-bold">{school.name}</p>
        <p className="text-muted">{school.city} · NPSN {school.npsn ?? "-"}</p>
        <div className="mt-4 grid grid-cols-3 gap-3 text-center">
          <div><p className="text-2xl font-extrabold">{school._count.classrooms}</p><p className="text-sm text-muted">Kelas</p></div>
          <div><p className="text-2xl font-extrabold">{school._count.students}</p><p className="text-sm text-muted">Murid</p></div>
          <div><p className="text-2xl font-extrabold">{school._count.users}</p><p className="text-sm text-muted">Pengguna</p></div>
        </div>
      </Card>
    </div>
  );
}
