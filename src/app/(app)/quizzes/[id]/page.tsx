import { notFound } from "next/navigation";
import { quizService } from "@/services/quiz-service";
import { startQuizAction } from "@/app/actions/content";
import { Button } from "@/components/ui/button";
import { safeJsonParse } from "@/lib/utils";
import Link from "next/link";

export default async function QuizDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ room?: string }>;
}) {
  const { id } = await params;
  const { room } = await searchParams;
  const quiz = await quizService.get(id);
  if (!quiz) notFound();

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-extrabold text-navy">{quiz.title}</h1>
          <p className="text-muted">Gunakan poin, badge, dan perayaan — bukan papan peringkat yang mempermalukan.</p>
        </div>
        <form action={startQuizAction.bind(null, quiz.id)}>
          <Button type="submit">Start Quiz</Button>
        </form>
      </div>
      {room ? (
        <div className="card bg-yellow/15 p-5">
          <p className="font-bold">Kode ruang: {room}</p>
          <p className="text-sm text-muted">Siswa membuka /quiz/join lalu memasukkan kode ini.</p>
          <Link className="mt-2 inline-block font-semibold text-blue-deep" href={`/quiz/join?code=${room}`}>
            Buka halaman gabung
          </Link>
        </div>
      ) : null}
      <div className="space-y-3">
        {quiz.questions.map((q, index) => {
          const options = safeJsonParse<string[]>(q.optionsJson, []);
          return (
            <article key={q.id} className="card p-4">
              <p className="text-sm font-semibold text-blue">{q.type}</p>
              <p className="mt-1 font-medium">{index + 1}. {q.prompt}</p>
              {options.map((opt) => <p key={opt} className="ml-4 text-sm">○ {opt}</p>)}
              <p className="mt-2 text-xs text-muted">Kunci: {q.answer}</p>
            </article>
          );
        })}
      </div>
    </div>
  );
}
