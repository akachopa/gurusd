import { notFound } from "next/navigation";
import { getSessionUser } from "@/lib/auth/session";
import { lessonService } from "@/services/lesson-service";
import { PrintActions } from "@/components/print-actions";

export default async function LessonPrintPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await getSessionUser();
  if (!user) return null;
  const lesson = await lessonService.get(user, id);
  if (!lesson) notFound();

  return (
    <div className="print-a4 mx-auto bg-white p-8">
      <PrintActions filename={`lesson-${lesson.topic}`} />
      <h1 className="text-2xl font-extrabold">{lesson.title}</h1>
      <p className="mt-2">{lesson.objective}</p>
      <ol className="mt-6 list-decimal space-y-3 pl-5">
        {lesson.steps.map((step) => (
          <li key={step.id}>
            <strong>{step.title}</strong>
            <p>{step.content}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
