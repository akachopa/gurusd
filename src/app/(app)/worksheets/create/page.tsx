"use client";

import { useState } from "react";
import { createWorksheetAction } from "@/app/actions/content";
import { Button } from "@/components/ui/button";
import { Field, Input, Select } from "@/components/ui/input";
import { ErrorBanner } from "@/components/ui/card";
import { AILoading } from "@/components/ui/ai-loading";

export default function CreateWorksheetPage() {
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  if (pending) return <AILoading messages={["Menyusun soal worksheet...", "Menyiapkan kunci jawaban..."]} />;

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <div>
        <h1 className="text-3xl font-extrabold text-navy">Buat Worksheet</h1>
        <p className="text-muted">Lembar kerja siap cetak A4, bisa diedit sebelum dibagikan.</p>
      </div>
      <form
        className="card space-y-4 p-5"
        action={async (formData) => {
          setPending(true);
          const result = await createWorksheetAction(formData);
          setPending(false);
          if (result?.error) setError(result.error);
        }}
      >
        {error ? <ErrorBanner message={error} /> : null}
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Kelas">
            <Select name="grade" defaultValue="4">{[1,2,3,4,5,6].map((g) => <option key={g} value={g}>{g}</option>)}</Select>
          </Field>
          <Field label="Mata Pelajaran">
            <Input name="subject" defaultValue="Matematika" required />
          </Field>
        </div>
        <Field label="Topik">
          <Input name="topic" defaultValue="Pecahan" required />
        </Field>
        <div className="grid gap-4 sm:grid-cols-3">
          <Field label="Jumlah soal">
            <Input name="count" type="number" defaultValue={8} />
          </Field>
          <Field label="Tingkat kesulitan">
            <Select name="difficulty" defaultValue="MEDIUM">
              <option value="EASY">Mudah</option>
              <option value="MEDIUM">Sedang</option>
              <option value="HARD">Menantang</option>
            </Select>
          </Field>
          <Field label="Jenis soal">
            <Select name="questionType" defaultValue="MIXED">
              <option value="MULTIPLE_CHOICE">Pilihan ganda</option>
              <option value="FILL">Isian</option>
              <option value="MATCHING">Matching</option>
              <option value="TRUE_FALSE">Benar salah</option>
              <option value="STORY">Soal cerita</option>
              <option value="MIXED">Campuran</option>
            </Select>
          </Field>
        </div>
        <Button type="submit" size="lg" className="w-full">✨ Buat dengan AI</Button>
      </form>
    </div>
  );
}
