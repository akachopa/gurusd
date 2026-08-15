import { notFound } from "next/navigation";
import { getSessionUser } from "@/lib/auth/session";
import { lessonService } from "@/services/lesson-service";
import { TeachMode } from "@/features/teaching/teach-mode";
import { BoredButton } from "@/features/activities/bored-button";

export default async function TeachPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await getSessionUser();
  if (!user) return null;
  const lesson = await lessonService.get(user, id);
  if (!lesson) notFound();

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-blue">
            {lesson.classroom ? `Kelas ${lesson.classroom.name}` : "Kelas"} · {lesson.subject?.name ?? "Mapel"}
          </p>
          <h1 className="text-3xl font-extrabold text-navy">{lesson.topic}</h1>
        </div>
        <BoredButton topic={lesson.topic} />
      </div>
      <TeachMode lesson={lesson} />
    </div>
  );
}
