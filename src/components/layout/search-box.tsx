"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Result = {
  lessons: { id: string; title: string }[];
  worksheets: { id: string; title: string }[];
  quizzes: { id: string; title: string }[];
  activities: { id: string; title: string }[];
  students: { id: string; name: string }[];
};

export function SearchBox() {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [data, setData] = useState<Result | null>(null);
  const canSearch = q.trim().length >= 2;

  useEffect(() => {
    if (!canSearch) return;
    const timer = setTimeout(async () => {
      const res = await fetch(`/api/search?q=${encodeURIComponent(q)}`);
      if (res.ok) setData(await res.json());
    }, 250);
    return () => clearTimeout(timer);
  }, [q, canSearch]);

  return (
    <div className="relative max-w-xl">
      <input
        value={q}
        onChange={(e) => {
          setQ(e.target.value);
          setOpen(true);
          if (e.target.value.trim().length < 2) setData(null);
        }}
        onBlur={() => setTimeout(() => setOpen(false), 200)}
        placeholder="Cari materi, kuis, worksheet, atau murid..."
        className="h-11 w-full rounded-2xl border border-line bg-slate-50 px-4 text-sm"
        aria-label="Pencarian"
      />
      {open && data ? (
        <div className="absolute mt-2 w-full rounded-2xl border border-line bg-white p-3 shadow-lg">
          {!data.lessons.length && !data.students.length && !data.worksheets.length ? (
            <p className="text-sm text-muted">Tidak ada hasil.</p>
          ) : null}
          {data.lessons.map((item) => (
            <Link key={item.id} href={`/lessons/${item.id}`} className="block rounded-xl px-2 py-2 hover:bg-slate-50">
              Materi · {item.title}
            </Link>
          ))}
          {data.worksheets.map((item) => (
            <Link key={item.id} href={`/worksheets/${item.id}`} className="block rounded-xl px-2 py-2 hover:bg-slate-50">
              Worksheet · {item.title}
            </Link>
          ))}
          {data.quizzes.map((item) => (
            <Link key={item.id} href={`/quizzes/${item.id}`} className="block rounded-xl px-2 py-2 hover:bg-slate-50">
              Quiz · {item.title}
            </Link>
          ))}
          {data.students.map((item) => (
            <Link key={item.id} href={`/students/${item.id}`} className="block rounded-xl px-2 py-2 hover:bg-slate-50">
              Murid · {item.name}
            </Link>
          ))}
        </div>
      ) : null}
    </div>
  );
}
