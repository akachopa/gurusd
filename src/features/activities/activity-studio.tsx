"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createActivityAction } from "@/app/actions/content";
import { Button } from "@/components/ui/button";
import { Field, Input, Select } from "@/components/ui/input";
import { ErrorBanner } from "@/components/ui/card";
import { AILoading } from "@/components/ui/ai-loading";
import { BoredButton } from "./bored-button";

export function ActivityStudio() {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (pending) return <AILoading messages={["Mencari permainan yang pas...", "Menyusun langkah singkat..."]} />;

  return (
    <form
      className="card grid gap-4 p-5 md:grid-cols-3"
      action={async (formData) => {
        setPending(true);
        const result = await createActivityAction(formData);
        setPending(false);
        if (result.error) setError(result.error);
        if (result.id) router.refresh();
      }}
    >
      {error ? <div className="md:col-span-3"><ErrorBanner message={error} /></div> : null}
      <Field label="Kelas">
        <Select name="grade" defaultValue="4">{[1,2,3,4,5,6].map((g) => <option key={g} value={g}>{g}</option>)}</Select>
      </Field>
      <Field label="Mata Pelajaran">
        <Input name="subject" defaultValue="Matematika" />
      </Field>
      <Field label="Topik">
        <Input name="topic" defaultValue="Pecahan" required />
      </Field>
      <Field label="Durasi">
        <Select name="durationMinutes" defaultValue="10">
          {[5, 10, 20, 30].map((n) => <option key={n} value={n}>{n} menit</option>)}
        </Select>
      </Field>
      <Field label="Peserta">
        <Select name="participant" defaultValue="WHOLE_CLASS">
          <option value="INDIVIDUAL">Individu</option>
          <option value="GROUP">Kelompok</option>
          <option value="WHOLE_CLASS">Seluruh kelas</option>
        </Select>
      </Field>
      <Field label="Lokasi">
        <Select name="location" defaultValue="INDOOR">
          <option value="INDOOR">Dalam kelas</option>
          <option value="OUTDOOR">Luar kelas</option>
        </Select>
      </Field>
      <Field label="Alat">
        <Select name="tools" defaultValue="none">
          <option value="none">Tanpa alat</option>
          <option value="simple">Alat sederhana</option>
        </Select>
      </Field>
      <Field label="Jenis">
        <Select name="type" defaultValue="GAME">
          <option value="GAME">Game</option>
          <option value="ICE_BREAKER">Ice Breaker</option>
          <option value="EXPERIMENT">Eksperimen</option>
          <option value="DISCUSSION">Diskusi</option>
          <option value="ROLEPLAY">Roleplay</option>
          <option value="PUZZLE">Puzzle</option>
          <option value="CHALLENGE">Challenge</option>
        </Select>
      </Field>
      <div className="flex items-end gap-2 md:col-span-3">
        <Button type="submit">✨ Buat dengan AI</Button>
        <BoredButton topic="Pecahan" />
      </div>
    </form>
  );
}
