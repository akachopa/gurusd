import { NextResponse } from "next/server";
import { requireApiUser } from "@/lib/api/guard";
import { teachingPlannerSchema } from "@/lib/validation/schemas";
import { lessonService } from "@/services/lesson-service";

export async function POST(req: Request) {
  const { user, error } = await requireApiUser();
  if (!user) return error!;
  const body = await req.json();
  const parsed = teachingPlannerSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Data belum lengkap." }, { status: 400 });
  try {
    const lesson = await lessonService.createFromAI(user, parsed.data);
    return NextResponse.json(lesson);
  } catch {
    return NextResponse.json(
      { error: "Materi belum berhasil dibuat. Coba lagi atau ubah topik pembelajaran." },
      { status: 500 },
    );
  }
}
