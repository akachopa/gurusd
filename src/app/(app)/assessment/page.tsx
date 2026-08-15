import { getSessionUser } from "@/lib/auth/session";
import { classService } from "@/services/class-service";
import { assessmentService } from "@/services/assessment-service";
import { AssessmentForm } from "@/features/assessments/assessment-form";
import Link from "next/link";

export default async function AssessmentPage({
  searchParams,
}: {
  searchParams: Promise<{ classroomId?: string; lessonId?: string }>;
}) {
  const user = await getSessionUser();
  if (!user) return null;
  const { classroomId, lessonId } = await searchParams;
  const classes = await classService.list(user);
  const selected = classroomId ?? classes[0]?.id;
  const classroom = selected ? await classService.get(user, selected) : null;
  const assessments = await assessmentService.list(user);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-3xl font-extrabold text-navy">Assessment</h1>
        <p className="text-muted">Dari kuis, worksheet, observasi, atau input manual.</p>
      </div>
      {classroom ? (
        <AssessmentForm
          classroomId={classroom.id}
          lessonPlanId={lessonId}
          students={classroom.students.map((s) => s.student)}
        />
      ) : null}
      <div className="grid gap-3">
        {assessments.map((item) => (
          <Link key={item.id} href={`/assessment/${item.id}`} className="card p-4 hover:border-blue">
            <p className="font-bold">{item.title}</p>
            <p className="text-sm text-muted">
              {item.classroom.name} · {item.results.length} murid
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
