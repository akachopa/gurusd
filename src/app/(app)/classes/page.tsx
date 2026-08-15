import Link from "next/link";
import { getSessionUser } from "@/lib/auth/session";
import { classService } from "@/services/class-service";
import { createClassAction } from "@/app/actions/students";
import { Button } from "@/components/ui/button";
import { Field, Input, Select } from "@/components/ui/input";
import { EmptyState } from "@/components/ui/card";

export default async function ClassesPage() {
  const user = await getSessionUser();
  if (!user) return null;
  const classes = await classService.list(user);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-3xl font-extrabold text-navy">Kelas Saya</h1>
        <p className="text-muted">Kelola kelas dan murid yang Anda dampingi.</p>
      </div>
      <form action={async (formData) => { await createClassAction(formData); }} className="card grid gap-3 p-5 sm:grid-cols-[1fr_140px_auto]">
        <Field label="Nama kelas">
          <Input name="name" placeholder="4C" required />
        </Field>
        <Field label="Jenjang">
          <Select name="grade" defaultValue="4">{[1,2,3,4,5,6].map((g) => <option key={g} value={g}>{g}</option>)}</Select>
        </Field>
        <div className="flex items-end">
          <Button type="submit">Tambah kelas</Button>
        </div>
      </form>
      {!classes.length ? (
        <EmptyState title="Belum ada kelas." description="Tambah kelas pertama untuk mulai mengajar." />
      ) : (
        <div className="grid gap-3 md:grid-cols-3">
          {classes.map((item) => (
            <Link key={item.id} href={`/classes/${item.id}`} className="card p-5 hover:border-blue">
              <p className="text-sm text-blue font-semibold">Kelas {item.grade}</p>
              <h2 className="text-2xl font-extrabold">{item.name}</h2>
              <p className="mt-2 text-sm text-muted">{item._count.students} murid · {item._count.lessonPlans} materi</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
