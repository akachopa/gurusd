"use client";

import { useMemo, useState } from "react";
import { createAssessmentAction } from "@/app/actions/students";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/input";

type Student = { id: string; name: string };

export function AssessmentForm({
  classroomId,
  lessonPlanId,
  students,
}: {
  classroomId: string;
  lessonPlanId?: string;
  students: Student[];
}) {
  const [scores, setScores] = useState<Record<string, number>>(
    Object.fromEntries(students.map((s) => [s.id, 75])),
  );

  const payload = useMemo(
    () => JSON.stringify(students.map((s) => ({ studentId: s.id, score: scores[s.id] ?? 0 }))),
    [scores, students],
  );

  return (
    <form action={async (formData) => { await createAssessmentAction(formData); }} className="card space-y-4 p-5">
      <input type="hidden" name="classroomId" value={classroomId} />
      {lessonPlanId ? <input type="hidden" name="lessonPlanId" value={lessonPlanId} /> : null}
      <input type="hidden" name="results" value={payload} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Judul">
          <Input name="title" defaultValue="Asesmen Pecahan" required />
        </Field>
        <Field label="Topik">
          <Input name="topic" defaultValue="Pecahan" required />
        </Field>
      </div>
      <Field label="Sumber">
        <Input name="source" defaultValue="observasi" />
      </Field>
      <div className="space-y-2">
        {students.map((student) => (
          <label key={student.id} className="flex items-center justify-between gap-3 rounded-2xl bg-slate-50 px-3 py-2">
            <span className="font-medium">{student.name}</span>
            <input
              type="number"
              min={0}
              max={100}
              className="h-11 w-24 rounded-2xl border border-line px-3"
              value={scores[student.id] ?? 0}
              onChange={(e) => setScores((prev) => ({ ...prev, [student.id]: Number(e.target.value) }))}
            />
          </label>
        ))}
      </div>
      <Button type="submit">Simpan Assessment</Button>
    </form>
  );
}
