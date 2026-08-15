"use client";

import { useState } from "react";
import Link from "next/link";
import { registerAction } from "@/app/actions/auth";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/input";
import { ErrorBanner } from "@/components/ui/card";

export default function RegisterPage() {
  const [error, setError] = useState<string | null>(null);
  return (
    <div className="soft-grid flex min-h-screen items-center justify-center px-4 py-10">
      <div className="card w-full max-w-md p-6 sm:p-8">
        <h1 className="text-2xl font-extrabold text-navy">Buat akun guru</h1>
        <p className="mt-1 text-sm text-muted">Beberapa langkah saja, lalu siapkan pembelajaran pertama.</p>
        {error ? <div className="mt-4"><ErrorBanner message={error} /></div> : null}
        <form
          className="mt-6 space-y-4"
          action={async (formData) => {
            const result = await registerAction(formData);
            if (result?.error) setError(result.error);
          }}
        >
          <Field label="Nama guru">
            <Input name="name" required placeholder="Bu Rina" />
          </Field>
          <Field label="Email">
            <Input name="email" type="email" required />
          </Field>
          <Field label="Kata sandi">
            <Input name="password" type="password" required minLength={6} />
          </Field>
          <Button type="submit" className="w-full">
            Daftar
          </Button>
        </form>
        <p className="mt-4 text-sm">
          Sudah punya akun?{" "}
          <Link href="/login" className="font-semibold text-blue-deep">
            Masuk
          </Link>
        </p>
      </div>
    </div>
  );
}
