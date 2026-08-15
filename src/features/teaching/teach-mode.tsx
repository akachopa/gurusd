"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/input";
import { TeachTimer } from "./teach-timer";

const LABELS = ["Pemantik", "Jelaskan", "Tampilkan Gambar", "Tanya Murid", "Aktivitas", "Quiz", "Kesimpulan"];

type Step = {
  id: string;
  title: string;
  objective: string | null;
  content: string | null;
  teacherInstruction: string | null;
  question: string | null;
  tips: string | null;
  visual: string | null;
  durationMinutes: number;
};

export function TeachMode({
  lesson,
}: {
  lesson: { id: string; steps: Step[] };
}) {
  const [index, setIndex] = useState(0);
  const [notes, setNotes] = useState("");
  const [projector, setProjector] = useState(false);
  const step = lesson.steps[index];
  const label = LABELS[index] ?? step?.title;

  const progress = useMemo(() => ((index + 1) / Math.max(lesson.steps.length, 1)) * 100, [index, lesson.steps.length]);

  if (!step) return <p>Langkah mengajar belum tersedia.</p>;

  return (
    <div className={projector ? "fixed inset-0 z-50 overflow-auto bg-white p-6" : "space-y-4"}>
      <div className="flex flex-wrap items-center gap-2 no-print">
        <TeachTimer key={step.id} minutes={step.durationMinutes} />
        <Button variant="secondary" onClick={() => document.documentElement.requestFullscreen?.()}>
          Fullscreen
        </Button>
        <Button variant="secondary" onClick={() => setProjector((v) => !v)}>
          {projector ? "Tutup Proyektor" : "Tampilkan ke Proyektor"}
        </Button>
        <Link href={`/assessment?lessonId=${lesson.id}`}>
          <Button variant="yellow">Lanjut ke Assessment</Button>
        </Link>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2">
        {lesson.steps.map((item, i) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setIndex(i)}
            className={`min-h-11 shrink-0 rounded-2xl px-3 text-sm font-semibold ${
              i === index ? "bg-blue-deep text-white" : "bg-white border border-line"
            }`}
          >
            {i + 1} {LABELS[i] ?? item.title}
          </button>
        ))}
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-slate-200">
        <div className="h-full bg-green" style={{ width: `${progress}%` }} />
      </div>

      <section className="card p-6">
        <p className="text-sm font-bold text-blue">
          {index + 1}. {label.toUpperCase()}
        </p>
        {step.objective ? (
          <p className="mt-3">
            <strong>Tujuan:</strong> {step.objective}
          </p>
        ) : null}
        {step.teacherInstruction ? (
          <p className="mt-3 rounded-2xl bg-yellow/15 p-3">
            <strong>Instruksi guru:</strong> {step.teacherInstruction}
          </p>
        ) : null}
        {step.content ? (
          <p className="mt-4 whitespace-pre-wrap text-lg leading-relaxed">{step.content}</p>
        ) : null}
        {step.visual ? (
          <div className="mt-4 rounded-2xl bg-blue/5 p-4">
            <strong>Visual:</strong> {step.visual}
          </div>
        ) : null}
        {step.question ? (
          <div className="mt-4">
            <strong>Pertanyaan:</strong>
            <p className="mt-1 whitespace-pre-wrap text-lg">{step.question}</p>
          </div>
        ) : null}
        {step.tips ? (
          <p className="mt-4 text-sm text-muted">
            <strong>Tips mengajar:</strong> {step.tips}
          </p>
        ) : null}
      </section>

      <div className="grid gap-3 md:grid-cols-[1fr_auto_auto] no-print">
        <div>
          <p className="mb-2 font-semibold">Catatan Guru</p>
          <Textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Tulis pengamatan kelas..." />
        </div>
        <Button variant="secondary" disabled={index === 0} onClick={() => setIndex((i) => i - 1)}>
          ← Sebelumnya
        </Button>
        <Button disabled={index >= lesson.steps.length - 1} onClick={() => setIndex((i) => i + 1)}>
          Lanjut: {LABELS[index + 1] ?? "Selesai"} →
        </Button>
      </div>
    </div>
  );
}
