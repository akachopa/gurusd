import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth/session";
import { studentService } from "@/services/student-service";

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  const student = await studentService.get(user, id);
  if (!student) return NextResponse.json({ error: "Tidak ditemukan" }, { status: 404 });
  const header = "Metrik,Nilai,Periode\n";
  const rows = student.progress.map((p) => `${p.metric},${p.value},${p.period}`).join("\n");
  return new NextResponse(header + rows, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="progress-${student.name}.csv"`,
    },
  });
}
