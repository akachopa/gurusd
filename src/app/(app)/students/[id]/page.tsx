import Link from "next/link";
import { notFound } from "next/navigation";
import { getSessionUser } from "@/lib/auth/session";
import { studentService } from "@/services/student-service";
import { Button } from "@/components/ui/button";
import { StudentCare } from "@/features/students/student-care";

export default async function StudentPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await getSessionUser();
  if (!user) return null;
  const student = await studentService.get(user, id);
  if (!student) notFound();

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-extrabold text-navy">{student.name}</h1>
          <p className="text-muted">
            {student.nis ?? "Tanpa NIS"} · {student.parentName ?? "Orang tua belum diisi"}
          </p>
        </div>
        <Link href={`/students/${student.id}/progress`}>
          <Button>Lihat perkembangan</Button>
        </Link>
      </div>
      <StudentCare studentId={student.id} studentName={student.name} notes={student.notes} messages={student.parentMessages} />
    </div>
  );
}
