import Link from "next/link";
import { notFound } from "next/navigation";
import { getSessionUser } from "@/lib/auth/session";
import { classService } from "@/services/class-service";
import { createStudentAction } from "@/app/actions/students";
import { Button } from "@/components/ui/button";
import { Field, Input, Select } from "@/components/ui/input";

export default async function ClassDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await getSessionUser();
  if (!user) return null;
  const classroom = await classService.get(user, id);
  if (!classroom) notFound();

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-3xl font-extrabold text-navy">Kelas {classroom.name}</h1>
        <p className="text-muted">Jenjang {classroom.grade} · {classroom.academicYear.name}</p>
      </div>
      <form action={async (formData) => { await createStudentAction(formData); }} className="card grid gap-3 p-5 md:grid-cols-3">
        <input type="hidden" name="classroomId" value={classroom.id} />
        <Field label="Nama murid"><Input name="name" required /></Field>
        <Field label="Nomor induk"><Input name="nis" /></Field>
        <Field label="Jenis kelamin">
          <Select name="gender" defaultValue="P">
            <option value="P">Perempuan</option>
            <option value="L">Laki-laki</option>
          </Select>
        </Field>
        <Field label="Nama orang tua"><Input name="parentName" /></Field>
        <Field label="Nomor orang tua"><Input name="parentPhone" /></Field>
        <div className="flex items-end"><Button type="submit">Tambah murid</Button></div>
      </form>
      <div className="card overflow-x-auto p-4">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="text-muted">
              <th className="py-2">Nama</th>
              <th>NIS</th>
              <th>Orang tua</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {classroom.students.map((row) => (
              <tr key={row.id} className="border-t border-line">
                <td className="py-2 font-medium">{row.student.name}</td>
                <td>{row.student.nis ?? "-"}</td>
                <td>{row.student.parentName ?? "-"}</td>
                <td>
                  <Link href={`/students/${row.student.id}`} className="font-semibold text-blue-deep">
                    Lihat
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
