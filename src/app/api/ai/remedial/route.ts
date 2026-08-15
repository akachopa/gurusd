import { NextResponse } from "next/server";
import { requireApiUser } from "@/lib/api/guard";
import { assessmentService } from "@/services/assessment-service";

export async function POST(req: Request) {
  const { user, error } = await requireApiUser();
  if (!user) return error!;
  const body = (await req.json()) as { studentName?: string; topic?: string };
  if (!body.studentName || !body.topic) {
    return NextResponse.json({ error: "Nama murid dan topik wajib." }, { status: 400 });
  }
  const result = await assessmentService.remedialForStudent(user, body.studentName, body.topic);
  return NextResponse.json(result);
}
