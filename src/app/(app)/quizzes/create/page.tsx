"use client";

import { useState } from "react";
import { createQuizAction } from "@/app/actions/content";
import { Button } from "@/components/ui/button";
import { Field, Input, Select } from "@/components/ui/input";
import { ErrorBanner } from "@/components/ui/card";
import { AILoading } from "@/components/ui/ai-loading";

export default function CreateQuizPage() {
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  if (pending) return <AILoading />;

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <div>
        <h1 className="text-3xl font-extrabold text-navy">Buat Quiz</h1>
        <p className="text-muted">Pilihan ganda, benar-salah, matching, tebak gambar, susun kata, dan soal cerita.</p>
      </div>
      <form
        className="card space-y-4 p-5"
        action={async (formData) => {
          setPending(true);
          const result = await createQuizAction(formData);
          setPending(false);
          if (result?.error) setError(result.error);
        }}
      >
        {error ? <ErrorBanner message={error} /> : null}
        <Field label="Kelas">
          <Select name="grade" defaultValue="4">{[1,2,3,4,5,6].map((g) => <option key={g} value={g}>{g}</option>)}</Select>
        </Field>
        <Field label="Mata Pelajaran">
          <Input name="subject" defaultValue="Matematika" required />
        </Field>
        <Field label="Topik">
          <Input name="topic" defaultValue="Pecahan" required />
        </Field>
        <Field label="Jumlah soal">
          <Input name="count" type="number" defaultValue={6} />
        </Field>
        <Button type="submit" className="w-full">✨ Buat dengan AI</Button>
      </form>
    </div>
  );
}
