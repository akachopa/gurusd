import { NextResponse } from "next/server";
import { quizService } from "@/services/quiz-service";

export async function POST(req: Request) {
  const form = await req.formData();
  try {
    const participant = await quizService.join(
      String(form.get("roomCode") ?? ""),
      String(form.get("nickname") ?? "Siswa"),
    );
    return NextResponse.json(participant);
  } catch {
    return NextResponse.json({ error: "Kode kuis tidak ditemukan." }, { status: 404 });
  }
}
