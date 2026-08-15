import { NextResponse } from "next/server";
import { requireApiUser } from "@/lib/api/guard";
import { worksheetSchema } from "@/lib/validation/schemas";
import { worksheetService } from "@/services/worksheet-service";

export async function POST(req: Request) {
  const { user, error } = await requireApiUser();
  if (!user) return error!;
  const parsed = worksheetSchema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: "Data worksheet belum lengkap." }, { status: 400 });
  const worksheet = await worksheetService.createFromAI(user, parsed.data);
  return NextResponse.json(worksheet);
}
