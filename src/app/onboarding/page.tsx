import { onboardingAction } from "@/app/actions/auth";
import { Button } from "@/components/ui/button";
import { Field, Input, Select } from "@/components/ui/input";
import { getSessionUser } from "@/lib/auth/session";
import { redirect } from "next/navigation";

export default async function OnboardingPage() {
  const user = await getSessionUser();
  if (!user) redirect("/login");
  if (user.onboardingCompleted) redirect("/dashboard");

  return (
    <div className="soft-grid flex min-h-screen items-center justify-center px-4 py-10">
      <form action={async (formData) => { await onboardingAction(formData); }} className="card w-full max-w-xl space-y-4 p-6 sm:p-8">
        <p className="text-sm font-bold text-blue">Langkah singkat</p>
        <h1 className="text-2xl font-extrabold text-navy">Siapkan ruang mengajar Anda</h1>
        <p className="text-muted">Cukup data ini. Nanti Anda bisa menambah kelas dan murid.</p>
        <Field label="Nama guru">
          <Input name="teacherName" defaultValue={user.name} required />
        </Field>
        <Field label="Nama sekolah">
          <Input name="schoolName" placeholder="SD Nusantara" required />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Kelas yang diajar">
            <Input name="className" placeholder="4A" required />
          </Field>
          <Field label="Jenjang">
            <Select name="grade" defaultValue="4">
              {[1, 2, 3, 4, 5, 6].map((grade) => (
                <option key={grade} value={grade}>
                  Kelas {grade}
                </option>
              ))}
            </Select>
          </Field>
        </div>
        <Field label="Mata pelajaran">
          <Input name="subjectName" defaultValue="Matematika" required />
        </Field>
        <Field label="Perkiraan jumlah siswa">
          <Input name="studentCount" type="number" defaultValue={28} min={1} max={50} />
        </Field>
        <Button type="submit" className="w-full" size="lg">
          Mulai — siapkan pembelajaran pertama
        </Button>
      </form>
    </div>
  );
}
