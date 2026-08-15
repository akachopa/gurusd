"use client";

import { useState } from "react";
import { createNoteAction, parentMessageAction, sendParentMessageAction } from "@/app/actions/students";
import { Button } from "@/components/ui/button";
import { Field, Textarea } from "@/components/ui/input";
import { Card } from "@/components/ui/card";

type Note = {
  id: string;
  rawText: string;
  aspect: string | null;
  progressLabel: string | null;
  strength: string | null;
  needsImprovement: string | null;
  recommendation: string | null;
};
type Message = { id: string; body: string; status: string };

export function StudentCare({
  studentId,
  studentName,
  notes,
  messages,
}: {
  studentId: string;
  studentName: string;
  notes: Note[];
  messages: Message[];
}) {
  const [structured, setStructured] = useState<Note | null>(null);
  const [parentBody, setParentBody] = useState<string>("");
  const [parentId, setParentId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card>
        <h2 className="font-bold">Catatan Guru</h2>
        <form
          className="mt-3 space-y-3"
          action={async (formData) => {
            const result = await createNoteAction(formData);
            if (result?.note) setStructured(result.note as Note);
          }}
        >
          <input type="hidden" name="studentId" value={studentId} />
          <Field label="Pengamatan hari ini">
            <Textarea
              name="rawText"
              defaultValue={`Hari ini ${studentName} sudah lebih berani mencoba, tetapi masih perlu latihan pada bagian yang sulit.`}
            />
          </Field>
          <Button type="submit">✨ Ubah menjadi catatan rapi</Button>
        </form>
        {structured ? (
          <div className="mt-4 space-y-1 text-sm">
            <p><strong>Aspek:</strong> {structured.aspect}</p>
            <p><strong>Progress:</strong> {structured.progressLabel}</p>
            <p><strong>Strength:</strong> {structured.strength}</p>
            <p><strong>Needs Improvement:</strong> {structured.needsImprovement}</p>
            <p><strong>Recommendation:</strong> {structured.recommendation}</p>
          </div>
        ) : null}
        <div className="mt-4 space-y-2">
          {notes.map((note) => (
            <p key={note.id} className="rounded-2xl bg-slate-50 p-3 text-sm">{note.rawText}</p>
          ))}
        </div>
      </Card>

      <Card>
        <h2 className="font-bold">Pesan untuk Orang Tua</h2>
        <form
          className="mt-3 space-y-3"
          action={async (formData) => {
            const result = await parentMessageAction(formData);
            if (result) {
              setParentBody(result.body);
              setParentId(result.id);
            }
          }}
        >
          <input type="hidden" name="studentId" value={studentId} />
          <Field label="Dasar pesan">
            <Textarea name="note" defaultValue={`${studentName} menunjukkan perkembangan baik hari ini.`} />
          </Field>
          <Button type="submit">Buat Pesan Orang Tua</Button>
        </form>
        {parentBody ? (
          <div className="mt-4 space-y-3">
            <Textarea value={parentBody} onChange={(e) => setParentBody(e.target.value)} />
            <div className="flex flex-wrap gap-2">
              <Button
                type="button"
                variant="secondary"
                onClick={async () => {
                  await navigator.clipboard.writeText(parentBody);
                  setCopied(true);
                }}
              >
                {copied ? "Tersalin" : "Copy"}
              </Button>
              <Button
                type="button"
                onClick={async () => {
                  if (parentId) await sendParentMessageAction(parentId);
                }}
              >
                Send
              </Button>
            </div>
            <p className="text-xs text-muted">Pesan tidak pernah terkirim otomatis tanpa konfirmasi guru.</p>
          </div>
        ) : null}
        {messages.map((msg) => (
          <p key={msg.id} className="mt-3 rounded-2xl bg-slate-50 p-3 text-sm">
            {msg.status}: {msg.body}
          </p>
        ))}
      </Card>
    </div>
  );
}
