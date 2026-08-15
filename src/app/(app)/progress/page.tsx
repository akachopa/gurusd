import Link from "next/link";
import { getSessionUser } from "@/lib/auth/session";
import { classService } from "@/services/class-service";
import { ProgressBar } from "@/components/ui/card";

export default async function ProgressIndexPage() {
  const user = await getSessionUser();
  if (!user) return null;
  const classes = await classService.list(user);
  const students = classes.flatMap((c) => c.students.map((s) => ({ ...s.student, className: c.name })));

  return (
    <div className="space-y-5">
      <h1 className="text-3xl font-extrabold text-navy">Perkembangan Murid</h1>
      <div className="grid gap-3">
        {students.map((student) => (
          <Link key={student.id} href={`/students/${student.id}/progress`} className="card p-4 hover:border-blue">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-bold">{student.name}</p>
                <p className="text-sm text-muted">Kelas {student.className}</p>
              </div>
              <ProgressBar className="w-40" value={78} />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
