"use client";

import { useState } from "react";
import Link from "next/link";
import { loginAction } from "@/app/actions/auth";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/input";
import { ErrorBanner } from "@/components/ui/card";

export default function LoginPage() {
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  return (
    <div className="soft-grid flex min-h-screen items-center justify-center px-4 py-10">
      <div className="grid w-full max-w-5xl gap-8 lg:grid-cols-2">
        <div className="hidden flex-col justify-center lg:flex">
          <p className="text-4xl font-extrabold text-blue-deep">GuruSD AI</p>
          <p className="mt-3 text-xl font-semibold text-navy">Asisten Mengajar untuk Guru Sekolah Dasar</p>
          <p className="mt-2 text-muted">Dari topik menjadi kegiatan belajar siap mengajar dalam hitungan menit.</p>
          <div className="mt-8 grid gap-3">
            {["Siapkan materi lebih cepat", "Kelas lebih hidup", "Evaluasi jadi bermakna"].map((item) => (
              <div key={item} className="card px-4 py-3 font-medium">
                {item}
              </div>
            ))}
          </div>
        </div>
        <div className="card p-6 sm:p-8">
          <h1 className="text-2xl font-extrabold text-navy">Masuk</h1>
          <p className="mt-1 text-sm text-muted">Gunakan akun guru Anda untuk mulai mengajar.</p>
          {error ? <div className="mt-4"><ErrorBanner message={error} /></div> : null}
          <form
            className="mt-6 space-y-4"
            action={async (formData) => {
              setPending(true);
              const result = await loginAction(formData);
              setPending(false);
              if (result?.error) setError(result.error);
            }}
          >
            <Field label="Email">
              <Input name="email" type="email" defaultValue="rina@sdnusantara.sch.id" required />
            </Field>
            <Field label="Kata sandi">
              <Input name="password" type="password" defaultValue="guru123" required />
            </Field>
            <Button type="submit" className="w-full" disabled={pending}>
              {pending ? "Memeriksa..." : "Masuk"}
            </Button>
          </form>
          <div className="mt-4 flex justify-between text-sm">
            <Link href="/forgot-password" className="text-blue-deep font-semibold">
              Lupa kata sandi?
            </Link>
            <Link href="/register" className="text-blue-deep font-semibold">
              Daftar
            </Link>
          </div>
          <p className="mt-6 rounded-2xl bg-slate-50 p-3 text-xs text-muted">
            Akun demo: rina@sdnusantara.sch.id / guru123
          </p>
        </div>
      </div>
    </div>
  );
}
