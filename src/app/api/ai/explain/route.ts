import { NextResponse } from "next/server";
import { requireApiUser } from "@/lib/api/guard";
import { explainSchema } from "@/lib/validation/schemas";
import { aiService } from "@/lib/ai";

export async function POST(req: Request) {
  const { user, error } = await requireApiUser();
  if (!user) return error!;
  const parsed = explainSchema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: "Topik wajib diisi." }, { status: 400 });
  const result = await aiService.explainForKids({ teacherId: user.id, schoolId: user.schoolId, ...parsed.data });
  return NextResponse.json(result);
}
