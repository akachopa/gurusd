"use client";

import { useState } from "react";
import Link from "next/link";
import { forgotPasswordAction } from "@/app/actions/auth";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/input";

export default function ForgotPasswordPage() {
  const [ok, setOk] = useState(false);
  return (
    <div className="soft-grid flex min-h-screen items-center justify-center px-4 py-10">
      <div className="card w-full max-w-md p-8">
        <h1 className="text-2xl font-extrabold text-navy">Lupa kata sandi</h1>
        <p className="mt-2 text-sm text-muted">
          Masukkan email. Kami akan menyiapkan langkah pemulihan tanpa menampilkan data akun.
        </p>
        {ok ? (
          <p className="mt-6 rounded-2xl bg-green/10 p-4 text-green">
            Jika email terdaftar, petunjuk sudah disiapkan. Periksa notifikasi atau hubungi admin sekolah.
          </p>
        ) : (
          <form
            className="mt-6 space-y-4"
            action={async (formData) => {
              const result = await forgotPasswordAction(formData);
              if (result.ok) setOk(true);
            }}
          >
            <Field label="Email">
              <Input name="email" type="email" required />
            </Field>
            <Button type="submit" className="w-full">
              Kirim petunjuk
            </Button>
          </form>
        )}
        <Link href="/login" className="mt-6 inline-block font-semibold text-blue-deep">
          Kembali masuk
        </Link>
      </div>
    </div>
  );
}
