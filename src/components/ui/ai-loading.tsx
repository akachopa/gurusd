"use client";

import { useEffect, useState } from "react";

const MESSAGES = [
  "✨ Sedang menyiapkan pembelajaran...",
  "Menyusun tujuan pembelajaran...",
  "Mencari aktivitas yang sesuai...",
  "Menyiapkan quiz...",
];

export function AILoading({ messages = MESSAGES }: { messages?: string[] }) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % messages.length), 1400);
    return () => clearInterval(timer);
  }, [messages.length]);

  return (
    <div className="card flex flex-col items-center gap-3 px-6 py-10 text-center">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-blue/20 border-t-blue" />
      <p className="text-lg font-semibold text-navy">{messages[index]}</p>
      <p className="text-sm text-muted">Guru tetap bisa mengedit hasilnya nanti.</p>
    </div>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return <div className={`animate-pulse rounded-2xl bg-slate-200 ${className ?? "h-24"}`} />;
}
