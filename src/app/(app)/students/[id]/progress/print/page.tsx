import { notFound } from "next/navigation";
import { getSessionUser } from "@/lib/auth/session";
import { studentService } from "@/services/student-service";
import { PrintActions } from "@/components/print-actions";

export default async function ProgressPrintPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await getSessionUser();
  if (!user) return null;
  const student = await studentService.get(user, id);
  if (!student) notFound();

  return (
    <div className="print-a4 mx-auto bg-white p-8">
      <PrintActions filename={`progress-${student.name}`} />
      <h1 className="text-2xl font-extrabold">Perkembangan {student.name}</h1>
      <ul className="mt-4 space-y-2">
        {student.progress.map((row) => (
          <li key={row.id}>
            {row.metric}: {row.value}%
          </li>
        ))}
      </ul>
    </div>
  );
}
