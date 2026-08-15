import Link from "next/link";
import { notFound } from "next/navigation";
import { getSessionUser } from "@/lib/auth/session";
import { lessonService } from "@/services/lesson-service";
import { Button } from "@/components/ui/button";
import { LessonEditor } from "@/features/lessons/lesson-editor";
import { startTeachAction } from "@/app/actions/teaching";

export default async function LessonDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await getSessionUser();
  if (!user) return null;
  const lesson = await lessonService.get(user, id);
  if (!lesson) notFound();

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-blue">
            {lesson.classroom ? `Kelas ${lesson.classroom.name}` : "Kelas"} · {lesson.subject?.name ?? "Mapel"} · {lesson.topic}
          </p>
          <h1 className="text-3xl font-extrabold text-navy">{lesson.title}</h1>
          <p className="mt-2 max-w-3xl text-muted">{lesson.objective}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href={`/lessons/${lesson.id}/print`}>
            <Button variant="secondary">Cetak / PDF</Button>
          </Link>
          <form action={startTeachAction.bind(null, lesson.id)}>
            <Button type="submit">Mulai Mengajar</Button>
          </form>
        </div>
      </div>
      <LessonEditor lesson={lesson} />
    </div>
  );
}
