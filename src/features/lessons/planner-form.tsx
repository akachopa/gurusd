"use client";

import { useState } from "react";
import { createLessonAction } from "@/app/actions/teaching";
import { Button } from "@/components/ui/button";
import { Field, Input, Select, Textarea } from "@/components/ui/input";
import { ErrorBanner } from "@/components/ui/card";
import { AILoading } from "@/components/ui/ai-loading";

type Classroom = { id: string; name: string; grade: number };
type Subject = { id: string; name: string };

export function PlannerForm({
  classrooms,
  subjects,
}: {
  classrooms: Classroom[];
  subjects: Subject[];
}) {
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const firstClass = classrooms[0];

  if (pending) return <AILoading />;

  return (
    <form
      className="card space-y-4 p-5"
      action={async (formData) => {
        setPending(true);
        const result = await createLessonAction(formData);
        setPending(false);
        if (result?.error) setError(result.error);
      }}
    >
      {error ? <ErrorBanner message={error} onRetry={() => setError(null)} /> : null}
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Kelas">
          <Select name="classroomId" defaultValue={firstClass?.id}>
            <option value="">Pilih kelas</option>
            {classrooms.map((item) => (
              <option key={item.id} value={item.id}>
                Kelas {item.name}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Jenjang">
          <Select name="grade" defaultValue={String(firstClass?.grade ?? 4)}>
            {[1, 2, 3, 4, 5, 6].map((grade) => (
              <option key={grade} value={grade}>
                Kelas {grade}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Mata Pelajaran">
          <Select name="subjectId" defaultValue={subjects.find((s) => s.name === "Matematika")?.id}>
            {subjects.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Nama mapel (jika perlu)">
          <Input name="subject" defaultValue="Matematika" required />
        </Field>
      </div>
      <Field label="Topik">
        <Input name="topic" defaultValue="Pecahan" required placeholder="Contoh: Pecahan senilai" />
      </Field>
      <Field label="Tujuan Pembelajaran">
        <Textarea name="objective" defaultValue="Siswa memahami pecahan senilai." />
      </Field>
      <div className="grid gap-4 sm:grid-cols-3">
        <Field label="Durasi (menit)">
          <Input name="durationMinutes" type="number" defaultValue={70} />
        </Field>
        <Field label="Jumlah Murid">
          <Input name="studentCount" type="number" defaultValue={28} />
        </Field>
        <Field label="Tipe Kegiatan">
          <Select name="activityType" defaultValue="campuran">
            <option value="campuran">Campuran</option>
            <option value="permainan">Permainan</option>
            <option value="diskusi">Diskusi</option>
            <option value="eksperimen">Eksperimen</option>
          </Select>
        </Field>
      </div>
      <Button type="submit" size="lg" className="w-full">
        ✨ Buat Materi dengan AI
      </Button>
    </form>
  );
}
