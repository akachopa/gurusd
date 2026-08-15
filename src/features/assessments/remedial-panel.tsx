"use client";

import { useState } from "react";
import { generateRemedialAction } from "@/app/actions/students";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { RemedialResult } from "@/lib/ai/schemas";

export function RemedialPanel({
  topic,
  students,
}: {
  topic: string;
  students: { name: string; level: string }[];
}) {
  const [result, setResult] = useState<RemedialResult | null>(null);
  const [pending, setPending] = useState(false);
  const target = students.find((s) => s.level !== "MASTERED") ?? students[0];

  return (
    <Card>
      <h2 className="font-bold">Remedial & Pengayaan</h2>
      <div className="mt-3 flex flex-wrap gap-2">
        <Button
          disabled={pending || !target}
          onClick={async () => {
            if (!target) return;
            setPending(true);
            setResult(await generateRemedialAction(target.name, topic));
            setPending(false);
          }}
        >
          {pending ? "Menyiapkan..." : `Buat Latihan untuk ${target?.name ?? "murid"}`}
        </Button>
        <Button
          variant="yellow"
          disabled={pending}
          onClick={async () => {
            setPending(true);
            setResult(await generateRemedialAction("kelompok pengayaan", `${topic} tantangan`));
            setPending(false);
          }}
        >
          Generate Pengayaan
        </Button>
      </div>
      {result ? (
        <div className="mt-4 space-y-2 text-sm">
          <p className="font-bold">{result.title}</p>
          <p>{result.recommendation}</p>
          <ul className="list-disc pl-5">
            {result.exercises.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ) : null}
    </Card>
  );
}
