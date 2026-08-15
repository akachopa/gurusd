import Link from "next/link";
import { getSessionUser } from "@/lib/auth/session";
import { lessonService } from "@/services/lesson-service";
import { EmptyState } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default async function LessonsPage() {
  const user = await getSessionUser();
  if (!user) return null;
  const lessons = await lessonService.list(user);

  if (!lessons.length) {
    return (
      <EmptyState
        title="Belum ada materi."
        description="Buat materi pertama Anda bersama GuruSD AI."
        action={
          <Link href="/teaching-planner">
            <Button>+ Siapkan Materi</Button>
          </Link>
        }
      />
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold text-navy">Mode Mengajar</h1>
          <p className="text-muted">Pilih sesi, lalu buka di kelas.</p>
        </div>
        <Link href="/teaching-planner">
          <Button>+ Siapkan Materi</Button>
        </Link>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        {lessons.map((lesson) => (
          <Link key={lesson.id} href={`/lessons/${lesson.id}`} className="card p-5 hover:border-blue">
            <p className="text-sm text-blue font-semibold">
              {lesson.classroom ? `Kelas ${lesson.classroom.name}` : "Tanpa kelas"} · {lesson.subject?.name ?? lesson.topic}
            </p>
            <h2 className="mt-1 text-xl font-bold">{lesson.title}</h2>
            <p className="mt-2 line-clamp-2 text-sm text-muted">{lesson.objective}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
