import { notFound } from "next/navigation";
import { getSessionUser } from "@/lib/auth/session";
import { studentService } from "@/services/student-service";
import { Card, ProgressBar } from "@/components/ui/card";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default async function StudentProgressPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await getSessionUser();
  if (!user) return null;
  const student = await studentService.get(user, id);
  if (!student) notFound();
  const latestNote = student.notes[0];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-extrabold text-navy">{student.name}</h1>
        <Link href={`/students/${student.id}/progress/print`}>
          <Button variant="secondary">Export PDF</Button>
        </Link>
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        {student.progress.map((row) => (
          <Card key={row.id}>
            <p className="font-semibold">{row.metric}</p>
            <p className="mt-2 text-3xl font-extrabold">{row.value}%</p>
            <ProgressBar className="mt-3" value={row.value} />
          </Card>
        ))}
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        <Card>
          <h2 className="font-bold">Strength</h2>
          <p className="mt-2 text-sm">{latestNote?.strength ?? "Usaha dan kehadiran yang konsisten."}</p>
        </Card>
        <Card>
          <h2 className="font-bold">Needs Improvement</h2>
          <p className="mt-2 text-sm">{latestNote?.needsImprovement ?? "Latihan soal cerita secara bertahap."}</p>
        </Card>
        <Card>
          <h2 className="font-bold">Recent Achievement</h2>
          <p className="mt-2 text-sm">{latestNote?.progressLabel ?? "Meningkat"} — {latestNote?.rawText ?? "Belum ada catatan terbaru."}</p>
        </Card>
        <Card>
          <h2 className="font-bold">Recommended Action</h2>
          <p className="mt-2 text-sm">{latestNote?.recommendation ?? "Pendampingan singkat 10 menit."}</p>
        </Card>
      </div>
    </div>
  );
}
