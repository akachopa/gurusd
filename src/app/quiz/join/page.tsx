"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/input";

function JoinForm() {
  const searchParams = useSearchParams();
  const [joined, setJoined] = useState(false);
  const [error, setError] = useState<string | null>(null);

  return (
    <form
      className="card w-full max-w-md space-y-4 p-6"
      action={async (formData) => {
        const res = await fetch("/api/quiz/join", { method: "POST", body: formData });
        if (!res.ok) {
          setError("Kode kuis tidak ditemukan.");
          return;
        }
        setJoined(true);
      }}
    >
      <h1 className="text-2xl font-extrabold text-navy">Gabung Quiz</h1>
      <Field label="Kode ruang">
        <Input name="roomCode" defaultValue={searchParams.get("code") ?? ""} required />
      </Field>
      <Field label="Namamu">
        <Input name="nickname" required placeholder="Alya" />
      </Field>
      {error ? <p className="text-sm text-danger">{error}</p> : null}
      {joined ? (
        <p className="rounded-2xl bg-green/10 p-3 text-green">
          Kamu sudah masuk. Tunggu guru memulai. Semangat, kamu hebat!
        </p>
      ) : (
        <Button type="submit" className="w-full">Masuk</Button>
      )}
    </form>
  );
}

export default function QuizJoinPage() {
  return (
    <div className="soft-grid flex min-h-screen items-center justify-center px-4">
      <Suspense fallback={<p>Memuat...</p>}>
        <JoinForm />
      </Suspense>
    </div>
  );
}
