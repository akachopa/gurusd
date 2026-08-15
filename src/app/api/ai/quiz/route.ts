import { NextResponse } from "next/server";
import { requireApiUser } from "@/lib/api/guard";
import { quizSchema } from "@/lib/validation/schemas";
import { quizService } from "@/services/quiz-service";

export async function POST(req: Request) {
  const { user, error } = await requireApiUser();
  if (!user) return error!;
  const parsed = quizSchema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: "Data kuis belum lengkap." }, { status: 400 });
  const quiz = await quizService.createFromAI(user, parsed.data);
  return NextResponse.json(quiz);
}
