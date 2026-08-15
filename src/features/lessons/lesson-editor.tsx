"use client";

import { useState } from "react";
import { saveLessonAction, updateStepAction } from "@/app/actions/teaching";
import { Button } from "@/components/ui/button";
import { Field, Input, Textarea } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { safeJsonParse } from "@/lib/utils";

type Step = {
  id: string;
  title: string;
  content: string | null;
  teacherInstruction: string | null;
  question: string | null;
  tips: string | null;
  visual: string | null;
  stepType: string;
  order: number;
};

type Lesson = {
  id: string;
  title: string;
  objective: string;
  indicators: string | null;
  concepts: string | null;
  worksheetJson: string | null;
  quizJson: string | null;
  remedialJson: string | null;
  enrichmentJson: string | null;
  mediaJson: string | null;
  steps: Step[];
};

export function LessonEditor({ lesson }: { lesson: Lesson }) {
  const [copied, setCopied] = useState(false);
  const indicators = safeJsonParse<string[]>(lesson.indicators, []);
  const concepts = safeJsonParse<string[]>(lesson.concepts, []);
  const media = safeJsonParse<string[]>(lesson.mediaJson, []);
  const remedial = safeJsonParse<string[]>(lesson.remedialJson, []);
  const enrichment = safeJsonParse<string[]>(lesson.enrichmentJson, []);

  return (
    <div className="space-y-4">
      <form action={saveLessonAction} className="card space-y-3 p-5">
        <input type="hidden" name="lessonId" value={lesson.id} />
        <Field label="Judul Pembelajaran">
          <Input name="title" defaultValue={lesson.title} />
        </Field>
        <Field label="Tujuan Pembelajaran">
          <Textarea name="objective" defaultValue={lesson.objective} />
        </Field>
        <div className="flex flex-wrap gap-2">
          <Button type="submit">Simpan</Button>
          <Button
            type="button"
            variant="secondary"
            onClick={async () => {
              await navigator.clipboard.writeText(`${lesson.title}\n${lesson.objective}`);
              setCopied(true);
            }}
          >
            {copied ? "Tersalin" : "Salin"}
          </Button>
        </div>
      </form>

      <div className="grid gap-3 md:grid-cols-3">
        <Card>
          <h3 className="font-bold">Indikator</h3>
          <ul className="mt-2 list-disc pl-5 text-sm">{indicators.map((item) => <li key={item}>{item}</li>)}</ul>
        </Card>
        <Card>
          <h3 className="font-bold">Konsep Utama</h3>
          <ul className="mt-2 list-disc pl-5 text-sm">{concepts.map((item) => <li key={item}>{item}</li>)}</ul>
        </Card>
        <Card>
          <h3 className="font-bold">Media Pembelajaran</h3>
          <ul className="mt-2 list-disc pl-5 text-sm">{media.map((item) => <li key={item}>{item}</li>)}</ul>
        </Card>
      </div>

      {lesson.steps.map((step) => (
        <form key={step.id} action={updateStepAction} className="card space-y-3 p-5">
          <input type="hidden" name="stepId" value={step.id} />
          <input type="hidden" name="lessonId" value={lesson.id} />
          <p className="text-sm font-bold text-blue">
            {step.order}. {step.stepType}
          </p>
          <Field label="Judul">
            <Input name="title" defaultValue={step.title} />
          </Field>
          <Field label="Instruksi guru">
            <Textarea name="teacherInstruction" defaultValue={step.teacherInstruction ?? ""} />
          </Field>
          <Field label="Konten">
            <Textarea name="content" defaultValue={step.content ?? ""} />
          </Field>
          <Field label="Pertanyaan">
            <Textarea name="question" defaultValue={step.question ?? ""} />
          </Field>
          <Field label="Visual">
            <Input name="visual" defaultValue={step.visual ?? ""} />
          </Field>
          <Field label="Tips mengajar">
            <Textarea name="tips" defaultValue={step.tips ?? ""} />
          </Field>
          <Button type="submit" variant="secondary">
            Simpan langkah
          </Button>
        </form>
      ))}

      <div className="grid gap-3 md:grid-cols-2">
        <Card>
          <h3 className="font-bold">Remedial</h3>
          <ul className="mt-2 list-disc pl-5 text-sm">{remedial.map((item) => <li key={item}>{item}</li>)}</ul>
        </Card>
        <Card>
          <h3 className="font-bold">Pengayaan</h3>
          <ul className="mt-2 list-disc pl-5 text-sm">{enrichment.map((item) => <li key={item}>{item}</li>)}</ul>
        </Card>
      </div>
    </div>
  );
}
