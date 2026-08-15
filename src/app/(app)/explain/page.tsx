"use client";

import { useState } from "react";
import { explainAction } from "@/app/actions/content";
import { Button } from "@/components/ui/button";
import { Field, Input, Select } from "@/components/ui/input";
import { Card, ErrorBanner } from "@/components/ui/card";
import { AILoading } from "@/components/ui/ai-loading";
import type { ExplainKids } from "@/lib/ai/schemas";

export default function ExplainPage() {
  const [result, setResult] = useState<ExplainKids | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div>
        <h1 className="text-3xl font-extrabold text-navy">Jelaskan untuk Anak</h1>
        <p className="mt-2 text-muted">AI menyesuaikan bahasa dengan usia siswa kelas 1–6.</p>
      </div>
      <form
        className="card space-y-4 p-5"
        action={async (formData) => {
          setPending(true);
          const response = await explainAction(formData);
          setPending(false);
          if (response.error) setError(response.error);
          if (response.result) setResult(response.result);
        }}
      >
        <Field label="Apa yang ingin dijelaskan?">
          <Input name="topic" defaultValue="Kenapa hujan turun?" required />
        </Field>
        <Field label="Kelas">
          <Select name="grade" defaultValue="3">
            {[1, 2, 3, 4, 5, 6].map((grade) => (
              <option key={grade} value={grade}>
                Kelas {grade}
              </option>
            ))}
          </Select>
        </Field>
        <Button type="submit">✨ Buat dengan AI</Button>
      </form>
      {pending ? <AILoading messages={["Menyusun penjelasan sederhana...", "Mencari analogi...", "Menyiapkan aktivitas kecil..."]} /> : null}
      {error ? <ErrorBanner message={error} /> : null}
      {result ? (
        <div className="space-y-3">
          <Card><h2 className="font-bold">Penjelasan sederhana</h2><p className="mt-2">{result.explanation}</p></Card>
          <Card><h2 className="font-bold">Analogi</h2><p className="mt-2">{result.analogy}</p></Card>
          <Card><h2 className="font-bold">Contoh kehidupan sehari-hari</h2><p className="mt-2">{result.dailyExample}</p></Card>
          <Card>
            <h2 className="font-bold">Pertanyaan pemantik</h2>
            <ul className="mt-2 list-disc pl-5">{result.hookQuestions.map((q) => <li key={q}>{q}</li>)}</ul>
          </Card>
          <Card><h2 className="font-bold">Aktivitas kecil</h2><p className="mt-2">{result.miniActivity}</p></Card>
          <Card><h2 className="font-bold">Versi visual</h2><p className="mt-2">{result.visualVersion}</p></Card>
        </div>
      ) : null}
    </div>
  );
}
