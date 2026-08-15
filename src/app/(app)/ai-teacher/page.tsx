"use client";

import { useState } from "react";
import { chatAction } from "@/app/actions/content";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/input";

const prompts = [
  "Bagaimana menjelaskan pecahan kepada kelas 3?",
  "Buat game matematika 10 menit.",
  "Buat aktivitas tanpa alat.",
  "Buat pertanyaan pemantik.",
  "Bagaimana menghadapi kelas yang mulai bosan?",
];

export default function AITeacherPage() {
  const [messages, setMessages] = useState<{ role: "user" | "ai"; text: string }[]>([]);
  const [pending, setPending] = useState(false);

  async function ask(text: string) {
    setMessages((prev) => [...prev, { role: "user", text }]);
    setPending(true);
    const result = await chatAction(text);
    setPending(false);
    setMessages((prev) => [...prev, { role: "ai", text: result.text }]);
  }

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <div>
        <h1 className="text-3xl font-extrabold text-navy">Tanya AI Guru</h1>
        <p className="text-muted">Rekan mengajar yang mengenal konteks kelas Anda.</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {prompts.map((item) => (
          <button key={item} type="button" onClick={() => ask(item)} className="rounded-2xl bg-white px-3 py-2 text-sm font-semibold border border-line">
            {item}
          </button>
        ))}
      </div>
      <div className="card min-h-72 space-y-3 p-4">
        {messages.length === 0 ? <p className="text-muted">Tanyakan apa saja tentang pembelajaran...</p> : null}
        {messages.map((msg, i) => (
          <div key={i} className={`rounded-2xl p-3 ${msg.role === "user" ? "bg-blue/10" : "bg-slate-50"}`}>
            <p className="text-xs font-bold">{msg.role === "user" ? "Anda" : "GuruSD AI"}</p>
            <p className="mt-1 whitespace-pre-wrap">{msg.text}</p>
          </div>
        ))}
        {pending ? <p className="text-sm text-muted">✨ Sedang berpikir bersama Anda...</p> : null}
      </div>
      <form
        className="flex gap-2"
        action={async (formData) => {
          const message = String(formData.get("message") ?? "");
          if (message) await ask(message);
        }}
      >
        <Textarea name="message" placeholder="Tanyakan apa saja tentang pembelajaran..." className="min-h-14" />
        <Button type="submit">Kirim</Button>
      </form>
    </div>
  );
}
